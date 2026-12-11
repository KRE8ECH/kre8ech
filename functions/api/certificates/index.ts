import {
  CertEnv,
  CertificateRow,
  json,
  normalizeStudentId,
  requireAdminAuth,
  requireDatabase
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
    const studentId = normalizeStudentId(url.searchParams.get("student_id"));
    const q = (url.searchParams.get("q") || "").trim();

    let rows: Array<CertificateRow & { full_name: string }>;

    if (studentId) {
      const res = await db
        .prepare(
          `SELECT c.*, s.full_name
           FROM certificates c
           INNER JOIN students s ON s.student_id = c.student_id
           WHERE c.student_id = ?1
           ORDER BY c.issue_date DESC, c.created_at DESC`
        )
        .bind(studentId)
        .all<CertificateRow & { full_name: string }>();
      rows = res.results;
    } else if (q) {
      const like = `%${q}%`;
      const upperLike = `%${q.toUpperCase()}%`;
      const res = await db
        .prepare(
          `SELECT c.*, s.full_name
           FROM certificates c
           INNER JOIN students s ON s.student_id = c.student_id
           WHERE c.student_id LIKE ?2
              OR s.full_name LIKE ?1
              OR c.certificate_title LIKE ?1
              OR c.program_name LIKE ?1
           ORDER BY c.created_at DESC
           LIMIT 150`
        )
        .bind(like, upperLike)
        .all<CertificateRow & { full_name: string }>();
      rows = res.results;
    } else {
      const res = await db
        .prepare(
          `SELECT c.*, s.full_name
           FROM certificates c
           INNER JOIN students s ON s.student_id = c.student_id
           ORDER BY c.created_at DESC
           LIMIT 150`
        )
        .all<CertificateRow & { full_name: string }>();
      rows = res.results;
    }

    return json({ certificates: rows });
  } catch (err) {
    return json(
      { error: err instanceof Error ? err.message : "Failed to load certificates." },
      500
    );
  }
}
