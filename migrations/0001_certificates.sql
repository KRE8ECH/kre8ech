-- KRE8ECH Certificate Management & Verification System
-- Cloudflare D1 SQLite Migration 0001
-- Target binding: env.DB (D1Database)

PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS students (
  id TEXT PRIMARY KEY,
  full_name TEXT NOT NULL CHECK (length(trim(full_name)) > 0),
  email TEXT,
  email_hash TEXT UNIQUE,
  student_id TEXT NOT NULL UNIQUE CHECK (student_id GLOB '[A-Z][A-Z][A-Z][A-Z]-K8-[0-9][0-9][0-9][0-9]-*'),
  name_prefix TEXT NOT NULL CHECK (length(name_prefix) = 4),
  registration_year INTEGER NOT NULL CHECK (registration_year >= 2020 AND registration_year <= 2100),
  seq_number INTEGER NOT NULL CHECK (seq_number >= 1),
  program_name TEXT,
  school_college TEXT,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  UNIQUE (registration_year, seq_number)
);

CREATE TABLE IF NOT EXISTS student_id_counters (
  registration_year INTEGER PRIMARY KEY,
  last_seq INTEGER NOT NULL DEFAULT 0 CHECK (last_seq >= 0)
);

CREATE TABLE IF NOT EXISTS certificates (
  id TEXT PRIMARY KEY,
  student_id TEXT NOT NULL,
  certificate_title TEXT NOT NULL CHECK (length(trim(certificate_title)) > 0),
  program_name TEXT NOT NULL CHECK (length(trim(program_name)) > 0),
  certificate_type TEXT NOT NULL CHECK (certificate_type IN ('Participation', 'Completion', 'Achievement')),
  issue_date TEXT NOT NULL CHECK (issue_date GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  pdf_url TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'Verified' CHECK (status IN ('Verified', 'Revoked')),
  revoked_reason TEXT,
  revoked_at TEXT,
  issued_by TEXT NOT NULL DEFAULT 'admin',
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  FOREIGN KEY (student_id) REFERENCES students(student_id) ON UPDATE CASCADE ON DELETE RESTRICT
);

CREATE INDEX IF NOT EXISTS idx_students_student_id ON students(student_id);
CREATE INDEX IF NOT EXISTS idx_students_full_name ON students(full_name);
CREATE INDEX IF NOT EXISTS idx_students_email_hash ON students(email_hash);
CREATE INDEX IF NOT EXISTS idx_certificates_student_id ON certificates(student_id);
CREATE INDEX IF NOT EXISTS idx_certificates_status ON certificates(status);
