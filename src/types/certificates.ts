export type CertificateType = "Participation" | "Completion" | "Achievement";
export type CertificateStatus = "Verified" | "Revoked";
export type CertificatePdfSource = "template" | "uploaded";
export type TemplateFileFormat = "pdf" | "png" | "jpg";
export type TemplateTextAlign = "left" | "center" | "right";

export interface TemplateTextFieldConfig {
  enabled: boolean;
  xPct: number; // 0..100 from left
  yPct: number; // 0..100 from top
  fontSize: number; // pt
  color: string; // #RRGGBB
  align: TemplateTextAlign;
  bold: boolean;
  prefix?: string;
}

export interface TemplateQrConfig {
  enabled: boolean;
  xPct: number; // center X (0..100)
  yPct: number; // center Y (0..100)
  sizePt: number; // 48..140 pt
  includeLabel: boolean;
}

export interface TemplateSignatureConfig {
  enabled: boolean;
  xPct: number; // center X (0..100)
  yPct: number; // center Y (0..100)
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

export interface CertificateTemplateRecord {
  id: string;
  name: string;
  file_format: TemplateFileFormat;
  file_name: string;
  size_bytes: number;
  assigned_types: CertificateType[];
  is_active: boolean;
  overlay_config: TemplateOverlayConfig;
  storage_backend: "d1";
  r2_key?: null;
  version: number;
  usage_count: number;
  created_by?: string;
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

export interface StudentCertificateProfile {
  id: string;
  student_id: string;
  full_name: string;
  email?: string | null;
  registration_year: number;
  program_name?: string | null;
  school_college?: string | null;
  certificate_count?: number;
  created_at: string;
}

export interface CertificateRecord {
  id: string;
  student_id: string;
  full_name?: string;
  certificate_title: string;
  program_name: string;
  certificate_type: CertificateType;
  issue_date: string;
  pdf_url: string;
  pdf_source?: CertificatePdfSource;
  template_id?: string | null;
  download_url?: string | null;
  status: CertificateStatus;
  revoked_reason?: string | null;
  revoked_at?: string | null;
  issued_by?: string;
  created_at: string;
}

export interface VerificationResult {
  valid: boolean;
  status: "Verified" | "Revoked" | "Invalid";
  message?: string;
  verified_count?: number;
  revoked_count?: number;
  student: {
    student_id: string;
    full_name: string;
    registration_year: number;
  } | null;
  certificates: CertificateRecord[];
}
