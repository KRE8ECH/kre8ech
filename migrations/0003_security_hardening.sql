-- KRE8ECH Certificate Management System
-- Migration 0003: Server-side rate limiting and duplicate-certificate constraint

CREATE TABLE IF NOT EXISTS auth_rate_limits (
  scope_key TEXT PRIMARY KEY,
  attempts INTEGER NOT NULL DEFAULT 0 CHECK (attempts >= 0),
  first_attempt_at INTEGER NOT NULL,
  locked_until INTEGER NOT NULL DEFAULT 0
);

CREATE UNIQUE INDEX IF NOT EXISTS idx_certificates_unique_award
ON certificates(student_id, program_name, certificate_type, issue_date);
