import {
  buildSessionCookie,
  buildSignedPdfDownloadUrl,
  CertEnv,
  CertificateRow,
  createStudentToken,
  ensureOrRegisterStudent,
  json,
  normalizeStudentId,
  requireDatabase,
  requireStudentAuth,
  sha256Hex,
  STUDENT_COOKIE_NAME,
  StudentRow,
  verifyGoogleAccessToken
} from "../../lib/certBackend";

/**
 * Authenticated Student Certificates Lookup: POST /api/students/lookup
 * Strictly requires EITHER:
 *  - a verified HttpOnly kre8ech_student_session cookie, OR
 *  - a live verified Google OAuth access token.
 * Never trusts an unverified raw email string from the request body.
 */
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
      email?: string;
      student_id?: string;
      full_name?: string;
      school_college?: string;
      program_name?: string;
      googleAccessToken?: string;
      autoCreateIfMissing?: boolean;
    };

    let authedEmailHash: string | null = null;
    let authedStudentId: string | null = null;
    let resolvedEmail: string | null = null;
    let resolvedGoogleName = "";
    let shouldSetCookie = false;

    const accessToken = typeof body.googleAccessToken === "string" ? body.googleAccessToken.trim() : "";

    if (accessToken) {
      const googleRes = await verifyGoogleAccessToken(accessToken, env);
      if (!googleRes.ok) {
        return json({ error: googleRes.error }, googleRes.status);
      }
      resolvedEmail = googleRes.email;
      resolvedGoogleName = googleRes.name;
      authedEmailHash = await sha256Hex(resolvedEmail);
      shouldSetCookie = true;
    } else {
      const cookieAuth = await requireStudentAuth(request, env);
      if (!cookieAuth.ok) {
        return json(
          {
            error:
              "Unauthorized: Verified Google Sign-In or active student session is required to access your certificates."
          },
          401
        );
      }
      authedEmailHash = cookieAuth.payload.email_hash;
      authedStudentId = cookieAuth.payload.student_id;
    }

    // Prevent horizontal IDOR: if caller also sent an email or student_id, verify it belongs to the authenticated user
    if (body.email && typeof body.email === "string") {
      const requestedHash = await sha256Hex(body.email.trim().toLowerCase());
      if (requestedHash !== authedEmailHash) {
        return json(
          { error: "Forbidden: You can only access certificates for your own verified account." },
          403
        );
      }
    }

    if (body.student_id && authedStudentId) {
      const requestedSid = normalizeStudentId(body.student_id);
      if (requestedSid && requestedSid !== authedStudentId) {
        return json(
          { error: "Forbidden: You cannot access another student's Student ID." },
          403
        );
      }
    }

    let student = await db
      .prepare(
        "SELECT id, full_name, student_id, registration_year, program_name, school_college, created_at FROM students WHERE email_hash = ?1 LIMIT 1"
      )
      .bind(authedEmailHash)
      .first<Omit<StudentRow, "email" | "email_hash" | "name_prefix" | "seq_number">>();

    if (!student && body.autoCreateIfMissing && accessToken && resolvedEmail) {
      const candidateName =
        (body.full_name || "").trim() ||
        resolvedGoogleName ||
        resolvedEmail.split("@")[0].replace(/[._]/g, " ");
      if (candidateName.length >= 2) {
        const createdRes = await ensureOrRegisterStudent(db, {
          full_name: candidateName,
          email: resolvedEmail,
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
    }

    if (!student) {
      return json(
        {
          error: "Student account not found for your verified identity.",
          student: null,
          certificates: []
        },
        404
      );
    }

    if (authedStudentId && student.student_id !== authedStudentId) {
      return json({ error: "Forbidden: Session identity mismatch." }, 403);
    }

    const certsRes = await db
      .prepare(
        `SELECT id, student_id, certificate_title, program_name, certificate_type, issue_date, pdf_source, template_id, status, created_at
         FROM certificates
         WHERE student_id = ?1
         ORDER BY issue_date DESC, created_at DESC`
      )
      .bind(student.student_id)
      .all<CertificateRow>();

    const signingSecret = env.CERT_SIGNING_SECRET || "";
    const certificates = await Promise.all(
      certsRes.results.map(async (c) => ({
        id: c.id,
        student_id: c.student_id,
        certificate_title: c.certificate_title,
        program_name: c.program_name,
        certificate_type: c.certificate_type,
        issue_date: c.issue_date,
        pdf_source: c.pdf_source || "template",
        template_id: c.template_id || null,
        status: c.status,
        created_at: c.created_at,
        download_url:
          c.status === "Verified" && signingSecret
            ? await buildSignedPdfDownloadUrl(c.id, c.student_id, signingSecret)
            : null
      }))
    );

    const extraHeaders: Record<string, string> = {};
    if (shouldSetCookie && signingSecret && authedEmailHash) {
      const cookieVal = await createStudentToken(
        signingSecret,
        student.student_id,
        authedEmailHash,
        14400
      );
      extraHeaders["Set-Cookie"] = buildSessionCookie(request, STUDENT_COOKIE_NAME, cookieVal, 14400);
    }

    return json({ student, certificates }, 200, extraHeaders);
  } catch (err) {
    return json(
      { error: err instanceof Error ? err.message : "Failed to lookup student certificates." },
      500
    );
  }
}
