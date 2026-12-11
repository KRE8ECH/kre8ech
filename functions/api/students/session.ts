import {
  buildSessionCookie,
  CertEnv,
  createStudentToken,
  ensureOrRegisterStudent,
  json,
  requireDatabase,
  requireStudentAuth,
  sha256Hex,
  STUDENT_COOKIE_NAME,
  StudentRow,
  verifyGoogleAccessToken,
  verifySameOriginCsrf
} from "../../lib/certBackend";

export async function onRequestGet(context: {
  request: Request;
  env: CertEnv;
}): Promise<Response> {
  const auth = await requireStudentAuth(context.request, context.env);
  if (!auth.ok) return auth.response;
  return json({
    authenticated: true,
    student_id: auth.payload.student_id,
    exp: auth.payload.exp
  });
}

export async function onRequestPost(context: {
  request: Request;
  env: CertEnv;
}): Promise<Response> {
  const { request, env } = context;

  const csrfErr = verifySameOriginCsrf(request);
  if (csrfErr) return csrfErr;

  if (!env.CERT_SIGNING_SECRET) {
    return json(
      { error: "Server configuration missing: CERT_SIGNING_SECRET must be set." },
      503
    );
  }

  const dbRes = requireDatabase(env);
  if (!dbRes.ok) return dbRes.response;
  const db = dbRes.db;

  try {
    const body = (await request.json()) as {
      googleAccessToken?: string;
      full_name?: string;
      program_name?: string;
      school_college?: string;
      autoCreateIfMissing?: boolean;
    };

    const accessToken = typeof body.googleAccessToken === "string" ? body.googleAccessToken.trim() : "";
    if (!accessToken) {
      return json(
        { error: "Verified Google OAuth token is required to create a student session." },
        401
      );
    }

    const googleRes = await verifyGoogleAccessToken(accessToken, env);
    if (!googleRes.ok) {
      return json({ error: googleRes.error }, googleRes.status);
    }

    const emailHash = await sha256Hex(googleRes.email);
    let student = await db
      .prepare(
        "SELECT id, full_name, student_id, registration_year, program_name, school_college, created_at FROM students WHERE email_hash = ?1 LIMIT 1"
      )
      .bind(emailHash)
      .first<Omit<StudentRow, "email" | "email_hash" | "name_prefix" | "seq_number">>();

    if (!student && body.autoCreateIfMissing) {
      const displayName =
        (body.full_name || "").trim() ||
        googleRes.name ||
        googleRes.email.split("@")[0].replace(/[._]/g, " ");
      const createdRes = await ensureOrRegisterStudent(db, {
        full_name: displayName,
        email: googleRes.email,
        program_name: body.program_name,
        school_college: body.school_college
      });
      student = {
        id: createdRes.student.id,
        full_name: createdRes.student.full_name,
        student_id: createdRes.student.student_id,
        registration_year: createdRes.student.registration_year,
        program_name: createdRes.student.program_name,
        school_college: createdRes.student.school_college,
        created_at: createdRes.student.created_at
      };
    }

    if (!student) {
      return json(
        {
          error:
            "No registered student record found for this verified Google account. Please register first."
        },
        404
      );
    }

    const sessionToken = await createStudentToken(
      env.CERT_SIGNING_SECRET,
      student.student_id,
      emailHash,
      14400
    );
    const cookie = buildSessionCookie(request, STUDENT_COOKIE_NAME, sessionToken, 14400);

    return json(
      { authenticated: true, student },
      200,
      { "Set-Cookie": cookie }
    );
  } catch (err) {
    return json(
      { error: err instanceof Error ? err.message : "Failed to establish student session." },
      500
    );
  }
}

export async function onRequestDelete(context: {
  request: Request;
}): Promise<Response> {
  const csrfErr = verifySameOriginCsrf(context.request);
  if (csrfErr) return csrfErr;

  const clearCookie = buildSessionCookie(context.request, STUDENT_COOKIE_NAME, "", 0);
  return json({ ok: true, authenticated: false }, 200, { "Set-Cookie": clearCookie });
}
