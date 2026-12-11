-- KRE8ECH Certificate Management System
-- Migration 0002: Support optional externally designed Custom PDF Upload

ALTER TABLE certificates
ADD COLUMN pdf_source TEXT NOT NULL DEFAULT 'template'
CHECK (pdf_source IN ('template', 'uploaded'));

CREATE TABLE IF NOT EXISTS certificate_files (
  certificate_id TEXT PRIMARY KEY,
  file_name TEXT NOT NULL CHECK (length(trim(file_name)) > 0),
  pdf_base64 TEXT NOT NULL,
  size_bytes INTEGER NOT NULL CHECK (size_bytes > 5 AND size_bytes <= 2097152),
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  FOREIGN KEY (certificate_id) REFERENCES certificates(id) ON DELETE CASCADE
);
