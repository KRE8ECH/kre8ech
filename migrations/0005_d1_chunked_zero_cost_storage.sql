-- KRE8ECH Certificate Management System
-- Migration 0005: Zero-Cost Cloudflare D1 Chunked Binary Storage & Immutable Template Versioning

CREATE TABLE IF NOT EXISTS d1_binary_objects (
  asset_key TEXT PRIMARY KEY,
  content_type TEXT NOT NULL CHECK (content_type IN ('application/pdf', 'image/png', 'image/jpeg')),
  sha256_hex TEXT NOT NULL CHECK (length(sha256_hex) = 64),
  total_bytes INTEGER NOT NULL CHECK (total_bytes > 5 AND total_bytes <= 4194304),
  chunk_count INTEGER NOT NULL CHECK (chunk_count >= 1 AND chunk_count <= 16),
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);

CREATE TABLE IF NOT EXISTS d1_binary_chunks (
  asset_key TEXT NOT NULL,
  chunk_index INTEGER NOT NULL CHECK (chunk_index >= 0),
  chunk_data BLOB NOT NULL CHECK (length(chunk_data) > 0 AND length(chunk_data) <= 921600),
  chunk_sha256 TEXT NOT NULL CHECK (length(chunk_sha256) = 64),
  PRIMARY KEY (asset_key, chunk_index),
  FOREIGN KEY (asset_key) REFERENCES d1_binary_objects(asset_key) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS certificate_template_versions (
  template_id TEXT NOT NULL,
  version INTEGER NOT NULL CHECK (version >= 1),
  file_format TEXT NOT NULL CHECK (file_format IN ('pdf', 'png', 'jpg')),
  file_name TEXT NOT NULL CHECK (length(trim(file_name)) > 0),
  size_bytes INTEGER NOT NULL CHECK (size_bytes > 5 AND size_bytes <= 4194304),
  asset_key TEXT NOT NULL,
  overlay_config_json TEXT NOT NULL,
  created_by TEXT NOT NULL DEFAULT 'admin',
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  PRIMARY KEY (template_id, version),
  FOREIGN KEY (template_id) REFERENCES certificate_templates(id) ON DELETE CASCADE,
  FOREIGN KEY (asset_key) REFERENCES d1_binary_objects(asset_key) ON DELETE RESTRICT
);

ALTER TABLE certificates ADD COLUMN template_version INTEGER;
ALTER TABLE certificates ADD COLUMN overlay_snapshot_json TEXT;
ALTER TABLE certificates ADD COLUMN binary_asset_key TEXT REFERENCES d1_binary_objects(asset_key) ON DELETE RESTRICT;

CREATE INDEX IF NOT EXISTS idx_tpl_versions_asset ON certificate_template_versions(asset_key);
CREATE INDEX IF NOT EXISTS idx_certificates_tpl_ver ON certificates(template_id, template_version);
CREATE INDEX IF NOT EXISTS idx_certificates_binary_asset ON certificates(binary_asset_key);
