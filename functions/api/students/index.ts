import {
  buildSessionCookie,
  CertEnv,
  createStudentToken,
  ensureOrRegisterStudent,
  getClientIp,
  json,
  normalizeStudentId,
  recordRateLimitHit,
  requireAdminAuth,
  requireDatabase,
  sha256Hex,
  STUDENT_COOKIE_NAME,
  StudentRow,
  verifyGoogleAccessToken
} from "../../lib/certBackend";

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
    const q = (url.searchParams.get("q") || "").trim();
    const exactId = normalizeStudentId(url.searchParams.get("student_id"));

    if (exactId) {
      const student = await db
        .prepare("SELECT * FROM students WHERE student_id = ?1 LIMIT 1")
        .bind(exactId)
        .first<StudentRow>();
      if (!student) {
        return json({ error: "Student not found." }, 404);
      }
      return json({ student });
    }

    let rows: StudentRow[];
    if (q) {
      const like = `%${q}%`;
      const upperLike = `%${q.toUpperCase()}%`;
      const result = await db
        .prepare(
          `SELECT s.*,
             (SELECT COUNT(*) FROM certificates c WHERE c.student_id = s.student_id) AS certificate_count
           FROM students s
           WHERE s.full_name LIKE ?1 OR s.student_id LIKE ?2 OR COALESCE(s.email, '') LIKE ?1
           ORDER BY s.created_at DESC
           LIMIT 100`
        )
        .bind(like, upperLike)
        .all<StudentRow & { certificate_count: number }>();
      rows = result.results;
    } else {
      const result = await db
        .prepare(
          `SELECT s.*,
             (SELECT COUNT(*) FROM certificates c WHERE c.student_id = s.student_id) AS certificate_count
           FROM students s
           ORDER BY s.created_at DESC
           LIMIT 100`
        )
        .all<StudentRow & { certificate_count: number }>();
      rows = result.results;
    }

    return json({ students: rows });
  } catch (err) {
    return json(
      { error: err instanceof Error ? err.message : "Failed to query students." },
      500
    );
  }
}

export async function onRequestPost(context: {
  request: Request;
  env: CertEnv;
}): Promise<Response> {
  const { request, env } = context;

  const dbRes = requireDatabase(env);
  if (!dbRes.ok) return dbRes.response;
  const db = dbRes.db;

  try {
    const body = (await request.json()) as {
      full_name?: string;
      email?: string;
      registration_year?: number;
      program_name?: string;
      school_college?: string;
      googleAccessToken?: string;
    };

    const fullName = String(body.full_name || "").trim();
    let email = body.email ? String(body.email).trim().toLowerCase() : "";

    if (fullName.length < 2 || fullName.length > 120) {
      return json({ error: "Full name must be between 2 and 120 characters." }, 400);
    }

    const adminCheck = await requireAdminAuth(request, env);
    let verifiedGoogleEmail: string | null = null;

    if (body.googleAccessToken) {
      const googleRes = await verifyGoogleAccessToken(body.googleAccessToken.trim(), env);
      if (!googleRes.ok) {
        return json({ error: googleRes.error }, googleRes.status);
      }
      verifiedGoogleEmail = googleRes.email;
      email = verifiedGoogleEmail;
    }

    if (!adminCheck.ok) {
      // Rate-limit public student registration attempts per IP (20/hr max)
      const clientIp = getClientIp(request);
      const hit = await recordRateLimitHit(db, `stu_reg:${clientIp}`, 20, 3600, 3600);
      if (hit.locked) {
        return json(
          { error: `Too many registration requests. Try again in ${hit.retryAfter}s.` },
          429,
          { "Retry-After": String(hit.retryAfter) }
        );
      }
    }

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return json({ error: "Please provide a valid email address." }, 400);
    }

    if (!email && !adminCheck.ok) {
      return json({ error: "Email address is required when registering a student." }, 400);
    }

    const { student, created } = await ensureOrRegisterStudent(db, {
      full_name: fullName,
      email: email || null,
      registration_year: body.registration_year,
      program_name: body.program_name,
      school_college: body.school_college
    });

    const extraHeaders: Record<string, string> = {};
    // Only issue an authenticated student session cookie if Google OAuth verified their email
    if (verifiedGoogleEmail && env.CERT_SIGNING_SECRET) {
      const emailHash = await sha256Hex(verifiedGoogleEmail);
      const sessionToken = await createStudentToken(
        env.CERT_SIGNING_SECRET,
        student.student_id,
        emailHash,
        14400
      );
      extraHeaders["Set-Cookie"] = buildSessionCookie(
        request,
        STUDENT_COOKIE_NAME,
        sessionToken,
        14400
      );
    }

    return json(
      {
        created,
        student: {
          id: student.id,
          full_name: student.full_name,
          student_id: student.student_id,
          registration_year: student.registration_year,
          program_name: student.program_name,
          school_college: student.school_college,
          created_at: student.created_at
        }
      },
      created ? 201 : 200,
      extraHeaders
    );
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Failed to register student.";
    return json({ error: msg }, 400);
  }
}
