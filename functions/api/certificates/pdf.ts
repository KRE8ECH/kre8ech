import {
  CertEnv,
  CertificateRow,
  isValidStudentIdFormat,
  json,
  normalizeStudentId,
  PublicStudentDTO,
  requireAdminAuth,
  requireDatabase,
  requireStudentAuth,
  verifyPdfDownloadSignature
} from "../../lib/certBackend";
import {
  generateCertificatePdfBytes,
  generatePersonalizedTemplatePdfBytes
} from "../../lib/pdfGenerator";
import {
  CertificateOverlaySnapshot,
  loadLegacyRenderedCertificatePdfBytes,
  loadTemplateVersionAssetBytes,
  loadUploadedCertificateBytes
} from "../../lib/templateHelpers";

async function tryFetchLogoBytes(requestUrl: string): Promise<Uint8Array | null> {
  try {
    const logoUrl = new URL("/images/kre8ech-logo-mark.png", requestUrl).toString();
    const res = await fetch(logoUrl);
    if (!res.ok) return null;
    const buf = await res.arrayBuffer();
    return new Uint8Array(buf);
  } catch {
    return null;
  }
}

export async function onRequestGet(context: {
  request: Request;
  env: CertEnv;
}): Promise<Response> {
  const { request, env } = context;

  const dbRes = requireDatabase(env);
  if (!dbRes.ok) return dbRes.response;
  const db = dbRes.db;

  try {
    const url = new URL(request.url);
    const certId = String(url.searchParams.get("id") || "").trim();
    const studentId = normalizeStudentId(url.searchParams.get("student_id"));
    const expStr = url.searchParams.get("exp");
    const sig = url.searchParams.get("sig");
    const inlinePreview = url.searchParams.get("disposition") === "inline";

    if (!certId || !isValidStudentIdFormat(studentId)) {
      return json({ error: "Certificate ID and valid Student ID are required." }, 400);
    }

    // Strict Authorization: Must be EITHER authenticated Admin OR authenticated owning Student
    const adminAuth = await requireAdminAuth(request, env);
    const isAdmin = adminAuth.ok;

    if (!isAdmin) {
      const studentAuth = await requireStudentAuth(request, env);
      if (!studentAuth.ok) {
        return json(
          {
            error:
              "Unauthorized: Signed-in certificate holder or administrator session required to download PDF."
          },
          401
        );
      }
      if (studentAuth.payload.student_id !== studentId) {
        return json(
          { error: "Forbidden: You can only download your own certificates." },
          403
        );
      }
      // If signed exp/sig query params are present, also verify integrity & expiry
      if (expStr !== null || sig !== null) {
        if (!env.CERT_SIGNING_SECRET) {
          return json({ error: "Server CERT_SIGNING_SECRET is not configured." }, 503);
        }
        const sigValid = await verifyPdfDownloadSignature(
          certId,
          studentId,
          expStr,
          sig,
          env.CERT_SIGNING_SECRET
        );
        if (!sigValid) {
          return json({ error: "Unauthorized: Invalid or expired PDF download signature." }, 401);
        }
      }
    }

    const cert = await db
      .prepare("SELECT * FROM certificates WHERE id = ?1 AND student_id = ?2 LIMIT 1")
      .bind(certId, studentId)
      .first<CertificateRow>();

    if (!cert) {
      return json({ error: "Certificate record not found." }, 404);
    }

    if (cert.status === "Revoked" && !isAdmin) {
      return json(
        { error: "Forbidden: This certificate has been revoked and cannot be downloaded." },
        403
      );
    }

    const student = await db
      .prepare(
        "SELECT student_id, full_name, registration_year FROM students WHERE student_id = ?1 LIMIT 1"
      )
      .bind(studentId)
      .first<PublicStudentDTO>();

    if (!student) {
      return json({ error: "Associated student record not found." }, 404);
    }

    const safeFileName = `KRE8ECH_${student.student_id}_${cert.certificate_type}.pdf`;
    const dispositionType = inlinePreview ? "inline" : "attachment";

    if (cert.pdf_source === "uploaded") {
      const bytes = await loadUploadedCertificateBytes(db, cert);
      if (!bytes) {
        return json({ error: "Uploaded certificate PDF payload is missing from D1 storage." }, 404);
      }
      const outBytes = new Uint8Array(bytes.byteLength);
      outBytes.set(bytes);
      return new Response(outBytes, {
        status: 200,
        headers: {
          "Content-Type": "application/pdf",
          "Content-Disposition": `${dispositionType}; filename="${safeFileName}"`,
          "Cache-Control": "no-store",
          "X-Content-Type-Options": "nosniff"
        }
      });
    }

    // Deterministic regeneration from frozen template version + overlay snapshot
    if (cert.template_id && cert.overlay_snapshot_json) {
      const snapshot = JSON.parse(cert.overlay_snapshot_json) as CertificateOverlaySnapshot;
      const tplBytes = await loadTemplateVersionAssetBytes(
        db,
        snapshot.templateId,
        snapshot.templateVersion
      );
      if (!tplBytes) {
        return json(
          {
            error: `Immutable template version v${snapshot.templateVersion} for certificate "${cert.id}" is missing from D1 storage.`
          },
          404
        );
      }
      const rendered = await generatePersonalizedTemplatePdfBytes({
        templateBytes: tplBytes,
        fileFormat: snapshot.fileFormat,
        overlayConfig: snapshot.overlayConfig,
        certificateId: cert.id,
        studentId: snapshot.studentId,
        fullName: snapshot.fullName,
        certificateTitle: snapshot.certificateTitle,
        programName: snapshot.programName,
        certificateType: snapshot.certificateType,
        issueDate: snapshot.issueDate,
        verifyUrl: snapshot.verifyUrl,
        createdAtIso: snapshot.createdAtIso || cert.created_at
      });
      const bodyCopy = new Uint8Array(rendered.byteLength);
      bodyCopy.set(rendered);
      return new Response(bodyCopy, {
        status: 200,
        headers: {
          "Content-Type": "application/pdf",
          "Content-Disposition": `${dispositionType}; filename="${safeFileName}"`,
          "Cache-Control": "no-store",
          "X-Content-Type-Options": "nosniff"
        }
      });
    }

    const legacyFrozenBytes = await loadLegacyRenderedCertificatePdfBytes(db, cert.id);
    if (legacyFrozenBytes) {
      const frozenCopy = new Uint8Array(legacyFrozenBytes.byteLength);
      frozenCopy.set(legacyFrozenBytes);
      return new Response(frozenCopy, {
        status: 200,
        headers: {
          "Content-Type": "application/pdf",
          "Content-Disposition": `${dispositionType}; filename="${safeFileName}"`,
          "Cache-Control": "no-store",
          "X-Content-Type-Options": "nosniff"
        }
      });
    }

    const siteBase = (env.NEXT_PUBLIC_SITE_URL || new URL(request.url).origin).replace(/\/+$/, "");
    const verifyUrl = `${siteBase}/verify-certificate?student_id=${encodeURIComponent(
      student.student_id
    )}`;

    const logoPngBytes = await tryFetchLogoBytes(request.url);
    const pdfBytes = await generateCertificatePdfBytes({
      certificateId: cert.id,
      studentId: student.student_id,
      fullName: student.full_name,
      certificateTitle: cert.certificate_title,
      programName: cert.program_name,
      certificateType: cert.certificate_type,
      issueDate: cert.issue_date,
      verifyUrl,
      logoPngBytes
    });

    const bodyCopy = new Uint8Array(pdfBytes.byteLength);
    bodyCopy.set(pdfBytes);

    return new Response(bodyCopy, {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `${dispositionType}; filename="${safeFileName}"`,
        "Cache-Control": "no-store",
        "X-Content-Type-Options": "nosniff"
      }
    });
  } catch (err) {
    return json(
      { error: err instanceof Error ? err.message : "Failed to generate PDF." },
      500
    );
  }
}
