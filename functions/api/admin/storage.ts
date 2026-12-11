import {
  CertEnv,
  json,
  requireAdminAuth,
  requireDatabase,
  verifySameOriginCsrf
} from "../../lib/certBackend";
import {
  cleanupUnreferencedD1Assets,
  getD1StorageTelemetry
} from "../../lib/templateHelpers";

export async function onRequestGet(context: {
  request: Request;
  env: CertEnv;
}): Promise<Response> {
  const auth = await requireAdminAuth(context.request, context.env);
  if (!auth.ok) return auth.response;

  const dbRes = requireDatabase(context.env);
  if (!dbRes.ok) return dbRes.response;

  try {
    const telemetry = await getD1StorageTelemetry(dbRes.db);
    return json({ telemetry });
  } catch (err) {
    return json(
      { error: err instanceof Error ? err.message : "Failed to read D1 storage telemetry." },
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

  try {
    const cleaned = await cleanupUnreferencedD1Assets(dbRes.db);
    const telemetry = await getD1StorageTelemetry(dbRes.db);
    return json({ ok: true, cleaned, telemetry });
  } catch (err) {
    return json(
      { error: err instanceof Error ? err.message : "Failed to clean up unreferenced D1 assets." },
      500
    );
  }
}
