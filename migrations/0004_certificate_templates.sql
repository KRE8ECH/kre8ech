-- KRE8ECH Certificate Template Management System
-- Migration 0004: Reusable Admin-managed PDF / PNG / JPG certificate templates + frozen rendered PDFs

CREATE TABLE IF NOT EXISTS certificate_templates (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL CHECK (length(trim(name)) >= 2 AND length(trim(name)) <= 120),
  file_format TEXT NOT NULL CHECK (file_format IN ('pdf', 'png', 'jpg')),
  file_name TEXT NOT NULL CHECK (length(trim(file_name)) > 0),
  size_bytes INTEGER NOT NULL CHECK (size_bytes > 5 AND size_bytes <= 4194304),
  assigned_types_json TEXT NOT NULL DEFAULT '[]',
  is_active INTEGER NOT NULL DEFAULT 1 CHECK (is_active IN (0, 1)),
  overlay_config_json TEXT NOT NULL,
  storage_backend TEXT NOT NULL CHECK (storage_backend IN ('d1', 'r2')),
  r2_key TEXT,
  version INTEGER NOT NULL DEFAULT 1 CHECK (version >= 1),
  created_by TEXT NOT NULL DEFAULT 'admin',
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);

CREATE TABLE IF NOT EXISTS certificate_template_assets (
  template_id TEXT PRIMARY KEY,
  asset_base64 TEXT NOT NULL,
  size_bytes INTEGER NOT NULL CHECK (size_bytes > 5 AND size_bytes <= 4194304),
  updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  FOREIGN KEY (template_id) REFERENCES certificate_templates(id) ON DELETE CASCADE
);

-- Stores exact frozen PDFs generated from designer templates so replacing/editing a template never alters existing issued certificates
CREATE TABLE IF NOT EXISTS certificate_rendered_pdfs (
  certificate_id TEXT PRIMARY KEY,
  template_id TEXT,
  storage_backend TEXT NOT NULL CHECK (storage_backend IN ('d1', 'r2')),
  r2_key TEXT,
  pdf_base64 TEXT,
  size_bytes INTEGER NOT NULL CHECK (size_bytes > 5 AND size_bytes <= 5242880),
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  FOREIGN KEY (certificate_id) REFERENCES certificates(id) ON DELETE CASCADE
);

ALTER TABLE certificates
ADD COLUMN template_id TEXT REFERENCES certificate_templates(id) ON DELETE RESTRICT;

CREATE INDEX IF NOT EXISTS idx_certificates_template_id ON certificates(template_id);
CREATE INDEX IF NOT EXISTS idx_templates_active ON certificate_templates(is_active);
