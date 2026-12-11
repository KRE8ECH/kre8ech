"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  Award,
  Search,
  UserPlus,
  CheckCircle2,
  XCircle,
  Download,
  Eye,
  EyeOff,
  ExternalLink,
  RefreshCw,
  Loader2,
  ShieldAlert,
  Calendar,
  Upload,
  FileText,
  Layers
} from "lucide-react";
import {
  getHackreadyRegistrations,
  getStudentRegistrations
} from "@/lib/storage";
import {
  downloadCertificatePdfFile,
  fetchAuthorizedPdfBlobUrl,
  fetchTemplateLivePreviewPdfBlobUrl,
  issueCertificateAdmin,
  listCertificatesAdmin,
  listTemplatesAdmin,
  registerStudentIdOnServer,
  revokeCertificateAdmin,
  searchStudentsAdmin
} from "@/lib/certificatesApi";
import {
  CertificateRecord,
  CertificateTemplateRecord,
  CertificateType,
  StudentCertificateProfile
} from "@/types/certificates";
import { CertificateTemplatePreview } from "@/components/certificates/CertificateTemplatePreview";
import { AdminCertificateTemplatesPanel } from "@/components/admin/AdminCertificateTemplatesPanel";

interface AdminCertificatesTabProps {
  onToast: (message: string) => void;
}

export function AdminCertificatesTab({ onToast }: AdminCertificatesTabProps) {
  const [certSubTab, setCertSubTab] = useState<"issue" | "templates">("issue");
  const [searchQuery, setSearchQuery] = useState("");
  const [students, setStudents] = useState<StudentCertificateProfile[]>([]);
  const [selectedStudent, setSelectedStudent] = useState<StudentCertificateProfile | null>(null);
  const [studentCerts, setStudentCerts] = useState<CertificateRecord[]>([]);
  const [allCerts, setAllCerts] = useState<CertificateRecord[]>([]);
  const [templates, setTemplates] = useState<CertificateTemplateRecord[]>([]);

  const [loadingStudents, setLoadingStudents] = useState(false);
  const [loadingCerts, setLoadingCerts] = useState(false);
  const [loadingTemplates, setLoadingTemplates] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Quick register student into D1
  const [showAddStudent, setShowAddStudent] = useState(false);
  const [newStudentName, setNewStudentName] = useState("");
  const [newStudentEmail, setNewStudentEmail] = useState("");
  const [newStudentProgram, setNewStudentProgram] = useState(
    "Four-Week Builder Program Cohort 1"
  );
  const [newStudentSchool, setNewStudentSchool] = useState("");
  const [creatingStudent, setCreatingStudent] = useState(false);

  // Issue Certificate form
  const [certType, setCertType] = useState<CertificateType>("Participation");
  const [certTitle, setCertTitle] = useState("Participation Certificate");
  const [programName, setProgramName] = useState("AI Workshop");
  const [issueDate, setIssueDate] = useState(() => new Date().toISOString().split("T")[0]);
  const [pdfMode, setPdfMode] = useState<"assigned_template" | "builtin_template" | "uploaded">(
    "builtin_template"
  );
  const [assignedPreviewBlobUrl, setAssignedPreviewBlobUrl] = useState<string | null>(null);
  const [assignedPreviewLoading, setAssignedPreviewLoading] = useState<boolean>(false);
  const [uploadedPdfBase64, setUploadedPdfBase64] = useState<string>("");
  const [uploadedPdfName, setUploadedPdfName] = useState<string>("");
  const [uploadedFileBlobUrl, setUploadedFileBlobUrl] = useState<string | null>(null);
  const [issuedPreviewCert, setIssuedPreviewCert] = useState<CertificateRecord | null>(null);
  const [issuedPreviewBlobUrl, setIssuedPreviewBlobUrl] = useState<string | null>(null);
  const [issuedPreviewLoading, setIssuedPreviewLoading] = useState<boolean>(false);
  const [syncingRegistrations, setSyncingRegistrations] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [issuing, setIssuing] = useState(false);
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const [revokingId, setRevokingId] = useState<string | null>(null);

  const activeAssignedTemplate =
    templates.find((t) => t.is_active && t.assigned_types.includes(certType)) || null;

  const fetchStudents = useCallback(async (q = "") => {
    setLoadingStudents(true);
    setErrorMsg(null);
    try {
      const list = await searchStudentsAdmin(q);
      setStudents(list);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Failed to load students.");
    } finally {
      setLoadingStudents(false);
    }
  }, []);

  const fetchAllCertificates = useCallback(async () => {
    setLoadingCerts(true);
    try {
      const list = await listCertificatesAdmin();
      setAllCerts(list);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Failed to load certificates.");
    } finally {
      setLoadingCerts(false);
    }
  }, []);

  const fetchStudentCertificates = useCallback(async (studentId: string) => {
    try {
      const list = await listCertificatesAdmin({ student_id: studentId });
      setStudentCerts(list);
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : "Failed to load student certificates."
      );
    }
  }, []);

  const fetchTemplates = useCallback(async () => {
    setLoadingTemplates(true);
    try {
      const list = await listTemplatesAdmin();
      setTemplates(list);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Failed to load certificate templates.");
    } finally {
      setLoadingTemplates(false);
    }
  }, []);

  useEffect(() => {
    fetchStudents("");
    fetchAllCertificates();
    fetchTemplates();
  }, [fetchStudents, fetchAllCertificates, fetchTemplates]);

  useEffect(() => {
    if (pdfMode === "uploaded") return;
    if (activeAssignedTemplate) {
      setPdfMode("assigned_template");
    } else {
      setPdfMode("builtin_template");
    }
  }, [certType, activeAssignedTemplate, pdfMode]);

  useEffect(() => {
    return () => {
      if (assignedPreviewBlobUrl) URL.revokeObjectURL(assignedPreviewBlobUrl);
    };
  }, [assignedPreviewBlobUrl]);

  const handleSelectStudent = (student: StudentCertificateProfile) => {
    setSelectedStudent(student);
    setShowPreview(false);
    fetchStudentCertificates(student.student_id);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchStudents(searchQuery);
  };

  const handleCreateStudent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStudentName.trim()) {
      setErrorMsg("Student full name is required.");
      return;
    }
    setCreatingStudent(true);
    setErrorMsg(null);
    try {
      const res = await registerStudentIdOnServer({
        full_name: newStudentName.trim(),
        email: newStudentEmail.trim() || undefined,
        program_name: newStudentProgram.trim(),
        school_college: newStudentSchool.trim() || undefined
      });
      onToast(
        res.created
          ? `Student registered with permanent ID: ${res.student.student_id}`
          : `Existing Student ID found: ${res.student.student_id}`
      );
      setNewStudentName("");
      setNewStudentEmail("");
      setNewStudentSchool("");
      setShowAddStudent(false);
      await fetchStudents(searchQuery);
      handleSelectStudent(res.student);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Failed to register student.");
    } finally {
      setCreatingStudent(false);
    }
  };

  const handleTypeChange = (nextType: CertificateType) => {
    setCertType(nextType);
    if (assignedPreviewBlobUrl) {
      URL.revokeObjectURL(assignedPreviewBlobUrl);
      setAssignedPreviewBlobUrl(null);
    }
    setShowPreview(false);
    if (
      certTitle === "Participation Certificate" ||
      certTitle === "Completion Certificate" ||
      certTitle === "Achievement Certificate"
    ) {
      setCertTitle(`${nextType} Certificate`);
    }
  };

  const refreshAssignedTemplatePreview = async () => {
    if (!selectedStudent || !activeAssignedTemplate) return;
    setAssignedPreviewLoading(true);
    setErrorMsg(null);
    try {
      const blobUrl = await fetchTemplateLivePreviewPdfBlobUrl({
        template_id: activeAssignedTemplate.id,
        student_id: selectedStudent.student_id,
        student_name: selectedStudent.full_name,
        certificate_title: certTitle.trim() || `${certType} Certificate`,
        program_name: programName.trim() || "KRE8ECH Program",
        certificate_type: certType,
        issue_date: issueDate
      });
      if (assignedPreviewBlobUrl) URL.revokeObjectURL(assignedPreviewBlobUrl);
      setAssignedPreviewBlobUrl(blobUrl);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Failed to generate live PDF preview.");
    } finally {
      setAssignedPreviewLoading(false);
    }
  };

  const handleToggleIssuancePreview = async () => {
    const nextOpen = !showPreview;
    setShowPreview(nextOpen);
    if (nextOpen && pdfMode === "assigned_template" && activeAssignedTemplate) {
      await refreshAssignedTemplatePreview();
    }
  };

  const handleIssueCertificate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedStudent) {
      setErrorMsg("Please select a student first.");
      return;
    }
    if (pdfMode === "uploaded" && !uploadedPdfBase64) {
      setErrorMsg("Please choose an existing PDF file to upload, or switch template mode.");
      return;
    }
    if (pdfMode === "assigned_template" && !activeAssignedTemplate) {
      setErrorMsg(`No active designer template is assigned for ${certType} certificates.`);
      return;
    }
    setIssuing(true);
    setErrorMsg(null);
    try {
      await issueCertificateAdmin({
        student_id: selectedStudent.student_id,
        certificate_title: certTitle.trim(),
        program_name: programName.trim(),
        certificate_type: certType,
        issue_date: issueDate,
        ...(pdfMode === "uploaded"
          ? {
              custom_pdf_base64: uploadedPdfBase64,
              custom_pdf_filename: uploadedPdfName || "certificate.pdf"
            }
          : pdfMode === "assigned_template" && activeAssignedTemplate
          ? { template_id: activeAssignedTemplate.id }
          : { use_builtin_template: true })
      });
      onToast(
        `Certificate issued to ${selectedStudent.full_name} (${selectedStudent.student_id})!`
      );
      await Promise.all([
        fetchStudentCertificates(selectedStudent.student_id),
        fetchAllCertificates(),
        fetchStudents(searchQuery),
        fetchTemplates()
      ]);
      setShowPreview(false);
      if (assignedPreviewBlobUrl) {
        URL.revokeObjectURL(assignedPreviewBlobUrl);
        setAssignedPreviewBlobUrl(null);
      }
      setUploadedPdfBase64("");
      setUploadedPdfName("");
      if (uploadedFileBlobUrl) {
        URL.revokeObjectURL(uploadedFileBlobUrl);
        setUploadedFileBlobUrl(null);
      }
      setPdfMode(activeAssignedTemplate ? "assigned_template" : "builtin_template");
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Failed to issue certificate.");
    } finally {
      setIssuing(false);
    }
  };

  const handlePdfFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (uploadedFileBlobUrl) {
      URL.revokeObjectURL(uploadedFileBlobUrl);
      setUploadedFileBlobUrl(null);
    }
    if (!file) {
      setUploadedPdfBase64("");
      setUploadedPdfName("");
      return;
    }
    if (file.type !== "application/pdf" && !file.name.toLowerCase().endsWith(".pdf")) {
      setErrorMsg("Only PDF files (.pdf) can be uploaded.");
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      setErrorMsg("Uploaded PDF must be 2 MB or smaller.");
      return;
    }
    const localBlobUrl = URL.createObjectURL(file);
    setUploadedFileBlobUrl(localBlobUrl);
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === "string" ? reader.result : "";
      setUploadedPdfBase64(result);
      setUploadedPdfName(file.name);
      setErrorMsg(null);
    };
    reader.onerror = () => {
      setErrorMsg("Failed to read selected PDF file.");
    };
    reader.readAsDataURL(file);
  };

  const handleSyncExistingWebsiteStudents = async () => {
    setSyncingRegistrations(true);
    setErrorMsg(null);
    try {
      const schoolRegs = getStudentRegistrations();
      const hackRegs = getHackreadyRegistrations();
      const merged = [
        ...schoolRegs.map((r) => ({
          full_name: r.fullName,
          email: r.email,
          program_name: r.registeredProgram || "Four-Week Builder Program",
          school_college: r.schoolCollege
        })),
        ...hackRegs.map((r) => ({
          full_name: r.fullName,
          email: r.email,
          program_name: "Hackready Workshop",
          school_college: r.collegeName || "College Campus"
        }))
      ];

      let createdCount = 0;
      let existingCount = 0;
      for (const stu of merged) {
        if (!stu.full_name.trim() || !stu.email.trim()) continue;
        const res = await registerStudentIdOnServer({
          ...stu
        });
        if (res.created) createdCount += 1;
        else existingCount += 1;
      }

      onToast(
        `Synced website students to D1: ${createdCount} newly assigned IDs, ${existingCount} already had IDs.`
      );
      await fetchStudents(searchQuery);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Failed to sync registrations.");
    } finally {
      setSyncingRegistrations(false);
    }
  };

  const handleDownload = async (cert: CertificateRecord) => {
    const targetUrl =
      cert.download_url ||
      `/api/certificates/pdf?id=${encodeURIComponent(cert.id)}&student_id=${encodeURIComponent(
        cert.student_id
      )}`;
    setDownloadingId(cert.id);
    setErrorMsg(null);
    try {
      await downloadCertificatePdfFile({
        downloadUrl: targetUrl,
        fileName: `KRE8ECH_${cert.student_id}_${cert.certificate_type}.pdf`
      });
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Failed to download PDF.");
    } finally {
      setDownloadingId(null);
    }
  };

  const handleToggleIssuedPreview = async (cert: CertificateRecord) => {
    if (issuedPreviewCert?.id === cert.id) {
      setIssuedPreviewCert(null);
      if (issuedPreviewBlobUrl) {
        URL.revokeObjectURL(issuedPreviewBlobUrl);
        setIssuedPreviewBlobUrl(null);
      }
      return;
    }
    if (issuedPreviewBlobUrl) {
      URL.revokeObjectURL(issuedPreviewBlobUrl);
      setIssuedPreviewBlobUrl(null);
    }
    setIssuedPreviewCert(cert);

    if (cert.pdf_source === "uploaded" || Boolean(cert.template_id)) {
      setIssuedPreviewLoading(true);
      setErrorMsg(null);
      try {
        const targetUrl =
          cert.download_url ||
          `/api/certificates/pdf?id=${encodeURIComponent(cert.id)}&student_id=${encodeURIComponent(
            cert.student_id
          )}`;
        const inlineUrl = targetUrl.includes("?")
          ? `${targetUrl}&disposition=inline`
          : `${targetUrl}?disposition=inline`;
        const blobUrl = await fetchAuthorizedPdfBlobUrl(inlineUrl);
        setIssuedPreviewBlobUrl(blobUrl);
      } catch (err) {
        setErrorMsg(err instanceof Error ? err.message : "Unable to load uploaded PDF preview.");
      } finally {
        setIssuedPreviewLoading(false);
      }
    }
  };

  const handleRevoke = async (cert: CertificateRecord) => {
    const reason = prompt(
      `Revoke "${cert.certificate_title}" for ${cert.student_id}? Enter optional reason:`,
      "Revoked by administrator"
    );
    if (reason === null) return;

    setRevokingId(cert.id);
    setErrorMsg(null);
    try {
      await revokeCertificateAdmin(cert.id, reason);
      onToast(`Certificate ${cert.id} revoked cleanly. Other certificates remain unchanged.`);
      await Promise.all([
        selectedStudent ? fetchStudentCertificates(selectedStudent.student_id) : Promise.resolve(),
        fetchAllCertificates()
      ]);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Failed to revoke certificate.");
    } finally {
      setRevokingId(null);
    }
  };

  return (
    <div className="space-y-6">
      {errorMsg && (
        <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-bold flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
          <button
            type="button"
            onClick={() => setErrorMsg(null)}
            className="text-rose-700 underline text-[11px]"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Sub-Navigation between Issue/Registry and Certificate Templates */}
      <div className="flex items-center gap-2 flex-wrap">
        <button
          type="button"
          onClick={() => setCertSubTab("issue")}
          className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-black border transition-all ${
            certSubTab === "issue"
              ? "bg-[#202124] text-[#F6C900] border-[#202124]"
              : "bg-white text-[#202124] border-gray-200 hover:bg-gray-50"
          }`}
        >
          <Award className="w-3.5 h-3.5" />
          <span>Issue &amp; Registry</span>
        </button>
        <button
          type="button"
          onClick={() => setCertSubTab("templates")}
          className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-black border transition-all ${
            certSubTab === "templates"
              ? "bg-[#202124] text-[#F6C900] border-[#202124]"
              : "bg-white text-[#202124] border-gray-200 hover:bg-gray-50"
          }`}
        >
          <Layers className="w-3.5 h-3.5" />
          <span>Certificate Templates ({templates.length})</span>
        </button>
      </div>

      {certSubTab === "templates" ? (
        <AdminCertificateTemplatesPanel
          templates={templates}
          loading={loadingTemplates}
          onRefreshTemplates={fetchTemplates}
          onToast={onToast}
          onError={setErrorMsg}
        />
      ) : (
        <>
      {/* Top Row: Search Students & Register Student */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Student Directory & Search (5 cols) */}
        <div className="lg:col-span-5 bg-white rounded-3xl border border-gray-200/80 p-5 sm:p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <div>
              <h2 className="text-base font-black text-[#202124]">
                1. Select Registered Student
              </h2>
              <p className="text-[11px] text-gray-500">
                Search by name, email, or permanent Student ID
              </p>
            </div>
            <div className="flex items-center gap-1.5 flex-wrap">
              <button
                type="button"
                onClick={handleSyncExistingWebsiteStudents}
                disabled={syncingRegistrations}
                className="inline-flex items-center gap-1 px-3 py-2 rounded-full bg-gray-100 hover:bg-gray-200 disabled:opacity-60 text-[#202124] text-[11px] font-bold"
                title="Assign permanent IDs in D1 to existing registered students"
              >
                <RefreshCw className={`w-3 h-3 ${syncingRegistrations ? "animate-spin" : ""}`} />
                <span>Sync Existing</span>
              </button>
              <button
                type="button"
                onClick={() => setShowAddStudent((v) => !v)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#F6C900] hover:bg-[#E5BA00] text-[#202124] text-xs font-extrabold"
              >
                <UserPlus className="w-3.5 h-3.5" />
                <span>{showAddStudent ? "Close" : "Add Student"}</span>
              </button>
            </div>
          </div>

          {showAddStudent && (
            <form
              onSubmit={handleCreateStudent}
              className="p-4 rounded-2xl bg-[#FAF9F5] border border-gray-200 space-y-3"
            >
              <h3 className="text-xs font-black uppercase text-[#202124]">
                Register Student &amp; Generate ID
              </h3>
              <input
                type="text"
                required
                value={newStudentName}
                onChange={(e) => setNewStudentName(e.target.value)}
                placeholder="Full Name (e.g. Rahul Sharma)"
                className="w-full px-3.5 py-2 rounded-xl border border-gray-200 bg-white text-xs focus:outline-none focus:border-[#202124]"
              />
              <input
                type="email"
                value={newStudentEmail}
                onChange={(e) => setNewStudentEmail(e.target.value)}
                placeholder="Email (optional, prevents duplicate IDs)"
                className="w-full px-3.5 py-2 rounded-xl border border-gray-200 bg-white text-xs focus:outline-none focus:border-[#202124]"
              />
              <input
                type="text"
                value={newStudentProgram}
                onChange={(e) => setNewStudentProgram(e.target.value)}
                placeholder="Program Name"
                className="w-full px-3.5 py-2 rounded-xl border border-gray-200 bg-white text-xs focus:outline-none focus:border-[#202124]"
              />
              <input
                type="text"
                value={newStudentSchool}
                onChange={(e) => setNewStudentSchool(e.target.value)}
                placeholder="School / College (optional)"
                className="w-full px-3.5 py-2 rounded-xl border border-gray-200 bg-white text-xs focus:outline-none focus:border-[#202124]"
              />
              <button
                type="submit"
                disabled={creatingStudent}
                className="w-full py-2.5 rounded-xl bg-[#202124] hover:bg-black text-white text-xs font-bold disabled:opacity-60"
              >
                {creatingStudent ? "Generating ID..." : "Save Student & Assign Permanent ID"}
              </button>
            </form>
          )}

          <form onSubmit={handleSearchSubmit} className="flex items-center gap-2">
            <div className="relative flex-1">
              <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search name or RAHU-K8-2026-..."
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-[#202124]"
              />
            </div>
            <button
              type="submit"
              className="px-3.5 py-2 rounded-xl bg-[#202124] text-white text-xs font-bold"
            >
              Search
            </button>
            <button
              type="button"
              onClick={() => fetchStudents(searchQuery)}
              className="p-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700"
              title="Refresh students"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loadingStudents ? "animate-spin" : ""}`} />
            </button>
          </form>

          <div className="space-y-2 max-h-[420px] overflow-y-auto pr-1">
            {loadingStudents && students.length === 0 ? (
              <div className="py-8 text-center text-xs text-gray-500">
                Loading students from D1...
              </div>
            ) : students.length === 0 ? (
              <div className="p-4 rounded-2xl border border-dashed border-gray-200 text-center text-xs text-gray-500">
                No students found in the certificate registry yet. Click{" "}
                <strong>Add Student</strong> or register via <code>/register</code>.
              </div>
            ) : (
              students.map((stu) => {
                const isSelected = selectedStudent?.student_id === stu.student_id;
                return (
                  <button
                    key={stu.id}
                    type="button"
                    onClick={() => handleSelectStudent(stu)}
                    className={`w-full text-left p-3.5 rounded-2xl border transition-all ${
                      isSelected
                        ? "bg-[#FFF9E8] border-[#F6C900] shadow-xs"
                        : "bg-gray-50/70 border-gray-100 hover:bg-gray-100/70"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-sm text-[#202124] truncate">
                        {stu.full_name}
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-[#121316] text-[#F6C900] font-mono text-[10px] font-bold shrink-0">
                        {stu.student_id}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-gray-500 mt-1">
                      <span className="truncate">{stu.email || "No email"}</span>
                      <span className="font-bold text-[#202124] shrink-0">
                        {stu.certificate_count ?? 0} certs
                      </span>
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* Right: Student Details + Issue Certificate Form (7 cols) */}
        <div className="lg:col-span-7 bg-white rounded-3xl border border-gray-200/80 p-5 sm:p-6 shadow-xs space-y-6">
          {!selectedStudent ? (
            <div className="py-16 text-center space-y-2">
              <Award className="w-10 h-10 text-gray-300 mx-auto" />
              <h3 className="text-base font-black text-[#202124]">
                Select a Student to Issue or Manage Certificates
              </h3>
              <p className="text-xs text-gray-500 max-w-md mx-auto">
                All certificates issued to a student remain linked under their single permanent
                Student ID without creating duplicate IDs.
              </p>
            </div>
          ) : (
            <>
              {/* Selected Student Header */}
              <div className="p-4 rounded-2xl bg-[#FAF9F5] border border-gray-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#121316] text-[#F6C900] font-mono text-xs font-black">
                      {selectedStudent.student_id}
                    </span>
                    <span className="text-[11px] font-bold text-gray-500">
                      Year: {selectedStudent.registration_year}
                    </span>
                  </div>
                  <h3 className="text-lg font-black text-[#202124] mt-1">
                    {selectedStudent.full_name}
                  </h3>
                  <p className="text-xs text-gray-500">
                    {selectedStudent.school_college || "KRE8ECH Builder"}{" "}
                    {selectedStudent.email ? `• ${selectedStudent.email}` : ""}
                  </p>
                </div>

                <Link
                  href={`/verify-certificate?student_id=${encodeURIComponent(
                    selectedStudent.student_id
                  )}`}
                  target="_blank"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white border border-gray-200 hover:bg-gray-50 text-xs font-bold text-[#202124] self-start sm:self-auto"
                >
                  <span>Public Verify Page</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </Link>
              </div>

              {/* Issue New Certificate Form */}
              <form onSubmit={handleIssueCertificate} className="space-y-4">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <h3 className="text-sm font-black text-[#202124] uppercase tracking-wide">
                    2. Issue New Certificate
                  </h3>
                  <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                    Uses existing ID: {selectedStudent.student_id}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-600 mb-1">
                      Certificate Type
                    </label>
                    <select
                      value={certType}
                      onChange={(e) => handleTypeChange(e.target.value as CertificateType)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-white text-xs font-bold text-[#202124] focus:outline-none focus:border-[#202124]"
                    >
                      <option value="Participation">Participation</option>
                      <option value="Completion">Completion</option>
                      <option value="Achievement">Achievement</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-600 mb-1">
                      Issue Date
                    </label>
                    <div className="relative">
                      <Calendar className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="date"
                        required
                        value={issueDate}
                        onChange={(e) => setIssueDate(e.target.value)}
                        className="w-full pl-9 pr-3 py-2 rounded-xl border border-gray-200 bg-white text-xs font-bold text-[#202124] focus:outline-none focus:border-[#202124]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-600 mb-1">
                      Program / Workshop Name
                    </label>
                    <input
                      type="text"
                      required
                      value={programName}
                      onChange={(e) => setProgramName(e.target.value)}
                      placeholder="e.g. AI Workshop, Buildathon, Innovation Challenge"
                      className="w-full px-3.5 py-2 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-[#202124]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-600 mb-1">
                      Certificate Title
                    </label>
                    <input
                      type="text"
                      required
                      value={certTitle}
                      onChange={(e) => setCertTitle(e.target.value)}
                      placeholder="e.g. Participation Certificate"
                      className="w-full px-3.5 py-2 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-[#202124]"
                    />
                  </div>
                </div>

                {/* PDF Source Option: Assigned Active Designer Template vs Built-in Vector vs Upload Existing PDF */}
                <div className="p-3.5 rounded-2xl bg-[#FAF9F5] border border-gray-200/80 space-y-2.5">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <span className="text-[11px] font-black uppercase text-gray-500 block">
                      Certificate Design Template
                    </span>
                    {activeAssignedTemplate ? (
                      <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                        Auto-loaded Active Template: {activeAssignedTemplate.name} (
                        {activeAssignedTemplate.file_format.toUpperCase()})
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setCertSubTab("templates")}
                        className="text-[11px] font-bold text-amber-800 hover:underline"
                      >
                        No active designer template for {certType} — Manage Templates
                      </button>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {activeAssignedTemplate && (
                      <button
                        type="button"
                        onClick={() => setPdfMode("assigned_template")}
                        className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold border transition-all ${
                          pdfMode === "assigned_template"
                            ? "bg-[#202124] text-[#F6C900] border-[#202124]"
                            : "bg-white text-gray-700 border-gray-200 hover:bg-gray-50"
                        }`}
                      >
                        <Layers className="w-3.5 h-3.5" />
                        <span>
                          {activeAssignedTemplate.name} (
                          {activeAssignedTemplate.file_format.toUpperCase()} + QR)
                        </span>
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => setPdfMode("builtin_template")}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold border transition-all ${
                        pdfMode === "builtin_template"
                          ? "bg-[#202124] text-[#F6C900] border-[#202124]"
                          : "bg-white text-gray-700 border-gray-200 hover:bg-gray-50"
                      }`}
                    >
                      <Award className="w-3.5 h-3.5" />
                      <span>Built-in KRE8ECH PDF + QR</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setPdfMode("uploaded")}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold border transition-all ${
                        pdfMode === "uploaded"
                          ? "bg-[#202124] text-[#F6C900] border-[#202124]"
                          : "bg-white text-gray-700 border-gray-200 hover:bg-gray-50"
                      }`}
                    >
                      <Upload className="w-3.5 h-3.5" />
                      <span>Upload Existing PDF (Optional)</span>
                    </button>
                  </div>

                  {pdfMode === "uploaded" && (
                    <div className="pt-1 flex flex-col sm:flex-row sm:items-center gap-2">
                      <input
                        type="file"
                        accept="application/pdf,.pdf"
                        onChange={handlePdfFileChange}
                        className="text-xs text-gray-700 file:mr-3 file:py-1.5 file:px-3 file:rounded-full file:border-0 file:text-xs file:font-bold file:bg-[#F6C900] file:text-[#202124] hover:file:bg-[#E5BA00]"
                      />
                      {uploadedPdfName && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700">
                          <FileText className="w-3.5 h-3.5" />
                          <span>{uploadedPdfName} ready</span>
                        </span>
                      )}
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-3 flex-wrap pt-1">
                  <button
                    type="button"
                    onClick={handleToggleIssuancePreview}
                    disabled={assignedPreviewLoading}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-gray-100 hover:bg-gray-200 text-xs font-bold text-[#202124]"
                  >
                    {showPreview ? (
                      <>
                        <EyeOff className="w-3.5 h-3.5" />
                        <span>Hide Preview</span>
                      </>
                    ) : (
                      <>
                        <Eye className="w-3.5 h-3.5" />
                        <span>Preview Certificate</span>
                      </>
                    )}
                  </button>

                  {showPreview && pdfMode === "assigned_template" && activeAssignedTemplate && (
                    <button
                      type="button"
                      onClick={refreshAssignedTemplatePreview}
                      disabled={assignedPreviewLoading}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-full bg-white border border-gray-200 hover:bg-gray-50 text-xs font-bold text-[#202124]"
                    >
                      <RefreshCw
                        className={`w-3.5 h-3.5 ${assignedPreviewLoading ? "animate-spin" : ""}`}
                      />
                      <span>Refresh Preview</span>
                    </button>
                  )}

                  <button
                    type="submit"
                    disabled={issuing}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#F6C900] hover:bg-[#E5BA00] disabled:opacity-60 text-[#202124] text-xs font-black shadow-xs"
                  >
                    {issuing ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        <span>Issuing Certificate...</span>
                      </>
                    ) : (
                      <>
                        <Award className="w-3.5 h-3.5" />
                        <span>Generate &amp; Issue Certificate</span>
                      </>
                    )}
                  </button>
                </div>

                {showPreview && (
                  <div className="pt-2">
                    {pdfMode === "uploaded" ? (
                      uploadedFileBlobUrl ? (
                        <div className="space-y-2">
                          <p className="text-xs font-bold text-[#202124]">
                            Uploaded PDF Preview — {uploadedPdfName}
                          </p>
                          <iframe
                            src={uploadedFileBlobUrl}
                            title={`Uploaded PDF Preview — ${uploadedPdfName}`}
                            className="w-full h-[520px] rounded-2xl border border-gray-200 bg-white"
                          />
                        </div>
                      ) : (
                        <div className="p-4 rounded-2xl border border-amber-200 bg-amber-50 text-xs font-semibold text-amber-900">
                          Choose a PDF file above to preview the actual uploaded certificate before publishing.
                        </div>
                      )
                    ) : pdfMode === "assigned_template" && activeAssignedTemplate ? (
                      assignedPreviewLoading ? (
                        <div className="py-10 flex items-center justify-center gap-2 text-xs text-gray-500">
                          <Loader2 className="w-4 h-4 animate-spin text-[#F6C900]" />
                          <span>
                            Rendering personalized PDF using {activeAssignedTemplate.name}...
                          </span>
                        </div>
                      ) : assignedPreviewBlobUrl ? (
                        <div className="space-y-2">
                          <p className="text-xs font-bold text-[#202124]">
                            Assigned Designer Template Preview — {activeAssignedTemplate.name} (
                            {selectedStudent.student_id} + QR)
                          </p>
                          <iframe
                            src={assignedPreviewBlobUrl}
                            title={`Personalized Template Preview — ${activeAssignedTemplate.name}`}
                            className="w-full h-[540px] rounded-2xl border border-gray-200 bg-white"
                          />
                        </div>
                      ) : (
                        <div className="p-4 rounded-2xl border border-gray-200 bg-gray-50 text-xs text-gray-600">
                          Click Refresh Preview to render this template with the student&apos;s details.
                        </div>
                      )
                    ) : (
                      <CertificateTemplatePreview
                        studentName={selectedStudent.full_name}
                        studentId={selectedStudent.student_id}
                        certificateTitle={certTitle}
                        programName={programName}
                        certificateType={certType}
                        issueDate={issueDate}
                        status="Preview"
                      />
                    )}
                  </div>
                )}
              </form>

              {/* Certificates Already Issued to Selected Student */}
              <div className="pt-4 border-t border-gray-100 space-y-3">
                <h4 className="text-xs font-black uppercase text-gray-500">
                  Certificates Under {selectedStudent.student_id} ({studentCerts.length})
                </h4>
                {studentCerts.length === 0 ? (
                  <p className="text-xs text-gray-400 italic">
                    No certificates issued to this student yet.
                  </p>
                ) : (
                  <div className="space-y-2">
                    {studentCerts.map((cert) => (
                      <div
                        key={cert.id}
                        className="p-3.5 rounded-2xl border border-gray-100 bg-gray-50/70 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                      >
                        <div className="space-y-0.5">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-xs font-black text-[#202124]">
                              {cert.program_name} — {cert.certificate_title}
                            </span>
                            <span className="px-2 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-[10px] font-bold">
                              {cert.certificate_type}
                            </span>
                            {cert.status === "Revoked" ? (
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-rose-100 text-rose-800 text-[10px] font-bold">
                                <XCircle className="w-3 h-3" />
                                Revoked
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold">
                                <CheckCircle2 className="w-3 h-3" />
                                Verified
                              </span>
                            )}
                          </div>
                          <p className="text-[11px] font-mono text-gray-500">
                            {cert.id} • Issued {cert.issue_date}
                          </p>
                        </div>

                        <div className="flex items-center gap-2 shrink-0 flex-wrap">
                          <button
                            type="button"
                            onClick={() => handleToggleIssuedPreview(cert)}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-gray-100 hover:bg-gray-200 text-[#202124] text-[11px] font-bold"
                          >
                            <Eye className="w-3 h-3 text-amber-600" />
                            <span>{issuedPreviewCert?.id === cert.id ? "Hide" : "Preview"}</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => handleDownload(cert)}
                            disabled={downloadingId === cert.id}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#202124] hover:bg-black text-white text-[11px] font-bold"
                          >
                            <Download className="w-3 h-3 text-[#F6C900]" />
                            <span>PDF</span>
                          </button>

                          {cert.status !== "Revoked" && (
                            <button
                              type="button"
                              onClick={() => handleRevoke(cert)}
                              disabled={revokingId === cert.id}
                              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-800 text-[11px] font-bold"
                            >
                              <XCircle className="w-3 h-3" />
                              <span>Revoke</span>
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {issuedPreviewCert && (
                  <div className="pt-3 border-t border-gray-100 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-black uppercase text-[#202124]">
                        Issued Certificate Preview — {issuedPreviewCert.certificate_title}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setIssuedPreviewCert(null);
                          if (issuedPreviewBlobUrl) {
                            URL.revokeObjectURL(issuedPreviewBlobUrl);
                            setIssuedPreviewBlobUrl(null);
                          }
                        }}
                        className="text-xs font-bold text-gray-500 hover:text-[#202124]"
                      >
                        Close Preview
                      </button>
                    </div>
                    {issuedPreviewCert.pdf_source === "uploaded" ||
                    Boolean(issuedPreviewCert.template_id) ? (
                      issuedPreviewLoading ? (
                        <div className="py-8 flex items-center justify-center gap-2 text-xs text-gray-500">
                          <Loader2 className="w-4 h-4 animate-spin text-[#F6C900]" />
                          <span>Loading uploaded PDF...</span>
                        </div>
                      ) : issuedPreviewBlobUrl ? (
                        <iframe
                          src={issuedPreviewBlobUrl}
                          title={`Issued Uploaded Certificate — ${issuedPreviewCert.id}`}
                          className="w-full h-[520px] rounded-2xl border border-gray-200 bg-white"
                        />
                      ) : (
                        <div className="p-4 rounded-2xl border border-gray-200 bg-gray-50 text-xs text-gray-600">
                          Unable to render inline PDF preview. Use the PDF button above to download.
                        </div>
                      )
                    ) : (
                      <CertificateTemplatePreview
                        studentName={selectedStudent.full_name}
                        studentId={issuedPreviewCert.student_id}
                        certificateTitle={issuedPreviewCert.certificate_title}
                        programName={issuedPreviewCert.program_name}
                        certificateType={issuedPreviewCert.certificate_type}
                        issueDate={issuedPreviewCert.issue_date}
                        certificateId={issuedPreviewCert.id}
                        status={issuedPreviewCert.status}
                      />
                    )}
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Bottom: Global Issued Certificates Registry */}
      <div className="bg-white rounded-3xl border border-gray-200/80 p-5 sm:p-6 shadow-xs space-y-4">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div>
            <h3 className="text-base font-black text-[#202124]">
              Issued Certificates Registry ({allCerts.length})
            </h3>
            <p className="text-xs text-gray-500">
              Audit, download A4 PDFs, verify QR status, or revoke individual credentials.
            </p>
          </div>
          <button
            type="button"
            onClick={fetchAllCertificates}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-gray-100 hover:bg-gray-200 text-xs font-bold text-[#202124]"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loadingCerts ? "animate-spin" : ""}`} />
            <span>Refresh</span>
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-gray-200 text-[10px] font-black uppercase text-gray-400">
                <th className="py-3 px-3">Student ID</th>
                <th className="py-3 px-3">Student Name</th>
                <th className="py-3 px-3">Program &amp; Title</th>
                <th className="py-3 px-3">Type</th>
                <th className="py-3 px-3">Issue Date</th>
                <th className="py-3 px-3">Status</th>
                <th className="py-3 px-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {allCerts.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-gray-400">
                    No certificates have been issued yet.
                  </td>
                </tr>
              ) : (
                allCerts.map((cert) => (
                  <tr key={cert.id} className="hover:bg-gray-50/60">
                    <td className="py-3 px-3 font-mono font-bold text-[#202124] whitespace-nowrap">
                      {cert.student_id}
                    </td>
                    <td className="py-3 px-3 font-bold text-[#202124] whitespace-nowrap">
                      {cert.full_name || "—"}
                    </td>
                    <td className="py-3 px-3">
                      <span className="font-bold text-[#202124] block">{cert.program_name}</span>
                      <span className="text-[11px] text-gray-500">{cert.certificate_title}</span>
                    </td>
                    <td className="py-3 px-3 whitespace-nowrap">
                      <span className="px-2 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-[10px] font-bold">
                        {cert.certificate_type}
                      </span>
                    </td>
                    <td className="py-3 px-3 whitespace-nowrap text-gray-600">
                      {cert.issue_date}
                    </td>
                    <td className="py-3 px-3 whitespace-nowrap">
                      {cert.status === "Revoked" ? (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-rose-100 text-rose-800 text-[10px] font-bold">
                          <XCircle className="w-3 h-3" />
                          Revoked
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold">
                          <CheckCircle2 className="w-3 h-3" />
                          Verified
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-3 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleDownload(cert)}
                          disabled={downloadingId === cert.id}
                          className="px-2.5 py-1 rounded-full bg-[#202124] text-white text-[11px] font-bold hover:bg-black"
                        >
                          PDF
                        </button>
                        <Link
                          href={`/verify-certificate?student_id=${encodeURIComponent(cert.student_id)}`}
                          target="_blank"
                          className="px-2.5 py-1 rounded-full bg-gray-100 text-[#202124] text-[11px] font-bold hover:bg-gray-200"
                        >
                          Verify
                        </Link>
                        {cert.status !== "Revoked" && (
                          <button
                            type="button"
                            onClick={() => handleRevoke(cert)}
                            disabled={revokingId === cert.id}
                            className="px-2.5 py-1 rounded-full bg-rose-50 border border-rose-200 text-rose-800 text-[11px] font-bold hover:bg-rose-100"
                          >
                            Revoke
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
        </>
      )}
    </div>
  );
}
