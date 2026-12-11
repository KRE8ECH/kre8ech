import { PDFDocument } from "pdf-lib";
import {
  ALLOWED_CERTIFICATE_TYPES,
  base64ToBytes,
  bytesToBase64,
  CertificateRow,
  CertificateType,
  D1Database,
  D1PreparedStatement,
  sha256BytesHex
} from "./certBackend";

export type TemplateFileFormat = "pdf" | "png" | "jpg";
export type TemplateTextAlign = "left" | "center" | "right";

export interface TemplateTextFieldConfig {
  enabled: boolean;
  xPct: number;
  yPct: number;
  fontSize: number;
  color: string;
  align: TemplateTextAlign;
  bold: boolean;
  prefix?: string;
}

export interface TemplateQrConfig {
  enabled: boolean;
  xPct: number;
  yPct: number;
  sizePt: number;
  includeLabel: boolean;
}

export interface TemplateSignatureConfig {
  enabled: boolean;
  xPct: number;
  yPct: number;
  signerName: string;
  signerTitle: string;
  fontSize: number;
  color: string;
}

export interface TemplateOverlayConfig {
  studentName: TemplateTextFieldConfig;
  studentId: TemplateTextFieldConfig;
  certificateTitle: TemplateTextFieldConfig;
  programName: TemplateTextFieldConfig;
  issueDate: TemplateTextFieldConfig;
  qrCode: TemplateQrConfig;
  signatureArea: TemplateSignatureConfig;
}

export interface CertificateTemplateRow {
  id: string;
  name: string;
  file_format: TemplateFileFormat;
  file_name: string;
  size_bytes: number;
  assigned_types_json: string;
  is_active: number;
  overlay_config_json: string;
  storage_backend: "d1" | "r2";
  r2_key: string | null;
  version: number;
  created_by: string;
  created_at: string;
  updated_at: string;
}

export interface CertificateTemplateVersionRow {
  template_id: string;
  version: number;
  file_format: TemplateFileFormat;
  file_name: string;
  size_bytes: number;
  asset_key: string;
  overlay_config_json: string;
  created_by: string;
  created_at: string;
}

export interface CertificateOverlaySnapshot {
  version: number;
  templateId: string;
  templateVersion: number;
  fileFormat: TemplateFileFormat;
  overlayConfig: TemplateOverlayConfig;
  fullName: string;
  studentId: string;
  certificateTitle: string;
  programName: string;
  certificateType: CertificateType;
  issueDate: string;
  verifyUrl: string;
  createdAtIso: string;
}

export interface CertificateTemplateDTO {
  id: string;
  name: string;
  file_format: TemplateFileFormat;
  file_name: string;
  size_bytes: number;
  assigned_types: CertificateType[];
  is_active: boolean;
  overlay_config: TemplateOverlayConfig;
  storage_backend: "d1";
  r2_key: null;
  version: number;
  usage_count: number;
  created_by: string;
  created_at: string;
  updated_at: string;
}

export interface D1StorageTelemetry {
  storage_mode: "d1_chunked_blob";
  free_tier_quota_bytes: number;
  chunk_size_bytes: number;
  total_binary_bytes: number;
  total_binary_objects: number;
  total_binary_chunks: number;
  legacy_base64_bytes: number;
  metadata_estimated_bytes: number;
  total_estimated_bytes: number;
  quota_used_percent: number;
  total_students: number;
  total_certificates: number;
  total_templates: number;
  total_template_versions: number;
  reclaimable_versions: number;
  reclaimable_objects: number;
  reclaimable_bytes: number;
}

// Keep every single D1 row BLOB <= 750 KB (well under Cloudflare D1's 2,000,000-byte row/BLOB limit)
export const MAX_D1_CHUNK_BYTES = 750 * 1024;
export const MAX_TEMPLATE_UPLOAD_BYTES = 3 * 1024 * 1024; // 3 MB -> max 4 chunks
export const MAX_ONE_OFF_PDF_UPLOAD_BYTES = 3 * 1024 * 1024; // 3 MB -> max 4 chunks
export const D1_FREE_TIER_DB_BYTES = 500 * 1024 * 1024; // 500 MB per D1 DB

function clampNumber(val: unknown, min: number, max: number, fallback: number): number {
  const n = Number(val);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, n));
}

function sanitizeHexColor(raw: unknown, fallback: string): string {
  const s = typeof raw === "string" ? raw.trim() : "";
  return /^#[0-9a-fA-F]{6}$/.test(s) ? s.toUpperCase() : fallback;
}

function sanitizeAlign(raw: unknown, fallback: TemplateTextAlign): TemplateTextAlign {
  if (raw === "left" || raw === "center" || raw === "right") return raw;
  return fallback;
}

export function createDefaultOverlayConfig(format: TemplateFileFormat): TemplateOverlayConfig {
  const isImage = format === "png" || format === "jpg";
  return {
    certificateTitle: {
      enabled: true,
      xPct: 50,
      yPct: 28,
      fontSize: 18,
      color: "#202124",
      align: "center",
      bold: true
    },
    studentName: {
      enabled: true,
      xPct: 50,
      yPct: 43,
      fontSize: 30,
      color: "#121316",
      align: "center",
      bold: true
    },
    studentId: {
      enabled: true,
      xPct: 50,
      yPct: 50.5,
      fontSize: 11,
      color: "#202124",
      align: "center",
      bold: true,
      prefix: "Student ID: "
    },
    programName: {
      enabled: true,
      xPct: 50,
      yPct: 59,
      fontSize: 14,
      color: "#202124",
      align: "center",
      bold: true
    },
    issueDate: {
      enabled: true,
      xPct: 18,
      yPct: 82,
      fontSize: 11,
      color: "#202124",
      align: "left",
      bold: true,
      prefix: "Issued: "
    },
    qrCode: {
      enabled: true,
      xPct: 86,
      yPct: 79,
      sizePt: 80,
      includeLabel: true
    },
    signatureArea: {
      enabled: isImage,
      xPct: 50,
      yPct: 81,
      signerName: "KRE8ECH Team",
      signerTitle: "Authorized Signatory • KRE8ECH",
      fontSize: 11,
      color: "#202124"
    }
  };
}

function normalizeTextField(
  raw: unknown,
  def: TemplateTextFieldConfig
): TemplateTextFieldConfig {
  const obj = raw && typeof raw === "object" ? (raw as Record<string, unknown>) : {};
  return {
    enabled: typeof obj.enabled === "boolean" ? obj.enabled : def.enabled,
    xPct: clampNumber(obj.xPct, 2, 98, def.xPct),
    yPct: clampNumber(obj.yPct, 2, 98, def.yPct),
    fontSize: clampNumber(obj.fontSize, 7, 64, def.fontSize),
    color: sanitizeHexColor(obj.color, def.color),
    align: sanitizeAlign(obj.align, def.align),
    bold: typeof obj.bold === "boolean" ? obj.bold : def.bold,
    prefix:
      typeof obj.prefix === "string" ? obj.prefix.slice(0, 40) : def.prefix
  };
}

export function normalizeOverlayConfig(
  raw: unknown,
  format: TemplateFileFormat
): TemplateOverlayConfig {
  const def = createDefaultOverlayConfig(format);
  const obj = raw && typeof raw === "object" ? (raw as Record<string, unknown>) : {};
  const qrRaw = obj.qrCode && typeof obj.qrCode === "object" ? (obj.qrCode as Record<string, unknown>) : {};
  const sigRaw =
    obj.signatureArea && typeof obj.signatureArea === "object"
      ? (obj.signatureArea as Record<string, unknown>)
      : {};

  return {
    certificateTitle: normalizeTextField(obj.certificateTitle, def.certificateTitle),
    studentName: normalizeTextField(obj.studentName, def.studentName),
    studentId: normalizeTextField(obj.studentId, def.studentId),
    programName: normalizeTextField(obj.programName, def.programName),
    issueDate: normalizeTextField(obj.issueDate, def.issueDate),
    qrCode: {
      enabled: typeof qrRaw.enabled === "boolean" ? qrRaw.enabled : def.qrCode.enabled,
      xPct: clampNumber(qrRaw.xPct, 6, 94, def.qrCode.xPct),
      yPct: clampNumber(qrRaw.yPct, 8, 92, def.qrCode.yPct),
      sizePt: clampNumber(qrRaw.sizePt, 44, 145, def.qrCode.sizePt),
      includeLabel:
        typeof qrRaw.includeLabel === "boolean"
          ? qrRaw.includeLabel
          : def.qrCode.includeLabel
    },
    signatureArea: {
      enabled:
        typeof sigRaw.enabled === "boolean" ? sigRaw.enabled : def.signatureArea.enabled,
      xPct: clampNumber(sigRaw.xPct, 10, 90, def.signatureArea.xPct),
      yPct: clampNumber(sigRaw.yPct, 10, 92, def.signatureArea.yPct),
      signerName:
        typeof sigRaw.signerName === "string" && sigRaw.signerName.trim()
          ? sigRaw.signerName.trim().slice(0, 60)
          : def.signatureArea.signerName,
      signerTitle:
        typeof sigRaw.signerTitle === "string" && sigRaw.signerTitle.trim()
          ? sigRaw.signerTitle.trim().slice(0, 80)
          : def.signatureArea.signerTitle,
      fontSize: clampNumber(sigRaw.fontSize, 7, 24, def.signatureArea.fontSize),
      color: sanitizeHexColor(sigRaw.color, def.signatureArea.color)
    }
  };
}

export function normalizeAssignedTypes(raw: unknown): CertificateType[] {
  if (!Array.isArray(raw)) return [];
  const unique = new Set<CertificateType>();
  for (const item of raw) {
    const clean = String(item || "").trim() as CertificateType;
    if (ALLOWED_CERTIFICATE_TYPES.includes(clean)) {
      unique.add(clean);
    }
  }
  return Array.from(unique);
}

export function toCertificateTemplateDTO(
  row: CertificateTemplateRow,
  usageCount = 0
): CertificateTemplateDTO {
  let assignedTypes: CertificateType[] = [];
  try {
    assignedTypes = normalizeAssignedTypes(JSON.parse(row.assigned_types_json));
  } catch {
    assignedTypes = [];
  }

  let parsedOverlay: unknown = null;
  try {
    parsedOverlay = JSON.parse(row.overlay_config_json);
  } catch {
    parsedOverlay = null;
  }

  return {
    id: row.id,
    name: row.name,
    file_format: row.file_format,
    file_name: row.file_name,
    size_bytes: row.size_bytes,
    assigned_types: assignedTypes,
    is_active: Number(row.is_active) === 1,
    overlay_config: normalizeOverlayConfig(parsedOverlay, row.file_format),
    storage_backend: "d1",
    r2_key: null,
    version: Number(row.version || 1),
    usage_count: Number(usageCount || 0),
    created_by: row.created_by,
    created_at: row.created_at,
    updated_at: row.updated_at
  };
}

export function getTemplateContentType(format: TemplateFileFormat): string {
  if (format === "pdf") return "application/pdf";
  if (format === "png") return "image/png";
  return "image/jpeg";
}

export async function validateAndDecodeTemplateUpload(input: {
  fileBase64: string;
  fileName: string;
}): Promise<
  | { ok: true; format: TemplateFileFormat; cleanFileName: string; bytes: Uint8Array; base64: string }
  | { ok: false; error: string }
> {
  const raw = String(input.fileBase64 || "").trim();
  if (!raw) {
    return { ok: false, error: "Template file payload is required." };
  }

  let bytes: Uint8Array;
  try {
    bytes = base64ToBytes(raw);
  } catch {
    return { ok: false, error: "Invalid Base64 encoded template file." };
  }

  if (bytes.byteLength < 12 || bytes.byteLength > MAX_TEMPLATE_UPLOAD_BYTES) {
    return {
      ok: false,
      error: `Template file must be between 12 bytes and ${Math.round(
        MAX_TEMPLATE_UPLOAD_BYTES / (1024 * 1024)
      )} MB.`
    };
  }

  let format: TemplateFileFormat | null = null;
  if (
    bytes[0] === 0x25 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x44 &&
    bytes[3] === 0x46 &&
    bytes[4] === 0x2d
  ) {
    format = "pdf";
  } else if (
    bytes[0] === 0x89 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x4e &&
    bytes[3] === 0x47 &&
    bytes[4] === 0x0d &&
    bytes[5] === 0x0a &&
    bytes[6] === 0x1a &&
    bytes[7] === 0x0a
  ) {
    format = "png";
  } else if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) {
    format = "jpg";
  }

  if (!format) {
    return {
      ok: false,
      error: "Unsupported file format. Upload a valid A4 landscape PDF, PNG, or JPG template."
    };
  }

  try {
    if (format === "pdf") {
      const pdf = await PDFDocument.load(bytes, {
        ignoreEncryption: false,
        throwOnInvalidObject: true
      });
      if (pdf.getPageCount() < 1) {
        return { ok: false, error: "Uploaded PDF template contains zero pages." };
      }
      const probe = await PDFDocument.create();
      await probe.embedPdf(bytes, [0]);
    } else if (format === "png") {
      const probe = await PDFDocument.create();
      const img = await probe.embedPng(bytes);
      if (img.width <= 0 || img.height <= 0) {
        return { ok: false, error: "Uploaded PNG image has invalid dimensions." };
      }
    } else {
      const probe = await PDFDocument.create();
      const img = await probe.embedJpg(bytes);
      if (img.width <= 0 || img.height <= 0) {
        return { ok: false, error: "Uploaded JPG image has invalid dimensions." };
      }
    }
  } catch (err) {
    return {
      ok: false,
      error: `Corrupt or unreadable ${format.toUpperCase()} template: ${
        err instanceof Error ? err.message : "Invalid file structure"
      }`
    };
  }

  let cleanFileName = String(input.fileName || `template.${format}`)
    .replace(/[^a-zA-Z0-9._-]/g, "_")
    .slice(0, 120);
  if (!cleanFileName) cleanFileName = `template.${format}`;

  return {
    ok: true,
    format,
    cleanFileName,
    bytes,
    base64: bytesToBase64(bytes)
  };
}

/** Normalizes SQLite BLOB values returned from either Cloudflare D1 (number[] / ArrayBuffer) or Node sqlite (Uint8Array). */
export function toUint8ArrayFromD1Blob(raw: unknown): Uint8Array {
  if (raw instanceof Uint8Array) return raw;
  if (raw instanceof ArrayBuffer) return new Uint8Array(raw);
  if (ArrayBuffer.isView(raw)) {
    return new Uint8Array(raw.buffer, raw.byteOffset, raw.byteLength);
  }
  if (Array.isArray(raw)) {
    return Uint8Array.from(raw);
  }
  throw new Error("Unsupported BLOB column format returned by D1.");
}

/**
 * Splits a binary payload into safe <=750 KB BLOB chunks and returns prepared statements
 * for inclusion inside a single atomic db.batch() transaction.
 */
export async function buildWriteChunkedD1BinaryStatements(
  db: D1Database,
  assetKey: string,
  bytes: Uint8Array,
  contentType: string
): Promise<D1PreparedStatement[]> {
  if (bytes.byteLength < 6 || bytes.byteLength > 4194304) {
    throw new Error("Binary object size out of bounds (must be 6 B to 4 MB).");
  }
  const chunkCount = Math.ceil(bytes.byteLength / MAX_D1_CHUNK_BYTES);
  if (chunkCount < 1 || chunkCount > 16) {
    throw new Error(`Chunk count (${chunkCount}) exceeds allowed range (1..16).`);
  }

  const fullSha256 = await sha256BytesHex(bytes);
  const stmts: D1PreparedStatement[] = [
    db
      .prepare(
        `INSERT INTO d1_binary_objects (asset_key, content_type, sha256_hex, total_bytes, chunk_count)
         VALUES (?1, ?2, ?3, ?4, ?5)`
      )
      .bind(assetKey, contentType, fullSha256, bytes.byteLength, chunkCount)
  ];

  for (let idx = 0; idx < chunkCount; idx++) {
    const start = idx * MAX_D1_CHUNK_BYTES;
    const end = Math.min(bytes.byteLength, start + MAX_D1_CHUNK_BYTES);
    const slice = bytes.slice(start, end);
    const chunkHash = await sha256BytesHex(slice);
    stmts.push(
      db
        .prepare(
          `INSERT INTO d1_binary_chunks (asset_key, chunk_index, chunk_data, chunk_sha256)
           VALUES (?1, ?2, ?3, ?4)`
        )
        .bind(assetKey, idx, slice, chunkHash)
    );
  }

  return stmts;
}

/** Reads and reassembles chunked BLOB bytes from D1 and validates per-chunk and whole-object SHA-256 integrity. */
export async function readChunkedD1Binary(
  db: D1Database,
  assetKey: string
): Promise<Uint8Array | null> {
  const meta = await db
    .prepare("SELECT asset_key, sha256_hex, total_bytes, chunk_count FROM d1_binary_objects WHERE asset_key = ?1 LIMIT 1")
    .bind(assetKey)
    .first<{ asset_key: string; sha256_hex: string; total_bytes: number; chunk_count: number }>();

  if (!meta) return null;

  const chunksRes = await db
    .prepare(
      `SELECT chunk_index, chunk_data, chunk_sha256
       FROM d1_binary_chunks
       WHERE asset_key = ?1
       ORDER BY chunk_index ASC`
    )
    .bind(assetKey)
    .all<{ chunk_index: number; chunk_data: unknown; chunk_sha256: string }>();

  if (chunksRes.results.length !== Number(meta.chunk_count)) {
    throw new Error(
      `D1 binary integrity error for "${assetKey}": expected ${meta.chunk_count} chunk(s), got ${chunksRes.results.length}.`
    );
  }

  const combined = new Uint8Array(Number(meta.total_bytes));
  let offset = 0;

  for (let i = 0; i < chunksRes.results.length; i++) {
    const row = chunksRes.results[i];
    if (Number(row.chunk_index) !== i) {
      throw new Error(`D1 binary integrity error: missing/out-of-order chunk ${i} for "${assetKey}".`);
    }
    const chunkBytes = toUint8ArrayFromD1Blob(row.chunk_data);
    const actualChunkHash = await sha256BytesHex(chunkBytes);
    if (actualChunkHash !== row.chunk_sha256) {
      throw new Error(`D1 chunk SHA-256 mismatch at chunk ${i} for "${assetKey}".`);
    }
    if (offset + chunkBytes.byteLength > combined.byteLength) {
      throw new Error(`D1 binary total byte overflow for "${assetKey}".`);
    }
    combined.set(chunkBytes, offset);
    offset += chunkBytes.byteLength;
  }

  if (offset !== Number(meta.total_bytes)) {
    throw new Error(
      `D1 binary length mismatch for "${assetKey}": expected ${meta.total_bytes} bytes, read ${offset}.`
    );
  }

  const actualFullHash = await sha256BytesHex(combined);
  if (actualFullHash !== meta.sha256_hex) {
    throw new Error(`D1 object SHA-256 integrity verification failed for "${assetKey}".`);
  }

  return combined;
}

export async function loadTemplateVersionAssetBytes(
  db: D1Database,
  templateId: string,
  version: number
): Promise<Uint8Array | null> {
  const verRow = await db
    .prepare(
      `SELECT asset_key
       FROM certificate_template_versions
       WHERE template_id = ?1 AND version = ?2
       LIMIT 1`
    )
    .bind(templateId, version)
    .first<{ asset_key: string }>();

  if (verRow?.asset_key) {
    return readChunkedD1Binary(db, verRow.asset_key);
  }

  // Backward-compatible fallback for pre-0005 rows in certificate_template_assets
  const legacyRow = await db
    .prepare("SELECT asset_base64 FROM certificate_template_assets WHERE template_id = ?1 LIMIT 1")
    .bind(templateId)
    .first<{ asset_base64: string }>();
  if (legacyRow?.asset_base64) {
    return base64ToBytes(legacyRow.asset_base64);
  }

  return null;
}

export async function loadUploadedCertificateBytes(
  db: D1Database,
  cert: CertificateRow
): Promise<Uint8Array | null> {
  if (cert.binary_asset_key) {
    return readChunkedD1Binary(db, cert.binary_asset_key);
  }

  const legacyRow = await db
    .prepare("SELECT pdf_base64 FROM certificate_files WHERE certificate_id = ?1 LIMIT 1")
    .bind(cert.id)
    .first<{ pdf_base64: string }>();
  if (legacyRow?.pdf_base64) {
    return base64ToBytes(legacyRow.pdf_base64);
  }

  return null;
}

export async function loadLegacyRenderedCertificatePdfBytes(
  db: D1Database,
  certificateId: string
): Promise<Uint8Array | null> {
  const row = await db
    .prepare("SELECT pdf_base64 FROM certificate_rendered_pdfs WHERE certificate_id = ?1 LIMIT 1")
    .bind(certificateId)
    .first<{ pdf_base64: string | null }>();
  if (row?.pdf_base64) {
    return base64ToBytes(row.pdf_base64);
  }
  return null;
}

export async function resolveActiveTemplateForType(
  db: D1Database,
  certType: CertificateType
): Promise<CertificateTemplateRow | null> {
  const res = await db
    .prepare("SELECT * FROM certificate_templates WHERE is_active = 1 ORDER BY updated_at DESC")
    .all<CertificateTemplateRow>();
  for (const row of res.results) {
    try {
      const types = normalizeAssignedTypes(JSON.parse(row.assigned_types_json));
      if (types.includes(certType)) {
        return row;
      }
    } catch {
      // ignore malformed JSON
    }
  }
  return null;
}

export async function getD1StorageTelemetry(db: D1Database): Promise<D1StorageTelemetry> {
  const [
    binStats,
    legacyTplStats,
    legacyCertStats,
    legacyRenderedStats,
    stuCount,
    certCount,
    tplCount,
    verCount,
    reclaimVerStats,
    orphanObjStats
  ] = await Promise.all([
    db
      .prepare(
        `SELECT COUNT(*) AS obj_cnt,
                COALESCE(SUM(total_bytes), 0) AS bytes_sum,
                COALESCE(SUM(chunk_count), 0) AS chunks_sum
         FROM d1_binary_objects`
      )
      .first<{ obj_cnt: number; bytes_sum: number; chunks_sum: number }>(),
    db
      .prepare("SELECT COALESCE(SUM(length(asset_base64)), 0) AS b FROM certificate_template_assets")
      .first<{ b: number }>(),
    db
      .prepare("SELECT COALESCE(SUM(length(pdf_base64)), 0) AS b FROM certificate_files")
      .first<{ b: number }>(),
    db
      .prepare("SELECT COALESCE(SUM(length(COALESCE(pdf_base64, ''))), 0) AS b FROM certificate_rendered_pdfs")
      .first<{ b: number }>(),
    db.prepare("SELECT COUNT(*) AS c FROM students").first<{ c: number }>(),
    db.prepare("SELECT COUNT(*) AS c FROM certificates").first<{ c: number }>(),
    db.prepare("SELECT COUNT(*) AS c FROM certificate_templates").first<{ c: number }>(),
    db.prepare("SELECT COUNT(*) AS c FROM certificate_template_versions").first<{ c: number }>(),
    db
      .prepare(
        `SELECT COUNT(*) AS cnt, COALESCE(SUM(v.size_bytes), 0) AS bytes_sum
         FROM certificate_template_versions v
         INNER JOIN certificate_templates t ON t.id = v.template_id
         WHERE v.version != t.version
           AND NOT EXISTS (
             SELECT 1 FROM certificates c
             WHERE c.template_id = v.template_id AND c.template_version = v.version
           )`
      )
      .first<{ cnt: number; bytes_sum: number }>(),
    db
      .prepare(
        `SELECT COUNT(*) AS cnt, COALESCE(SUM(total_bytes), 0) AS bytes_sum
         FROM d1_binary_objects o
         WHERE NOT EXISTS (SELECT 1 FROM certificate_template_versions v WHERE v.asset_key = o.asset_key)
           AND NOT EXISTS (SELECT 1 FROM certificates c WHERE c.binary_asset_key = o.asset_key)`
      )
      .first<{ cnt: number; bytes_sum: number }>()
  ]);

  const totalBinaryBytes = Number(binStats?.bytes_sum || 0);
  const legacyBase64Bytes =
    Number(legacyTplStats?.b || 0) +
    Number(legacyCertStats?.b || 0) +
    Number(legacyRenderedStats?.b || 0);
  const totalStudents = Number(stuCount?.c || 0);
  const totalCerts = Number(certCount?.c || 0);
  const totalTemplates = Number(tplCount?.c || 0);
  const metadataEstimatedBytes =
    totalStudents * 450 + totalCerts * 1400 + totalTemplates * 1200;
  const totalEstimatedBytes = totalBinaryBytes + legacyBase64Bytes + metadataEstimatedBytes;

  return {
    storage_mode: "d1_chunked_blob",
    free_tier_quota_bytes: D1_FREE_TIER_DB_BYTES,
    chunk_size_bytes: MAX_D1_CHUNK_BYTES,
    total_binary_bytes: totalBinaryBytes,
    total_binary_objects: Number(binStats?.obj_cnt || 0),
    total_binary_chunks: Number(binStats?.chunks_sum || 0),
    legacy_base64_bytes: legacyBase64Bytes,
    metadata_estimated_bytes: metadataEstimatedBytes,
    total_estimated_bytes: totalEstimatedBytes,
    quota_used_percent: Number(
      ((totalEstimatedBytes / D1_FREE_TIER_DB_BYTES) * 100).toFixed(4)
    ),
    total_students: totalStudents,
    total_certificates: totalCerts,
    total_templates: totalTemplates,
    total_template_versions: Number(verCount?.c || 0),
    reclaimable_versions: Number(reclaimVerStats?.cnt || 0),
    reclaimable_objects:
      Number(reclaimVerStats?.cnt || 0) + Number(orphanObjStats?.cnt || 0),
    reclaimable_bytes:
      Number(reclaimVerStats?.bytes_sum || 0) + Number(orphanObjStats?.bytes_sum || 0)
  };
}

/**
 * Safely purges only unreferenced historical template versions and orphan binary objects
 * that are NOT the current active template version and NOT referenced by any issued certificate.
 */
export async function cleanupUnreferencedD1Assets(
  db: D1Database
): Promise<{ reclaimed_versions: number; reclaimed_objects: number; reclaimed_bytes: number }> {
  const unusedVersions = await db
    .prepare(
      `SELECT v.template_id, v.version, v.asset_key, v.size_bytes
       FROM certificate_template_versions v
       INNER JOIN certificate_templates t ON t.id = v.template_id
       WHERE v.version != t.version
         AND NOT EXISTS (
           SELECT 1 FROM certificates c
           WHERE c.template_id = v.template_id AND c.template_version = v.version
         )`
    )
    .all<{ template_id: string; version: number; asset_key: string; size_bytes: number }>();

  const stmts: D1PreparedStatement[] = [];
  let reclaimedBytes = 0;

  for (const row of unusedVersions.results) {
    reclaimedBytes += Number(row.size_bytes || 0);
    stmts.push(
      db
        .prepare("DELETE FROM certificate_template_versions WHERE template_id = ?1 AND version = ?2")
        .bind(row.template_id, row.version),
      db.prepare("DELETE FROM d1_binary_objects WHERE asset_key = ?1").bind(row.asset_key)
    );
  }

  const orphanObjects = await db
    .prepare(
      `SELECT o.asset_key, o.total_bytes
       FROM d1_binary_objects o
       WHERE NOT EXISTS (SELECT 1 FROM certificate_template_versions v WHERE v.asset_key = o.asset_key)
         AND NOT EXISTS (SELECT 1 FROM certificates c WHERE c.binary_asset_key = o.asset_key)`
    )
    .all<{ asset_key: string; total_bytes: number }>();

  for (const o of orphanObjects.results) {
    reclaimedBytes += Number(o.total_bytes || 0);
    stmts.push(
      db.prepare("DELETE FROM d1_binary_objects WHERE asset_key = ?1").bind(o.asset_key)
    );
  }

  if (stmts.length > 0) {
    await db.batch(stmts);
  }

  return {
    reclaimed_versions: unusedVersions.results.length,
    reclaimed_objects: unusedVersions.results.length + orphanObjects.results.length,
    reclaimed_bytes: reclaimedBytes
  };
}
