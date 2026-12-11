import {
  CertEnv,
  CertificateRow,
  isValidStudentIdFormat,
  json,
  normalizeStudentId,
  PublicStudentDTO,
  requireDatabase
} from "../../lib/certBackend";

/**
 * Public verification endpoint: GET /api/certificates/verify?student_id=RAHU-K8-2026-127
 * Strictly selects & returns ONLY public non-sensitive fields and NEVER returns
 * student email, school, internal notes, or signed PDF download URLs.
 */
export async function onRequestGet(context: {
  request: Request;
  env: CertEnv;
}): Promise<Response> {
  const dbRes = requireDatabase(context.env);
  if (!dbRes.ok) return dbRes.response;
  const db = dbRes.db;

  try {
    const url = new URL(context.request.url);
    const rawId = url.searchParams.get("student_id") || url.searchParams.get("id") || "";
    const studentId = normalizeStudentId(rawId);

    if (!studentId || !isValidStudentIdFormat(studentId)) {
      return json(
        {
          valid: false,
          status: "Invalid",
          message:
            "Invalid Student ID format. Expected format: NAME-K8-YYYY-NNN (e.g. RAHU-K8-2026-127).",
          student: null,
          certificates: []
        },
        400
      );
    }

    const student = await db
      .prepare(
        `SELECT student_id, full_name, registration_year
         FROM students
         WHERE student_id = ?1
         LIMIT 1`
      )
      .bind(studentId)
      .first<PublicStudentDTO>();

    if (!student) {
      return json(
        {
          valid: false,
          status: "Invalid",
          message: `No verified KRE8ECH record exists for Student ID "${studentId}".`,
          student: null,
          certificates: []
        },
        404
      );
    }

    const certsRes = await db
      .prepare(
        `SELECT id, student_id, certificate_title, program_name, certificate_type, issue_date, pdf_source, template_id, status, revoked_at, created_at
         FROM certificates
         WHERE student_id = ?1
         ORDER BY issue_date DESC, created_at DESC`
      )
      .bind(student.student_id)
      .all<CertificateRow>();

    const publicCertificates = certsRes.results.map((c) => ({
      id: c.id,
      student_id: c.student_id,
      full_name: student.full_name,
      certificate_title: c.certificate_title,
      program_name: c.program_name,
      certificate_type: c.certificate_type,
      issue_date: c.issue_date,
      pdf_source: c.pdf_source || "template",
      template_id: c.template_id || null,
      status: c.status, // "Verified" | "Revoked"
      revoked_at: c.status === "Revoked" ? c.revoked_at : null
    }));

    const verifiedCount = publicCertificates.filter((c) => c.status === "Verified").length;
    const revokedCount = publicCertificates.filter((c) => c.status === "Revoked").length;

    const overallStatus =
      publicCertificates.length === 0
        ? "Verified"
        : verifiedCount === 0 && revokedCount > 0
        ? "Revoked"
        : "Verified";

    return json({
      valid: true,
      status: overallStatus,
      verified_count: verifiedCount,
      revoked_count: revokedCount,
      student,
      certificates: publicCertificates
    });
  } catch (err) {
    return json(
      { error: err instanceof Error ? err.message : "Certificate verification failed." },
      500
    );
  }
}
