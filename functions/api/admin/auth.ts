import {
  ADMIN_COOKIE_NAME,
  buildSessionCookie,
  CertEnv,
  checkRateLimit,
  clearRateLimit,
  constantTimeEqual,
  createAdminToken,
  getClientIp,
  json,
  recordRateLimitHit,
  requireAdminAuth,
  requireDatabase,
  sha256Hex,
  verifySameOriginCsrf
} from "../../lib/certBackend";

const MAX_LOGIN_ATTEMPTS = 5;
const WINDOW_SECONDS = 900; // 15 minutes
const LOCKOUT_SECONDS = 900; // 15 minutes

export async function onRequestGet(context: {
  request: Request;
  env: CertEnv;
}): Promise<Response> {
  const auth = await requireAdminAuth(context.request, context.env);
  if (!auth.ok) return auth.response;
  return json({ authenticated: true, role: auth.payload.role, exp: auth.payload.exp });
}

export async function onRequestPost(context: {
  request: Request;
  env: CertEnv;
}): Promise<Response> {
  const { request, env } = context;

  const csrfErr = verifySameOriginCsrf(request);
  if (csrfErr) return csrfErr;

  if (!env.ADMIN_PASSCODE_HASH || !env.CERT_SIGNING_SECRET) {
    return json(
      {
        error:
          "Server admin secrets not configured. Set ADMIN_PASSCODE_HASH and CERT_SIGNING_SECRET in Cloudflare Pages Secrets."
      },
      503
    );
  }

  const dbRes = requireDatabase(env);
  if (!dbRes.ok) return dbRes.response;
  const db = dbRes.db;

  const clientIp = getClientIp(request);
  const scopeKey = `admin_login:${clientIp}`;

  try {
    const rate = await checkRateLimit(db, scopeKey, WINDOW_SECONDS);
    if (rate.blocked) {
      return json(
        {
          error: `Too many failed login attempts. Try again in ${rate.retryAfter} seconds.`
        },
        429,
        { "Retry-After": String(rate.retryAfter) }
      );
    }

    const body = (await request.json()) as { passcode?: string };
    const passcode = typeof body.passcode === "string" ? body.passcode.trim() : "";
    if (!passcode) {
      return json({ error: "Passcode is required." }, 400);
    }

    const enteredHash = (await sha256Hex(passcode)).toLowerCase();
    const expectedHash = env.ADMIN_PASSCODE_HASH.trim().toLowerCase();

    if (!constantTimeEqual(enteredHash, expectedHash)) {
      const hit = await recordRateLimitHit(
        db,
        scopeKey,
        MAX_LOGIN_ATTEMPTS,
        WINDOW_SECONDS,
        LOCKOUT_SECONDS
      );
      if (hit.locked) {
        return json(
          {
            error: `Too many failed login attempts. Account locked for ${hit.retryAfter} seconds.`
          },
          429,
          { "Retry-After": String(hit.retryAfter) }
        );
      }
      return json(
        {
          error: "Invalid admin passcode.",
          attempts_remaining: Math.max(0, MAX_LOGIN_ATTEMPTS - hit.attempts)
        },
        401
      );
    }

    await clearRateLimit(db, scopeKey);

    const token = await createAdminToken(env.CERT_SIGNING_SECRET, 14400);
    const cookie = buildSessionCookie(request, ADMIN_COOKIE_NAME, token, 14400);

    // Never return raw session token in JSON response body; rely strictly on HttpOnly cookie
    return json(
      { ok: true, authenticated: true },
      200,
      { "Set-Cookie": cookie }
    );
  } catch {
    return json({ error: "Invalid JSON request body." }, 400);
  }
}

export async function onRequestDelete(context: {
  request: Request;
  env: CertEnv;
}): Promise<Response> {
  const csrfErr = verifySameOriginCsrf(context.request);
  if (csrfErr) return csrfErr;

  const clearCookie = buildSessionCookie(context.request, ADMIN_COOKIE_NAME, "", 0);
  return json({ ok: true, authenticated: false }, 200, { "Set-Cookie": clearCookie });
}
