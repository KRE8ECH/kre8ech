import { PDFDocument } from "pdf-lib";
import {
  ALLOWED_CERTIFICATE_TYPES,
  base64ToBytes,
  buildSignedPdfDownloadUrl,
  CertEnv,
  CertificateRow,
  CertificateType,
  D1PreparedStatement,
  generateUuid,
  isValidIsoDate,
  isValidStudentIdFormat,
  json,
  normalizeStudentId,
  requireAdminAuth,
  requireDatabase,
  StudentRow,
  verifySameOriginCsrf
} from "../../lib/certBackend";
import {
  buildWriteChunkedD1BinaryStatements,
  CertificateOverlaySnapshot,
  CertificateTemplateRow,
  loadTemplateVersionAssetBytes,
  MAX_ONE_OFF_PDF_UPLOAD_BYTES,
  normalizeOverlayConfig,
  resolveActiveTemplateForType
} from "../../lib/templateHelpers";
import { generatePersonalizedTemplatePdfBytes } from "../../lib/pdfGenerator";

export async function onRequestPost(context: {
  request: Request;
  env: CertEnv;
}): Promise<Response> {
  const csrfErr = verifySameOriginCsrf(context.request);
  if (csrfErr) return csrfErr;

  const auth = await requireAdminAuth(context.request, context.env);
  if (!auth.ok) return auth.response;

  const dbRes = requireDatabase(context.env);
  if (!dbRes.ok) return dbRes.response;
  const db = dbRes.db;

  try {
    const body = (await context.request.json()) as {
      student_id?: string;
      certificate_title?: string;
      program_name?: string;
      certificate_type?: string;
      issue_date?: string;
      custom_pdf_base64?: string;
      custom_pdf_filename?: string;
      template_id?: string;
      use_builtin_template?: boolean;
    };

    const studentId = normalizeStudentId(body.student_id);
    if (!isValidStudentIdFormat(studentId)) {
      return json(
        { error: "Invalid Student ID format. Expected format: e.g. RAHU-K8-2026-127." },
        400
      );
    }

    const certificateTitle = String(body.certificate_title || "").trim();
    const programName = String(body.program_name || "").trim();
    const certType = String(body.certificate_type || "").trim() as CertificateType;
    const issueDate = String(body.issue_date || "").trim();

    if (certificateTitle.length < 2 || certificateTitle.length > 160) {
      return json({ error: "Certificate title must be between 2 and 160 characters." }, 400);
    }
    if (programName.length < 2 || programName.length > 160) {
      return json(
        { error: "Program / workshop name must be between 2 and 160 characters." },
        400
      );
    }
    if (!ALLOWED_CERTIFICATE_TYPES.includes(certType)) {
      return json(
        { error: "Certificate type must be Participation, Completion, or Achievement." },
        400
      );
    }
    if (!isValidIsoDate(issueDate)) {
      return json({ error: "Issue date must be in YYYY-MM-DD format." }, 400);
    }

    // Look up existing student strictly; NEVER create a duplicate student ID on issuance
    const student = await db
      .prepare("SELECT * FROM students WHERE student_id = ?1 LIMIT 1")
      .bind(studentId)
      .first<StudentRow>();

    if (!student) {
      return json(
        {
          error: `Student ID "${studentId}" does not exist. Register the student first; issuing a certificate never generates a new Student ID.`
        },
        404
      );
    }

    const rawCustomPdf =
      typeof body.custom_pdf_base64 === "string" ? body.custom_pdf_base64.trim() : "";
    let customPdfBytes: Uint8Array | null = null;

    if (rawCustomPdf) {
      try {
        customPdfBytes = base64ToBytes(rawCustomPdf);
      } catch {
        return json({ error: "Invalid Base64 PDF upload payload." }, 400);
      }
      if (
        customPdfBytes.byteLength < 10 ||
        customPdfBytes.byteLength > MAX_ONE_OFF_PDF_UPLOAD_BYTES
      ) {
        return json(
          {
            error: `Uploaded PDF must be between 10 bytes and ${Math.round(
              MAX_ONE_OFF_PDF_UPLOAD_BYTES / (1024 * 1024)
            )} MB.`
          },
          400
        );
      }
      if (
        customPdfBytes[0] !== 0x25 ||
        customPdfBytes[1] !== 0x50 ||
        customPdfBytes[2] !== 0x44 ||
        customPdfBytes[3] !== 0x46 ||
        customPdfBytes[4] !== 0x2d
      ) {
        return json(
          { error: "Uploaded file is not a valid PDF document (%PDF- header missing)." },
          400
        );
      }

      // Structurally parse the PDF via pdf-lib to reject malformed or truncated PDFs
      try {
        const parsedDoc = await PDFDocument.load(customPdfBytes, {
          ignoreEncryption: false,
          throwOnInvalidObject: true
        });
        if (parsedDoc.getPageCount() < 1) {
          return json({ error: "Uploaded PDF contains zero pages." }, 400);
        }
      } catch (pdfErr) {
        return json(
          {
            error: `Malformed or unreadable PDF upload: ${
              pdfErr instanceof Error ? pdfErr.message : "Invalid PDF structure"
            }`
          },
          400
        );
      }
    }

    const pdfSource = customPdfBytes ? "uploaded" : "template";
    const certId = `cert-${generateUuid().slice(0, 12)}`;
    const basePdfUrl = `/api/certificates/pdf?id=${encodeURIComponent(
      certId
    )}&student_id=${encodeURIComponent(student.student_id)}`;

    // Resolve designer template (if any) when not using a one-off uploaded custom PDF
    let selectedTemplate: CertificateTemplateRow | null = null;
    if (!customPdfBytes && !body.use_builtin_template) {
      if (body.template_id) {
        const reqTpl = await db
          .prepare("SELECT * FROM certificate_templates WHERE id = ?1 LIMIT 1")
          .bind(String(body.template_id).trim())
          .first<CertificateTemplateRow>();
        if (!reqTpl) {
          return json({ error: "Selected certificate template was not found." }, 404);
        }
        if (Number(reqTpl.is_active) !== 1) {
          return json(
            {
              error: `Template "${reqTpl.name}" is currently Inactive. Activate it before issuing certificates.`
            },
            400
          );
        }
        selectedTemplate = reqTpl;
      } else {
        selectedTemplate = await resolveActiveTemplateForType(db, certType);
      }
    }

    let frozenTemplateVersion: number | null = null;
    let overlaySnapshotJson: string | null = null;
    const nowIso = new Date().toISOString();

    if (selectedTemplate) {
      const tplVersion = Number(selectedTemplate.version || 1);
      const tplBytes = await loadTemplateVersionAssetBytes(
        db,
        selectedTemplate.id,
        tplVersion
      );
      if (!tplBytes) {
        return json(
          {
            error: `Asset file for template "${selectedTemplate.name}" v${tplVersion} could not be loaded from D1.`
          },
          500
        );
      }
      let parsedOverlay: unknown = null;
      try {
        parsedOverlay = JSON.parse(selectedTemplate.overlay_config_json);
      } catch {
        parsedOverlay = null;
      }
      const overlayConfig = normalizeOverlayConfig(parsedOverlay, selectedTemplate.file_format);
      const siteBase = (
        context.env.NEXT_PUBLIC_SITE_URL || new URL(context.request.url).origin
      ).replace(/\/+$/, "");
      const verifyUrl = `${siteBase}/verify-certificate?student_id=${encodeURIComponent(
        student.student_id
      )}`;

      // Verify rendering succeeds cleanly before committing the database record
      await generatePersonalizedTemplatePdfBytes({
        templateBytes: tplBytes,
        fileFormat: selectedTemplate.file_format,
        overlayConfig,
        certificateId: certId,
        studentId: student.student_id,
        fullName: student.full_name,
        certificateTitle,
        programName,
        certificateType: certType,
        issueDate,
        verifyUrl,
        createdAtIso: nowIso
      });

      const snapshot: CertificateOverlaySnapshot = {
        version: 1,
        templateId: selectedTemplate.id,
        templateVersion: tplVersion,
        fileFormat: selectedTemplate.file_format,
        overlayConfig,
        fullName: student.full_name,
        studentId: student.student_id,
        certificateTitle,
        programName,
        certificateType: certType,
        issueDate,
        verifyUrl,
        createdAtIso: nowIso
      };

      frozenTemplateVersion = tplVersion;
      overlaySnapshotJson = JSON.stringify(snapshot);
    }

    const statements: D1PreparedStatement[] = [];
    let binaryAssetKey: string | null = null;

    if (customPdfBytes) {
      binaryAssetKey = `certfile:${certId}`;
      const chunkStmts = await buildWriteChunkedD1BinaryStatements(
        db,
        binaryAssetKey,
        customPdfBytes,
        "application/pdf"
      );
      statements.push(...chunkStmts);
    }

    statements.push(
      db
        .prepare(
          `INSERT INTO certificates (
             id, student_id, certificate_title, program_name, certificate_type,
             issue_date, pdf_url, pdf_source, template_id, template_version,
             overlay_snapshot_json, binary_asset_key, status, issued_by, created_at
           )
           VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11, ?12, 'Verified', ?13, ?14)`
        )
        .bind(
          certId,
          student.student_id,
          certificateTitle,
          programName,
          certType,
          issueDate,
          basePdfUrl,
          pdfSource,
          selectedTemplate ? selectedTemplate.id : null,
          frozenTemplateVersion,
          overlaySnapshotJson,
          binaryAssetKey,
          auth.payload.sub,
          nowIso
        )
    );

    try {
      await db.batch(statements);
    } catch (dbErr) {
      const msg = dbErr instanceof Error ? dbErr.message : String(dbErr);
      if (msg.includes("UNIQUE") || msg.includes("idx_certificates_unique_award")) {
        return json(
          {
            error: `A ${certType} certificate for "${programName}" on ${issueDate} already exists for ${student.student_id}.`
          },
          409
        );
      }
      throw dbErr;
    }

    const created = await db
      .prepare("SELECT * FROM certificates WHERE id = ?1 LIMIT 1")
      .bind(certId)
      .first<CertificateRow>();

    const signedUrl = context.env.CERT_SIGNING_SECRET
      ? await buildSignedPdfDownloadUrl(certId, student.student_id, context.env.CERT_SIGNING_SECRET)
      : basePdfUrl;

    return json(
      {
        certificate: created
          ? { ...created, full_name: student.full_name, download_url: signedUrl }
          : null
      },
      201
    );
  } catch (err) {
    return json(
      { error: err instanceof Error ? err.message : "Failed to issue certificate." },
      500
    );
  }
}
