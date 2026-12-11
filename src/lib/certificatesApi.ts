"use client";

import {
  CertificateRecord,
  CertificateTemplateRecord,
  CertificateType,
  D1StorageTelemetry,
  StudentCertificateProfile,
  TemplateOverlayConfig,
  VerificationResult
} from "@/types/certificates";

function getApiBase(): string {
  return (process.env.NEXT_PUBLIC_CERT_API_BASE || "").replace(/\/+$/, "");
}

function apiUrl(path: string): string {
  return `${getApiBase()}${path}`;
}

async function parseJsonSafe<T>(res: Response): Promise<T & { error?: string }> {
  const text = await res.text();
  try {
    return JSON.parse(text) as T & { error?: string };
  } catch {
    throw new Error(
      res.ok
        ? "Unexpected non-JSON response from server."
        : `Server returned HTTP ${res.status}. Ensure Cloudflare Pages Functions + D1 backend is running.`
    );
  }
}

export async function loginAdminServer(passcode: string): Promise<void> {
  const res = await fetch(apiUrl("/api/admin/auth"), {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ passcode })
  });
  const data = await parseJsonSafe<{ ok?: boolean; authenticated?: boolean }>(res);
  if (!res.ok || !data.authenticated) {
    throw new Error(data.error || "Admin authentication failed.");
  }
}

export async function logoutAdminServer(): Promise<void> {
  try {
    await fetch(apiUrl("/api/admin/auth"), {
      method: "DELETE",
      credentials: "include"
    });
  } catch {
    // ignore network errors during logout
  }
}

export async function checkAdminServerSession(): Promise<boolean> {
  try {
    const res = await fetch(apiUrl("/api/admin/auth"), {
      method: "GET",
      credentials: "include"
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function createStudentServerSession(input: {
  googleAccessToken: string;
  full_name?: string;
  program_name?: string;
  school_college?: string;
  autoCreateIfMissing?: boolean;
}): Promise<StudentCertificateProfile> {
  const res = await fetch(apiUrl("/api/students/session"), {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input)
  });
  const data = await parseJsonSafe<{ student?: StudentCertificateProfile }>(res);
  if (!res.ok || !data.student) {
    throw new Error(data.error || "Failed to authenticate student session.");
  }
  return data.student;
}

export async function logoutStudentServerSession(): Promise<void> {
  try {
    await fetch(apiUrl("/api/students/session"), {
      method: "DELETE",
      credentials: "include"
    });
  } catch {
    // ignore network errors during logout
  }
}

export async function registerStudentIdOnServer(input: {
  full_name: string;
  email?: string;
  program_name?: string;
  school_college?: string;
  registration_year?: number;
  googleAccessToken?: string;
}): Promise<{ student: StudentCertificateProfile; created: boolean }> {
  const res = await fetch(apiUrl("/api/students"), {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input)
  });
  const data = await parseJsonSafe<{
    student?: StudentCertificateProfile;
    created?: boolean;
  }>(res);
  if (!res.ok || !data.student) {
    throw new Error(data.error || "Failed to register student ID on server.");
  }
  return { student: data.student, created: Boolean(data.created) };
}

export async function searchStudentsAdmin(q = ""): Promise<StudentCertificateProfile[]> {
  const qs = q.trim() ? `?q=${encodeURIComponent(q.trim())}` : "";
  const res = await fetch(apiUrl(`/api/students${qs}`), {
    method: "GET",
    credentials: "include"
  });
  const data = await parseJsonSafe<{ students?: StudentCertificateProfile[] }>(res);
  if (!res.ok) {
    throw new Error(data.error || "Failed to search students.");
  }
  return data.students || [];
}

export async function lookupStudentCertificates(input?: {
  googleAccessToken?: string;
  full_name?: string;
  program_name?: string;
  school_college?: string;
  autoCreateIfMissing?: boolean;
}): Promise<{
  student: StudentCertificateProfile | null;
  certificates: CertificateRecord[];
}> {
  const res = await fetch(apiUrl("/api/students/lookup"), {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input || {})
  });
  const data = await parseJsonSafe<{
    student?: StudentCertificateProfile | null;
    certificates?: CertificateRecord[];
  }>(res);
  if (!res.ok) {
    throw new Error(data.error || "Failed to look up your certificates.");
  }
  return {
    student: data.student ?? null,
    certificates: data.certificates || []
  };
}

export async function listCertificatesAdmin(params?: {
  student_id?: string;
  q?: string;
}): Promise<CertificateRecord[]> {
  const search = new URLSearchParams();
  if (params?.student_id) search.set("student_id", params.student_id);
  if (params?.q) search.set("q", params.q);
  const qs = search.toString() ? `?${search.toString()}` : "";

  const res = await fetch(apiUrl(`/api/certificates${qs}`), {
    method: "GET",
    credentials: "include"
  });
  const data = await parseJsonSafe<{ certificates?: CertificateRecord[] }>(res);
  if (!res.ok) {
    throw new Error(data.error || "Failed to load certificates.");
  }
  return data.certificates || [];
}

export async function issueCertificateAdmin(input: {
  student_id: string;
  certificate_title: string;
  program_name: string;
  certificate_type: CertificateType;
  issue_date: string;
  custom_pdf_base64?: string;
  custom_pdf_filename?: string;
  template_id?: string;
  use_builtin_template?: boolean;
}): Promise<CertificateRecord> {
  const res = await fetch(apiUrl("/api/certificates/issue"), {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input)
  });
  const data = await parseJsonSafe<{ certificate?: CertificateRecord }>(res);
  if (!res.ok || !data.certificate) {
    throw new Error(data.error || "Failed to issue certificate.");
  }
  return data.certificate;
}

export async function revokeCertificateAdmin(
  certificateId: string,
  reason?: string
): Promise<CertificateRecord> {
  const res = await fetch(apiUrl("/api/certificates/revoke"), {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ certificate_id: certificateId, reason })
  });
  const data = await parseJsonSafe<{ certificate?: CertificateRecord }>(res);
  if (!res.ok || !data.certificate) {
    throw new Error(data.error || "Failed to revoke certificate.");
  }
  return data.certificate;
}

export async function verifyStudentIdPublic(studentId: string): Promise<VerificationResult> {
  const cleanId = studentId.trim().toUpperCase();
  const res = await fetch(
    apiUrl(`/api/certificates/verify?student_id=${encodeURIComponent(cleanId)}`),
    { method: "GET" }
  );
  const data = await parseJsonSafe<VerificationResult>(res);
  if (res.status === 400 || res.status === 404) {
    return {
      valid: false,
      status: "Invalid",
      message: data.message || data.error || "Invalid Student ID.",
      student: null,
      certificates: []
    };
  }
  if (!res.ok) {
    throw new Error(data.error || "Unable to verify Student ID right now.");
  }
  return data;
}

export async function fetchAuthorizedPdfBlobUrl(downloadUrl: string): Promise<string> {
  const target = downloadUrl.startsWith("http") ? downloadUrl : apiUrl(downloadUrl);
  const res = await fetch(target, {
    method: "GET",
    credentials: "include"
  });
  if (!res.ok) {
    let msg = `Unable to load PDF (HTTP ${res.status})`;
    try {
      const errJson = (await res.json()) as { error?: string };
      if (errJson.error) msg = errJson.error;
    } catch {
      // ignore non-json
    }
    throw new Error(msg);
  }
  const blob = await res.blob();
  return URL.createObjectURL(blob);
}

export async function listTemplatesAdmin(params?: {
  certificate_type?: CertificateType;
  active_only?: boolean;
}): Promise<CertificateTemplateRecord[]> {
  const search = new URLSearchParams();
  if (params?.certificate_type) search.set("certificate_type", params.certificate_type);
  if (params?.active_only) search.set("active_only", "1");
  const qs = search.toString() ? `?${search.toString()}` : "";

  const res = await fetch(apiUrl(`/api/admin/templates${qs}`), {
    method: "GET",
    credentials: "include"
  });
  const data = await parseJsonSafe<{ templates?: CertificateTemplateRecord[] }>(res);
  if (!res.ok) {
    throw new Error(data.error || "Failed to load certificate templates.");
  }
  return data.templates || [];
}

export async function createTemplateAdmin(input: {
  name: string;
  file_base64: string;
  file_name: string;
  assigned_types: CertificateType[];
  is_active: boolean;
  overlay_config?: TemplateOverlayConfig;
}): Promise<CertificateTemplateRecord> {
  const res = await fetch(apiUrl("/api/admin/templates"), {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input)
  });
  const data = await parseJsonSafe<{ template?: CertificateTemplateRecord }>(res);
  if (!res.ok || !data.template) {
    throw new Error(data.error || "Failed to upload certificate template.");
  }
  return data.template;
}

export async function updateTemplateAdmin(input: {
  id: string;
  name?: string;
  assigned_types?: CertificateType[];
  is_active?: boolean;
  overlay_config?: TemplateOverlayConfig;
  file_base64?: string;
  file_name?: string;
}): Promise<CertificateTemplateRecord> {
  const res = await fetch(apiUrl("/api/admin/templates"), {
    method: "PUT",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input)
  });
  const data = await parseJsonSafe<{ template?: CertificateTemplateRecord }>(res);
  if (!res.ok || !data.template) {
    throw new Error(data.error || "Failed to update certificate template.");
  }
  return data.template;
}

export async function deleteTemplateAdmin(templateId: string): Promise<void> {
  const res = await fetch(
    apiUrl(`/api/admin/templates?id=${encodeURIComponent(templateId)}`),
    {
      method: "DELETE",
      credentials: "include"
    }
  );
  const data = await parseJsonSafe<{ ok?: boolean }>(res);
  if (!res.ok) {
    throw new Error(data.error || "Failed to delete certificate template.");
  }
}

export async function fetchTemplateLivePreviewPdfBlobUrl(input: {
  template_id?: string;
  file_base64?: string;
  file_name?: string;
  overlay_config?: TemplateOverlayConfig;
  student_id: string;
  student_name: string;
  certificate_title: string;
  program_name: string;
  certificate_type: CertificateType;
  issue_date: string;
}): Promise<string> {
  const res = await fetch(apiUrl("/api/admin/templates/preview"), {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input)
  });
  if (!res.ok) {
    let msg = `Unable to generate template preview (HTTP ${res.status})`;
    try {
      const errJson = (await res.json()) as { error?: string };
      if (errJson.error) msg = errJson.error;
    } catch {
      // ignore non-json
    }
    throw new Error(msg);
  }
  const blob = await res.blob();
  return URL.createObjectURL(blob);
}

export async function getD1StorageTelemetryAdmin(): Promise<D1StorageTelemetry> {
  const res = await fetch(apiUrl("/api/admin/storage"), {
    method: "GET",
    credentials: "include"
  });
  const data = await parseJsonSafe<{ telemetry?: D1StorageTelemetry }>(res);
  if (!res.ok || !data.telemetry) {
    throw new Error(data.error || "Failed to load D1 storage telemetry.");
  }
  return data.telemetry;
}

export async function cleanupD1StorageAdmin(): Promise<{
  cleaned: { reclaimed_versions: number; reclaimed_objects: number; reclaimed_bytes: number };
  telemetry: D1StorageTelemetry;
}> {
  const res = await fetch(apiUrl("/api/admin/storage"), {
    method: "POST",
    credentials: "include"
  });
  const data = await parseJsonSafe<{
    cleaned?: { reclaimed_versions: number; reclaimed_objects: number; reclaimed_bytes: number };
    telemetry?: D1StorageTelemetry;
  }>(res);
  if (!res.ok || !data.cleaned || !data.telemetry) {
    throw new Error(data.error || "Failed to clean up D1 storage.");
  }
  return { cleaned: data.cleaned, telemetry: data.telemetry };
}

export async function downloadCertificatePdfFile(opts: {
  downloadUrl: string;
  fileName: string;
}): Promise<void> {
  const objectUrl = await fetchAuthorizedPdfBlobUrl(opts.downloadUrl);
  const link = document.createElement("a");
  link.href = objectUrl;
  link.download = opts.fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1500);
}
