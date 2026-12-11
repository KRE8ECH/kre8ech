import {
  ALLOWED_CERTIFICATE_TYPES,
  CertEnv,
  CertificateType,
  json,
  normalizeStudentId,
  requireAdminAuth,
  requireDatabase,
  verifySameOriginCsrf
} from "../../../lib/certBackend";
import {
  CertificateTemplateRow,
  getTemplateContentType,
  loadTemplateVersionAssetBytes,
  normalizeOverlayConfig,
  TemplateFileFormat,
  TemplateOverlayConfig,
  validateAndDecodeTemplateUpload
} from "../../../lib/templateHelpers";
import { generatePersonalizedTemplatePdfBytes } from "../../../lib/pdfGenerator";

export async function onRequestGet(context: {
  request: Request;
  env: CertEnv;
}): Promise<Response> {
  const auth = await requireAdminAuth(context.request, context.env);
  if (!auth.ok) return auth.response;

  const dbRes = requireDatabase(context.env);
  if (!dbRes.ok) return dbRes.response;
  const db = dbRes.db;

  try {
    const url = new URL(context.request.url);
    const id = String(url.searchParams.get("id") || "").trim();
    if (!id) {
      return json({ error: "Template id is required." }, 400);
    }

    const row = await db
      .prepare("SELECT * FROM certificate_templates WHERE id = ?1 LIMIT 1")
      .bind(id)
      .first<CertificateTemplateRow>();
    if (!row) {
      return json({ error: "Template not found." }, 404);
    }

    const bytes = await loadTemplateVersionAssetBytes(db, row.id, Number(row.version || 1));
    if (!bytes) {
      return json({ error: "Template asset payload is missing from D1 storage." }, 404);
    }

    const bodyCopy = new Uint8Array(bytes.byteLength);
    bodyCopy.set(bytes);
    return new Response(bodyCopy, {
      status: 200,
      headers: {
        "Content-Type": getTemplateContentType(row.file_format),
        "Content-Disposition": `inline; filename="${row.file_name}"`,
        "Cache-Control": "no-store",
        "X-Content-Type-Options": "nosniff"
      }
    });
  } catch (err) {
    return json(
      { error: err instanceof Error ? err.message : "Failed to load template asset." },
      500
    );
  }
}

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
      template_id?: string;
      file_base64?: string;
      file_name?: string;
      overlay_config?: Partial<TemplateOverlayConfig>;
      student_id?: string;
      student_name?: string;
      certificate_title?: string;
      program_name?: string;
      certificate_type?: string;
      issue_date?: string;
    };

    let templateBytes: Uint8Array | null = null;
    let fileFormat: TemplateFileFormat = "pdf";
    let storedOverlayRaw: unknown = null;

    if (typeof body.file_base64 === "string" && body.file_base64.trim()) {
      const upload = await validateAndDecodeTemplateUpload({
        fileBase64: body.file_base64,
        fileName: body.file_name || "preview-template.pdf"
      });
      if (!upload.ok) {
        return json({ error: upload.error }, 400);
      }
      templateBytes = upload.bytes;
      fileFormat = upload.format;
    } else if (body.template_id) {
      const row = await db
        .prepare("SELECT * FROM certificate_templates WHERE id = ?1 LIMIT 1")
        .bind(String(body.template_id).trim())
        .first<CertificateTemplateRow>();
      if (!row) {
        return json({ error: "Certificate template not found." }, 404);
      }
      templateBytes = await loadTemplateVersionAssetBytes(db, row.id, Number(row.version || 1));
      if (!templateBytes) {
        return json({ error: "Template asset bytes could not be loaded from D1." }, 404);
      }
      fileFormat = row.file_format;
      try {
        storedOverlayRaw = JSON.parse(row.overlay_config_json);
      } catch {
        storedOverlayRaw = null;
      }
    } else {
      return json({ error: "Provide template_id or file_base64 for preview." }, 400);
    }

    const overlayConfig = normalizeOverlayConfig(
      body.overlay_config !== undefined ? body.overlay_config : storedOverlayRaw,
      fileFormat
    );

    const studentId = normalizeStudentId(body.student_id) || "RAHU-K8-2026-001";
    const fullName = String(body.student_name || "Rahul Sharma").trim().slice(0, 120) || "Rahul Sharma";
    const certificateTitle =
      String(body.certificate_title || "Certificate of Participation").trim().slice(0, 160) ||
      "Certificate of Participation";
    const programName =
      String(body.program_name || "AI Workshop").trim().slice(0, 160) || "AI Workshop";
    const rawType = String(body.certificate_type || "Participation").trim() as CertificateType;
    const certType = ALLOWED_CERTIFICATE_TYPES.includes(rawType) ? rawType : "Participation";
    const issueDate = String(body.issue_date || new Date().toISOString().split("T")[0]).trim();

    const siteBase = (
      context.env.NEXT_PUBLIC_SITE_URL || new URL(context.request.url).origin
    ).replace(/\/+$/, "");
    const verifyUrl = `${siteBase}/verify-certificate?student_id=${encodeURIComponent(studentId)}`;

    const pdfBytes = await generatePersonalizedTemplatePdfBytes({
      templateBytes,
      fileFormat,
      overlayConfig,
      certificateId: "PREVIEW-MODE",
      studentId,
      fullName,
      certificateTitle,
      programName,
      certificateType: certType,
      issueDate,
      verifyUrl,
      createdAtIso: `${issueDate}T00:00:00.000Z`
    });

    const bodyCopy = new Uint8Array(pdfBytes.byteLength);
    bodyCopy.set(pdfBytes);
    return new Response(bodyCopy, {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": 'inline; filename="KRE8ECH_Template_Preview.pdf"',
        "Cache-Control": "no-store",
        "X-Content-Type-Options": "nosniff"
      }
    });
  } catch (err) {
    return json(
      { error: err instanceof Error ? err.message : "Failed to render template preview PDF." },
      500
    );
  }
}
