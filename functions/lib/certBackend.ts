/**
 * KRE8ECH Certificate Management & Verification Backend Core
 * Runs on Cloudflare Pages Functions (Web Standards / Web Crypto) + Cloudflare D1 (env.DB).
 * Database access happens strictly through the passed D1Database binding.
 */

export interface D1PreparedStatement {
  bind(...values: unknown[]): D1PreparedStatement;
  first<T = Record<string, unknown>>(colName?: string): Promise<T | null>;
  all<T = Record<string, unknown>>(): Promise<{ results: T[]; success: boolean; meta?: unknown }>;
  run(): Promise<{ success: boolean; meta?: { changes?: number; last_row_id?: number } }>;
}

export interface D1Database {
  prepare(query: string): D1PreparedStatement;
  batch<T = unknown>(statements: D1PreparedStatement[]): Promise<T[]>;
}

export interface CertEnv {
  DB?: D1Database;
  ADMIN_PASSCODE_HASH?: string;
  CERT_SIGNING_SECRET?: string;
  NEXT_PUBLIC_SITE_URL?: string;
  GOOGLE_USERINFO_ENDPOINT?: string;
}

export type CertificateType = "Participation" | "Completion" | "Achievement";
export type CertificateStatus = "Verified" | "Revoked";
export type CertificatePdfSource = "template" | "uploaded";

export interface StudentRow {
  id: string;
  full_name: string;
  email: string | null;
  email_hash: string | null;
  student_id: string;
  name_prefix: string;
  registration_year: number;
  seq_number: number;
  program_name: string | null;
  school_college: string | null;
  created_at: string;
}

export interface PublicStudentDTO {
  student_id: string;
  full_name: string;
  registration_year: number;
}

export interface CertificateRow {
  id: string;
  student_id: string;
  certificate_title: string;
  program_name: string;
  certificate_type: CertificateType;
  issue_date: string;
  pdf_url: string;
  pdf_source?: CertificatePdfSource;
  template_id?: string | null;
  template_version?: number | null;
  overlay_snapshot_json?: string | null;
  binary_asset_key?: string | null;
  status: CertificateStatus;
  revoked_reason: string | null;
  revoked_at: string | null;
  issued_by: string;
  created_at: string;
}

export const ALLOWED_CERTIFICATE_TYPES: readonly CertificateType[] = [
  "Participation",
  "Completion",
  "Achievement"
] as const;

export const ADMIN_COOKIE_NAME = "kre8ech_admin_session";
export const STUDENT_COOKIE_NAME = "kre8ech_student_session";

const STUDENT_ID_REGEX = /^[A-Z]{4}-K8-20\d{2}-\d{3,}$/;
const ISO_DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;

const textEncoder = new TextEncoder();
const textDecoder = new TextDecoder();

export function json(data: unknown, status = 200, extraHeaders?: Record<string, string>): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      ...extraHeaders
    }
  });
}

export function normalizeStudentId(input: string | null | undefined): string {
  return String(input || "").trim().toUpperCase();
}

export function isValidStudentIdFormat(studentId: string): boolean {
  return STUDENT_ID_REGEX.test(normalizeStudentId(studentId));
}

export function isValidIsoDate(dateStr: string): boolean {
  if (!ISO_DATE_REGEX.test(dateStr)) return false;
  const parsed = Date.parse(`${dateStr}T00:00:00Z`);
  return Number.isFinite(parsed);
}

/**
 * Extracts exact 4 uppercase A-Z letters from full_name.
 * Handles short names (pads with 'X', e.g., "Om" -> "OMXX") and punctuation safely.
 */
export function extractNamePrefix(fullName: string): string {
  const lettersOnly = fullName
    .normalize("NFKD")
    .replace(/[^a-zA-Z]/g, "")
    .toUpperCase();
  return (lettersOnly + "XXXX").slice(0, 4);
}

export function formatStudentId(prefix: string, year: number, seqNumber: number): string {
  const cleanPrefix = extractNamePrefix(prefix);
  const paddedSeq = String(seqNumber).padStart(3, "0");
  return `${cleanPrefix}-K8-${year}-${paddedSeq}`;
}

export function generateUuid(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
}

export async function sha256Hex(value: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", textEncoder.encode(value));
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0")).join("");
}

export async function sha256BytesHex(bytes: Uint8Array): Promise<string> {
  const copy = new Uint8Array(bytes.byteLength);
  copy.set(bytes);
  const digest = await crypto.subtle.digest("SHA-256", copy);
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0")).join("");
}

export function bytesToBase64(bytes: Uint8Array): string {
  const chunkSize = 0x8000;
  const parts: string[] = [];
  for (let i = 0; i < bytes.length; i += chunkSize) {
    parts.push(String.fromCharCode(...Array.from(bytes.subarray(i, i + chunkSize))));
  }
  return btoa(parts.join(""));
}

export function base64ToBytes(rawBase64: string): Uint8Array {
  const clean = rawBase64
    .replace(/^data:[^;]+;base64,/, "")
    .replace(/\s+/g, "");
  const bin = atob(clean);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) {
    bytes[i] = bin.charCodeAt(i);
  }
  return bytes;
}

function toBase64Url(bytes: Uint8Array): string {
  let binary = "";
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

function fromBase64Url(b64u: string): Uint8Array | null {
  try {
    const b64 = b64u.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((b64u.length + 3) % 4);
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) {
      bytes[i] = bin.charCodeAt(i);
    }
    return bytes;
  } catch {
    return null;
  }
}

export function constantTimeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

async function importHmacKey(secret: string): Promise<CryptoKey> {
  return crypto.subtle.importKey(
    "raw",
    textEncoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign", "verify"]
  );
}

export async function hmacSignBase64Url(secret: string, message: string): Promise<string> {
  const key = await importHmacKey(secret);
  const sig = await crypto.subtle.sign("HMAC", key, textEncoder.encode(message));
  return toBase64Url(new Uint8Array(sig));
}

export async function hmacVerifyBase64Url(
  secret: string,
  message: string,
  signatureB64u: string
): Promise<boolean> {
  const expected = await hmacSignBase64Url(secret, message);
  return constantTimeEqual(expected, signatureB64u);
}

export interface AdminTokenPayload {
  sub: string;
  role: "admin";
  iat: number;
  exp: number;
}

export interface StudentTokenPayload {
  sub: string;
  role: "student";
  student_id: string;
  email_hash: string;
  iat: number;
  exp: number;
}

export async function createAdminToken(secret: string, ttlSeconds = 14400): Promise<string> {
  const now = Math.floor(Date.now() / 1000);
  const payload: AdminTokenPayload = {
    sub: "kre8ech-admin",
    role: "admin",
    iat: now,
    exp: now + ttlSeconds
  };
  const encoded = toBase64Url(textEncoder.encode(JSON.stringify(payload)));
  const sig = await hmacSignBase64Url(secret, `admin:${encoded}`);
  return `${encoded}.${sig}`;
}

export async function verifyAdminToken(secret: string, token: string): Promise<AdminTokenPayload | null> {
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [encoded, sig] = parts;
  if (!encoded || !sig) return null;

  const valid = await hmacVerifyBase64Url(secret, `admin:${encoded}`, sig);
  if (!valid) return null;

  const rawBytes = fromBase64Url(encoded);
  if (!rawBytes) return null;
  try {
    const payload = JSON.parse(textDecoder.decode(rawBytes)) as AdminTokenPayload;
    const now = Math.floor(Date.now() / 1000);
    if (payload.role !== "admin" || !payload.exp || payload.exp <= now) {
      return null;
    }
    return payload;
  } catch {
    return null;
  }
}

export async function createStudentToken(
  secret: string,
  studentId: string,
  emailHash: string,
  ttlSeconds = 14400
): Promise<string> {
  const now = Math.floor(Date.now() / 1000);
  const payload: StudentTokenPayload = {
    sub: studentId,
    role: "student",
    student_id: studentId,
    email_hash: emailHash,
    iat: now,
    exp: now + ttlSeconds
  };
  const encoded = toBase64Url(textEncoder.encode(JSON.stringify(payload)));
  const sig = await hmacSignBase64Url(secret, `student:${encoded}`);
  return `${encoded}.${sig}`;
}

export async function verifyStudentToken(
  secret: string,
  token: string
): Promise<StudentTokenPayload | null> {
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [encoded, sig] = parts;
  if (!encoded || !sig) return null;

  const valid = await hmacVerifyBase64Url(secret, `student:${encoded}`, sig);
  if (!valid) return null;

  const rawBytes = fromBase64Url(encoded);
  if (!rawBytes) return null;
  try {
    const payload = JSON.parse(textDecoder.decode(rawBytes)) as StudentTokenPayload;
    const now = Math.floor(Date.now() / 1000);
    if (
      payload.role !== "student" ||
      !payload.student_id ||
      !payload.email_hash ||
      !payload.exp ||
      payload.exp <= now
    ) {
      return null;
    }
    return payload;
  } catch {
    return null;
  }
}

export function extractCookieValue(request: Request, cookieName: string): string | null {
  const cookieHeader = request.headers.get("Cookie") || "";
  for (const part of cookieHeader.split(";")) {
    const [k, ...rest] = part.trim().split("=");
    if (k === cookieName) {
      try {
        return decodeURIComponent(rest.join("="));
      } catch {
        return rest.join("=");
      }
    }
  }
  return null;
}

export function buildSessionCookie(
  request: Request,
  name: string,
  value: string,
  maxAgeSeconds: number
): string {
  const isHttps = new URL(request.url).protocol === "https:";
  return `${name}=${encodeURIComponent(
    value
  )}; HttpOnly; Path=/; Max-Age=${maxAgeSeconds}; SameSite=Strict${isHttps ? "; Secure" : ""}`;
}

export function verifySameOriginCsrf(request: Request): Response | null {
  const origin = request.headers.get("Origin");
  if (!origin) return null;
  try {
    const reqOrigin = new URL(request.url).origin;
    const hdrOrigin = new URL(origin).origin;
    if (reqOrigin !== hdrOrigin) {
      return json({ error: "Forbidden: Cross-origin state mutation blocked." }, 403);
    }
  } catch {
    return json({ error: "Forbidden: Invalid Origin header." }, 403);
  }
  return null;
}

export async function requireAdminAuth(
  request: Request,
  env: CertEnv
): Promise<{ ok: true; payload: AdminTokenPayload } | { ok: false; response: Response }> {
  if (!env.CERT_SIGNING_SECRET) {
    return {
      ok: false,
      response: json(
        {
          error:
            "Server configuration missing: CERT_SIGNING_SECRET must be set in Cloudflare Pages secrets."
        },
        503
      )
    };
  }
  const token = extractCookieValue(request, ADMIN_COOKIE_NAME);
  if (!token) {
    return {
      ok: false,
      response: json({ error: "Unauthorized: Admin authentication required." }, 401)
    };
  }
  const payload = await verifyAdminToken(env.CERT_SIGNING_SECRET, token);
  if (!payload) {
    return {
      ok: false,
      response: json({ error: "Unauthorized: Invalid or expired admin session." }, 401)
    };
  }
  return { ok: true, payload };
}

export async function requireStudentAuth(
  request: Request,
  env: CertEnv
): Promise<{ ok: true; payload: StudentTokenPayload } | { ok: false; response: Response }> {
  if (!env.CERT_SIGNING_SECRET) {
    return {
      ok: false,
      response: json(
        {
          error:
            "Server configuration missing: CERT_SIGNING_SECRET must be set in Cloudflare Pages secrets."
        },
        503
      )
    };
  }
  const token = extractCookieValue(request, STUDENT_COOKIE_NAME);
  if (!token) {
    return {
      ok: false,
      response: json({ error: "Unauthorized: Signed-in student session required." }, 401)
    };
  }
  const payload = await verifyStudentToken(env.CERT_SIGNING_SECRET, token);
  if (!payload) {
    return {
      ok: false,
      response: json({ error: "Unauthorized: Invalid or expired student session." }, 401)
    };
  }
  return { ok: true, payload };
}

export async function verifyGoogleAccessToken(
  accessToken: string,
  env: CertEnv
): Promise<{ ok: true; email: string; name: string } | { ok: false; status: number; error: string }> {
  const endpoint = env.GOOGLE_USERINFO_ENDPOINT || "https://www.googleapis.com/oauth2/v3/userinfo";
  try {
    const userRes = await fetch(endpoint, {
      headers: { Authorization: `Bearer ${accessToken}` }
    });
    if (!userRes.ok) {
      return { ok: false, status: 401, error: "Invalid or expired Google OAuth session token." };
    }
    const gInfo = (await userRes.json()) as {
      email?: string;
      email_verified?: boolean;
      name?: string;
    };
    if (!gInfo.email || !gInfo.email.includes("@")) {
      return { ok: false, status: 401, error: "Google account did not provide a valid email." };
    }
    if (gInfo.email_verified === false) {
      return { ok: false, status: 403, error: "Google email address is not verified." };
    }
    return {
      ok: true,
      email: gInfo.email.trim().toLowerCase(),
      name: (gInfo.name || "").trim()
    };
  } catch {
    return { ok: false, status: 502, error: "Unable to verify Google identity with provider." };
  }
}

export function requireDatabase(
  env: CertEnv
): { ok: true; db: D1Database } | { ok: false; response: Response } {
  if (!env.DB) {
    return {
      ok: false,
      response: json(
        {
          error:
            "Database binding missing: Configure Cloudflare D1 binding named 'DB' and apply migrations."
        },
        503
      )
    };
  }
  return { ok: true, db: env.DB };
}

export async function buildSignedPdfDownloadUrl(
  certificateId: string,
  studentId: string,
  secret: string
): Promise<string> {
  const exp = Math.floor(Date.now() / 1000) + 3600; // 1 hour validity
  const sig = await hmacSignBase64Url(secret, `pdf:${certificateId}:${studentId}:${exp}`);
  const params = new URLSearchParams({
    id: certificateId,
    student_id: studentId,
    exp: String(exp),
    sig
  });
  return `/api/certificates/pdf?${params.toString()}`;
}

export async function verifyPdfDownloadSignature(
  certificateId: string,
  studentId: string,
  expStr: string | null,
  sig: string | null,
  secret: string
): Promise<boolean> {
  if (!expStr || !sig) return false;
  const exp = Number(expStr);
  if (!Number.isFinite(exp) || exp <= Math.floor(Date.now() / 1000)) return false;
  return hmacVerifyBase64Url(secret, `pdf:${certificateId}:${studentId}:${exp}`, sig);
}

export function getClientIp(request: Request): string {
  const cfIp = request.headers.get("CF-Connecting-IP");
  if (cfIp) return cfIp.trim().slice(0, 64);
  const xff = request.headers.get("X-Forwarded-For");
  if (xff) return xff.split(",")[0].trim().slice(0, 64);
  return "local-client";
}

interface RateLimitRow {
  scope_key: string;
  attempts: number;
  first_attempt_at: number;
  locked_until: number;
}

export async function checkRateLimit(
  db: D1Database,
  scopeKey: string,
  windowSeconds: number
): Promise<{ blocked: boolean; retryAfter: number; attempts: number }> {
  const now = Math.floor(Date.now() / 1000);
  const row = await db
    .prepare("SELECT * FROM auth_rate_limits WHERE scope_key = ?1 LIMIT 1")
    .bind(scopeKey)
    .first<RateLimitRow>();

  if (!row) return { blocked: false, retryAfter: 0, attempts: 0 };
  if (row.locked_until > now) {
    return { blocked: true, retryAfter: row.locked_until - now, attempts: row.attempts };
  }
  if (now - row.first_attempt_at > windowSeconds) {
    await db.prepare("DELETE FROM auth_rate_limits WHERE scope_key = ?1").bind(scopeKey).run();
    return { blocked: false, retryAfter: 0, attempts: 0 };
  }
  return { blocked: false, retryAfter: 0, attempts: row.attempts };
}

export async function recordRateLimitHit(
  db: D1Database,
  scopeKey: string,
  maxAttempts: number,
  windowSeconds: number,
  lockoutSeconds: number
): Promise<{ locked: boolean; retryAfter: number; attempts: number }> {
  const now = Math.floor(Date.now() / 1000);
  const current = await checkRateLimit(db, scopeKey, windowSeconds);
  if (current.blocked) {
    return { locked: true, retryAfter: current.retryAfter, attempts: current.attempts };
  }

  const nextAttempts = current.attempts + 1;
  const lockedUntil = nextAttempts >= maxAttempts ? now + lockoutSeconds : 0;

  await db
    .prepare(
      `INSERT INTO auth_rate_limits (scope_key, attempts, first_attempt_at, locked_until)
       VALUES (?1, 1, ?2, ?3)
       ON CONFLICT(scope_key) DO UPDATE SET
         attempts = CASE WHEN (?2 - first_attempt_at) > ?4 THEN 1 ELSE attempts + 1 END,
         first_attempt_at = CASE WHEN (?2 - first_attempt_at) > ?4 THEN ?2 ELSE first_attempt_at END,
         locked_until = CASE
           WHEN (CASE WHEN (?2 - first_attempt_at) > ?4 THEN 1 ELSE attempts + 1 END) >= ?5
           THEN ?2 + ?6
           ELSE 0
         END`
    )
    .bind(scopeKey, now, lockedUntil, windowSeconds, maxAttempts, lockoutSeconds)
    .run();

  return {
    locked: lockedUntil > now,
    retryAfter: lockedUntil > now ? lockoutSeconds : 0,
    attempts: nextAttempts
  };
}

export async function clearRateLimit(db: D1Database, scopeKey: string): Promise<void> {
  await db.prepare("DELETE FROM auth_rate_limits WHERE scope_key = ?1").bind(scopeKey).run();
}

/**
 * Registers a student idempotently or returns their existing permanent Student ID.
 * Uses atomic D1 db.batch() transaction combining sequence increment and student insert.
 */
export async function ensureOrRegisterStudent(
  db: D1Database,
  input: {
    full_name: string;
    email?: string | null;
    registration_year?: number;
    program_name?: string | null;
    school_college?: string | null;
  }
): Promise<{ student: StudentRow; created: boolean }> {
  const fullName = String(input.full_name || "").trim();
  if (fullName.length < 2 || fullName.length > 120) {
    throw new Error("Full name must be between 2 and 120 characters.");
  }

  const cleanEmail = input.email ? String(input.email).trim().toLowerCase() : "";
  const emailHash = cleanEmail ? await sha256Hex(cleanEmail) : null;

  if (emailHash) {
    const existing = await db
      .prepare("SELECT * FROM students WHERE email_hash = ?1 LIMIT 1")
      .bind(emailHash)
      .first<StudentRow>();
    if (existing) {
      return { student: existing, created: false };
    }
  }

  const currentYear = new Date().getUTCFullYear();
  const regYear = input.registration_year
    ? Math.min(2100, Math.max(2020, Math.floor(Number(input.registration_year))))
    : currentYear;

  const prefix = extractNamePrefix(fullName);
  const id = `stu-${generateUuid()}`;

  const incStmt = db
    .prepare(
      `INSERT INTO student_id_counters (registration_year, last_seq)
       VALUES (?1, 1)
       ON CONFLICT(registration_year) DO UPDATE SET last_seq = last_seq + 1`
    )
    .bind(regYear);

  const insertStmt = db
    .prepare(
      `INSERT INTO students (
         id, full_name, email, email_hash, student_id,
         name_prefix, registration_year, seq_number, program_name, school_college
       )
       SELECT
         ?1,
         ?2,
         ?3,
         ?4,
         (?5 || '-K8-' || printf('%04d', CAST(?6 AS INTEGER)) || '-' || printf('%03d', last_seq)),
         ?5,
         CAST(?6 AS INTEGER),
         last_seq,
         ?7,
         ?8
       FROM student_id_counters
       WHERE registration_year = ?6`
    )
    .bind(
      id,
      fullName,
      cleanEmail || null,
      emailHash,
      prefix,
      regYear,
      input.program_name ? String(input.program_name).trim() : null,
      input.school_college ? String(input.school_college).trim() : null
    );

  try {
    await db.batch([incStmt, insertStmt]);
  } catch (err) {
    // Handle concurrent race where two identical emails arrived simultaneously
    if (emailHash) {
      const winner = await db
        .prepare("SELECT * FROM students WHERE email_hash = ?1 LIMIT 1")
        .bind(emailHash)
        .first<StudentRow>();
      if (winner) {
        return { student: winner, created: false };
      }
    }
    throw err;
  }

  const createdRow = await db
    .prepare("SELECT * FROM students WHERE id = ?1 LIMIT 1")
    .bind(id)
    .first<StudentRow>();

  if (!createdRow) {
    throw new Error("Failed to read back created student record.");
  }

  return { student: createdRow, created: true };
}
