import {
  CertEnv,
  CertificateRow,
  json,
  requireAdminAuth,
  requireDatabase,
  verifySameOriginCsrf
} from "../../lib/certBackend";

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
      certificate_id?: string;
      reason?: string;
    };

    const certId = String(body.certificate_id || "").trim();
    if (!certId) {
      return json({ error: "certificate_id is required." }, 400);
    }

    const existing = await db
      .prepare("SELECT * FROM certificates WHERE id = ?1 LIMIT 1")
      .bind(certId)
      .first<CertificateRow>();

    if (!existing) {
      return json({ error: "Certificate not found." }, 404);
    }

    const reason = String(body.reason || "Revoked by administrator").trim().slice(0, 240);
    const revokedAt = new Date().toISOString();

    await db
      .prepare(
        `UPDATE certificates
         SET status = 'Revoked',
             revoked_reason = ?1,
             revoked_at = ?2
         WHERE id = ?3`
      )
      .bind(reason, revokedAt, certId)
      .run();

    const updated = await db
      .prepare("SELECT * FROM certificates WHERE id = ?1 LIMIT 1")
      .bind(certId)
      .first<CertificateRow>();

    return json({ certificate: updated });
  } catch (err) {
    return json(
      { error: err instanceof Error ? err.message : "Failed to revoke certificate." },
      500
    );
  }
}
