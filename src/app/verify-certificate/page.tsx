"use client";

import React, { Suspense, useCallback, useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import {
  ShieldCheck,
  Search,
  Award,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Eye,
  Calendar,
  BookOpen,
  UserCheck,
  Loader2
} from "lucide-react";
import { verifyStudentIdPublic } from "@/lib/certificatesApi";
import { CertificateRecord, VerificationResult } from "@/types/certificates";
import { CertificateTemplatePreview } from "@/components/certificates/CertificateTemplatePreview";

function VerifyCertificateContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const initialQueryId = (
    searchParams.get("student_id") ||
    searchParams.get("id") ||
    ""
  )
    .trim()
    .toUpperCase();

  const [inputId, setInputId] = useState(initialQueryId);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<VerificationResult | null>(null);
  const [previewCert, setPreviewCert] = useState<CertificateRecord | null>(null);

  const runVerification = useCallback(async (rawId: string) => {
    const clean = rawId.trim().toUpperCase();
    if (!clean) {
      setError("Please enter a Student ID (for example: RAHU-K8-2026-127).");
      setResult(null);
      return;
    }

    setLoading(true);
    setError(null);
    setPreviewCert(null);

    try {
      const data = await verifyStudentIdPublic(clean);
      setResult(data);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to verify Student ID."
      );
      setResult(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (initialQueryId) {
      setInputId(initialQueryId);
      runVerification(initialQueryId);
    }
  }, [initialQueryId, runVerification]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = inputId.trim().toUpperCase();
    if (!clean) {
      setError("Please enter a Student ID (for example: RAHU-K8-2026-127).");
      return;
    }
    router.replace(`/verify-certificate?student_id=${encodeURIComponent(clean)}`);
    runVerification(clean);
  };

  return (
    <div className="pb-24 pt-8 sm:pt-12 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      {/* Header Banner */}
      <div className="bg-[#FAF9F5] rounded-3xl p-6 sm:p-10 border border-gray-200/80 shadow-xs space-y-6">
        <div className="max-w-2xl space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#121316] text-[#F6C900] text-xs font-black uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Public Credential Registry</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-black text-[#202124] tracking-tight">
            Verify KRE8ECH Certificates
          </h1>
          <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
            Enter a permanent KRE8ECH Student ID (e.g.{" "}
            <code className="px-1.5 py-0.5 rounded bg-white border border-gray-200 font-mono font-bold text-[#202124]">
              RAHU-K8-2026-127
            </code>
            ) or scan the QR code printed on any certificate to verify authenticity.
          </p>
        </div>

        {/* Search Form */}
        <form
          onSubmit={handleSubmit}
          className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3"
        >
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={inputId}
              onChange={(e) => setInputId(e.target.value.toUpperCase())}
              placeholder="Enter Student ID (e.g. RAHU-K8-2026-127)"
              aria-label="Student ID"
              className="w-full pl-11 pr-4 py-3.5 rounded-2xl border border-gray-200 bg-white font-mono text-sm font-bold text-[#202124] uppercase placeholder:normal-case placeholder:font-sans placeholder:font-normal focus:outline-none focus:border-[#202124] shadow-xs"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-[#F6C900] hover:bg-[#E5BA00] disabled:opacity-60 text-[#202124] font-black text-sm shadow-xs transition-all shrink-0"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Verifying...</span>
              </>
            ) : (
              <>
                <ShieldCheck className="w-4 h-4" />
                <span>Verify Student ID</span>
              </>
            )}
          </button>
        </form>

        {error && (
          <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-bold flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}
      </div>

      {/* Invalid Result State */}
      {result && !result.valid && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-rose-200 shadow-xs flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-rose-50 border border-rose-200 flex items-center justify-center shrink-0">
            <XCircle className="w-6 h-6 text-rose-600" />
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-800 text-[11px] font-black uppercase">
                Status: Invalid
              </span>
            </div>
            <h2 className="text-lg font-black text-[#202124]">
              Student ID Could Not Be Verified
            </h2>
            <p className="text-xs sm:text-sm text-gray-600">
              {result.message || "Please double-check the Student ID and try again."}
            </p>
          </div>
        </div>
      )}

      {/* Valid Student Record + Certificates */}
      {result && result.valid && result.student && (
        <div className="space-y-6">
          {/* Public Student Summary Card (Strictly non-sensitive details only) */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200/80 shadow-[0_4px_20px_rgba(0,0,0,0.03)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-2">
              <div className="flex items-center gap-2 flex-wrap">
                {result.status === "Revoked" ? (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-50 text-rose-800 border border-rose-200 text-xs font-black">
                    <XCircle className="w-3.5 h-3.5" />
                    <span>All Certificates Revoked</span>
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-black">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Verified KRE8ECH Student</span>
                  </span>
                )}
                <span className="px-3 py-1 rounded-full bg-[#121316] text-[#F6C900] font-mono text-xs font-black">
                  {result.student.student_id}
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-black text-[#202124] flex items-center gap-2">
                <UserCheck className="w-6 h-6 text-[#F6C900] shrink-0" />
                <span>{result.student.full_name}</span>
              </h2>
              <p className="text-xs text-gray-500 font-semibold">
                Registration Year: {result.student.registration_year} • Public verification record
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 shrink-0">
              <div className="p-3.5 rounded-2xl bg-[#FAF9F5] border border-gray-200/80 text-center min-w-[100px]">
                <span className="text-[10px] font-bold uppercase text-gray-400 block">
                  Verified
                </span>
                <span className="text-2xl font-black text-emerald-600">
                  {result.verified_count ?? 0}
                </span>
              </div>
              <div className="p-3.5 rounded-2xl bg-[#FAF9F5] border border-gray-200/80 text-center min-w-[100px]">
                <span className="text-[10px] font-bold uppercase text-gray-400 block">
                  Revoked
                </span>
                <span className="text-2xl font-black text-rose-600">
                  {result.revoked_count ?? 0}
                </span>
              </div>
            </div>
          </div>

          {/* Certificates List */}
          {result.certificates.length === 0 ? (
            <div className="bg-white rounded-3xl p-8 border border-dashed border-gray-200 text-center space-y-2">
              <Award className="w-8 h-8 text-gray-300 mx-auto" />
              <p className="text-sm font-bold text-[#202124]">
                No Certificates Issued Yet
              </p>
              <p className="text-xs text-gray-500">
                This Student ID is registered, but no certificates have been published yet.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {result.certificates.map((cert) => {
                const isRevoked = cert.status === "Revoked";
                return (
                  <div
                    key={cert.id}
                    className={`bg-white rounded-3xl p-6 border shadow-xs flex flex-col justify-between space-y-4 ${
                      isRevoked ? "border-rose-200 bg-rose-50/20" : "border-gray-200/80"
                    }`}
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <span className="px-2.5 py-1 rounded-full bg-amber-50 border border-amber-200/70 text-amber-900 text-[11px] font-black uppercase">
                          {cert.certificate_type}
                        </span>
                        {isRevoked ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-rose-100 text-rose-800 text-[11px] font-black">
                            <XCircle className="w-3.5 h-3.5" />
                            <span>Revoked</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[11px] font-black">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>Verified</span>
                          </span>
                        )}
                      </div>

                      <div>
                        <h3 className="text-lg font-black text-[#202124]">
                          {cert.certificate_title}
                        </h3>
                        <p className="text-xs font-semibold text-gray-600 flex items-center gap-1.5 mt-1">
                          <BookOpen className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                          <span>{cert.program_name}</span>
                        </p>
                      </div>

                      <div className="grid grid-cols-2 gap-2 text-xs pt-1">
                        <div className="p-2.5 rounded-xl bg-gray-50 border border-gray-100">
                          <span className="text-[10px] uppercase font-bold text-gray-400 block">
                            Recipient
                          </span>
                          <span className="font-bold text-[#202124] truncate block">
                            {result.student?.full_name}
                          </span>
                        </div>
                        <div className="p-2.5 rounded-xl bg-gray-50 border border-gray-100">
                          <span className="text-[10px] uppercase font-bold text-gray-400 block">
                            Issue Date
                          </span>
                          <span className="font-bold text-[#202124] flex items-center gap-1">
                            <Calendar className="w-3 h-3 text-gray-400" />
                            {cert.issue_date}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-gray-100 flex items-center justify-between gap-2 flex-wrap">
                      <button
                        type="button"
                        onClick={() =>
                          setPreviewCert((curr) => (curr?.id === cert.id ? null : cert))
                        }
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-gray-100 hover:bg-gray-200 text-xs font-bold text-[#202124]"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>{previewCert?.id === cert.id ? "Hide Preview" : "Preview"}</span>
                      </button>

                      <span className="text-[11px] font-semibold text-gray-500">
                        {isRevoked
                          ? "Credential Revoked"
                          : "PDF download restricted to holder sign-in"}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Selected Certificate Live Preview */}
          {previewCert && result.student && (
            <div className="space-y-3 pt-2">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-black text-[#202124] uppercase tracking-wider">
                  Credential Preview — {previewCert.certificate_title}
                </h3>
                <button
                  type="button"
                  onClick={() => setPreviewCert(null)}
                  className="text-xs font-bold text-gray-500 hover:text-[#202124]"
                >
                  Close Preview
                </button>
              </div>
              {previewCert.pdf_source === "uploaded" || Boolean(previewCert.template_id) ? (
                <div className="p-6 rounded-2xl border border-gray-200 bg-[#FAF9F5] space-y-2 text-xs text-gray-700">
                  <p className="font-black text-[#202124]">
                    External Custom Certificate PDF Verified ({previewCert.id})
                  </p>
                  <p>
                    This credential was issued using a custom-designed certificate document/template. Public visitors can verify its authenticity, type ({previewCert.certificate_type}), issue date ({previewCert.issue_date}), and status ({previewCert.status}) here. To protect credential privacy, the PDF file itself can only be previewed and downloaded inside the authenticated Student Dashboard or Admin Console.
                  </p>
                </div>
              ) : (
                <CertificateTemplatePreview
                  studentName={result.student.full_name}
                  studentId={result.student.student_id}
                  certificateTitle={previewCert.certificate_title}
                  programName={previewCert.program_name}
                  certificateType={previewCert.certificate_type}
                  issueDate={previewCert.issue_date}
                  certificateId={previewCert.id}
                  status={previewCert.status}
                />
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function VerifyCertificatePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[60vh] flex items-center justify-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#F6C900]" />
        </div>
      }
    >
      <VerifyCertificateContent />
    </Suspense>
  );
}
