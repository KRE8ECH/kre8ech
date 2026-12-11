"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  User,
  GraduationCap,
  Building,
  MapPin,
  Calendar,
  CheckCircle2,
  Clock,
  Trophy,
  Code,
  FileText,
  Bell,
  ArrowRight,
  LogOut,
  Sparkles,
  ChevronRight,
  Award,
  Download,
  ShieldCheck,
  Copy,
  Check,
  XCircle,
  Loader2,
  Eye
} from "lucide-react";
import { CertificateTemplatePreview } from "@/components/certificates/CertificateTemplatePreview";
import {
  getStudentSession,
  setStudentSession,
  getAnnouncements,
  getProgramData,
  getProblemStatements,
  StudentSession
} from "@/lib/storage";
import {
  downloadCertificatePdfFile,
  lookupStudentCertificates,
  createStudentServerSession,
  logoutStudentServerSession,
  fetchAuthorizedPdfBlobUrl
} from "@/lib/certificatesApi";
import { GoogleSignInButton } from "@/components/auth/GoogleSignInButton";
import { GoogleUserProfile, signOutGoogleSession } from "@/lib/googleAuth";
import { Announcement, ProgramOverview, ProblemStatement } from "@/types";
import { CertificateRecord } from "@/types/certificates";

export default function StudentDashboardPage() {
  const router = useRouter();
  const [student, setStudent] = useState<StudentSession | null>(null);
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [program, setProgram] = useState<ProgramOverview | null>(null);
  const [problemStatements, setProblemStatements] = useState<ProblemStatement[]>([]);
  const [studentId, setStudentId] = useState<string | null>(null);
  const [certificates, setCertificates] = useState<CertificateRecord[]>([]);
  const [certsLoading, setCertsLoading] = useState<boolean>(false);
  const [certsError, setCertsError] = useState<string | null>(null);
  const [studentSessionVerified, setStudentSessionVerified] = useState<boolean>(false);
  const [downloadingCertId, setDownloadingCertId] = useState<string | null>(null);
  const [previewCert, setPreviewCert] = useState<CertificateRecord | null>(null);
  const [uploadedPreviewUrl, setUploadedPreviewUrl] = useState<string | null>(null);
  const [previewLoading, setPreviewLoading] = useState<boolean>(false);
  const [copiedId, setCopiedId] = useState<boolean>(false);

  const loadVerifiedCertificates = async (activeSession: StudentSession) => {
    setCertsLoading(true);
    setCertsError(null);
    try {
      const res = await lookupStudentCertificates();
      setStudentSessionVerified(true);
      if (res.student?.student_id) {
        setStudentId(res.student.student_id);
        if (activeSession.studentId !== res.student.student_id) {
          setStudentSession({
            ...activeSession,
            studentId: res.student.student_id
          });
        }
      }
      setCertificates(res.certificates || []);
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Certificate service temporarily unavailable.";
      setStudentSessionVerified(false);
      setCertificates([]);
      if (!/sign in with google|authentication required|401/i.test(msg)) {
        setCertsError(msg);
      }
    } finally {
      setCertsLoading(false);
    }
  };

  useEffect(() => {
    const session = getStudentSession();
    let activeStudent: StudentSession;
    if (!session) {
      activeStudent = {
        fullName: "Aarav Sharma",
        email: "aarav.sharma@example.com",
        schoolCollege: "Delhi Public School, R.K. Puram",
        classYear: "Class 10",
        city: "New Delhi",
        techInterests: ["AI & Machine Learning", "Web Development", "UI/UX Prototyping"],
        registeredProgram: "Four-Week Builder Program Cohort 1"
      };
      setStudent(activeStudent);
    } else {
      activeStudent = session;
      setStudent(session);
      if (session.studentId) {
        setStudentId(session.studentId);
      }
    }

    setAnnouncements(getAnnouncements());
    setProgram(getProgramData());
    setProblemStatements(getProblemStatements().slice(0, 3));

    if (session && session.authProvider !== "demo") {
      void loadVerifiedCertificates(session);
    }
  }, []);

  useEffect(() => {
    return () => {
      if (uploadedPreviewUrl) {
        URL.revokeObjectURL(uploadedPreviewUrl);
      }
    };
  }, [uploadedPreviewUrl]);

  const handleVerifyGoogleSession = async (profile: GoogleUserProfile) => {
    if (!profile.accessToken) {
      setCertsError("Google OAuth access token was not returned. Please try again.");
      return;
    }
    setCertsLoading(true);
    setCertsError(null);
    try {
      const stu = await createStudentServerSession({
        googleAccessToken: profile.accessToken,
        full_name: profile.name || student?.fullName,
        program_name: student?.registeredProgram,
        school_college: student?.schoolCollege,
        autoCreateIfMissing: true
      });
      const updatedSession: StudentSession = {
        fullName: student?.fullName || profile.name,
        email: profile.email,
        studentId: stu.student_id,
        schoolCollege: student?.schoolCollege || "KRE8ECH Student Member",
        classYear: student?.classYear || "Builder Cohort",
        city: student?.city || "India",
        techInterests: student?.techInterests || ["Web Development"],
        registeredProgram: student?.registeredProgram || "Four-Week Builder Program Cohort 1",
        avatarUrl: profile.picture,
        authProvider: "google"
      };
      setStudentSession(updatedSession);
      setStudent(updatedSession);
      setStudentId(stu.student_id);
      await loadVerifiedCertificates(updatedSession);
    } catch (err) {
      setCertsError(
        err instanceof Error ? err.message : "Google verification failed."
      );
      setCertsLoading(false);
    }
  };

  const handleTogglePreview = async (cert: CertificateRecord) => {
    if (previewCert?.id === cert.id) {
      setPreviewCert(null);
      if (uploadedPreviewUrl) {
        URL.revokeObjectURL(uploadedPreviewUrl);
        setUploadedPreviewUrl(null);
      }
      return;
    }

    if (uploadedPreviewUrl) {
      URL.revokeObjectURL(uploadedPreviewUrl);
      setUploadedPreviewUrl(null);
    }
    setPreviewCert(cert);

    if (
      (cert.pdf_source === "uploaded" || Boolean(cert.template_id)) &&
      cert.download_url &&
      cert.status !== "Revoked"
    ) {
      setPreviewLoading(true);
      setCertsError(null);
      try {
        const inlineUrl = cert.download_url.includes("?")
          ? `${cert.download_url}&disposition=inline`
          : `${cert.download_url}?disposition=inline`;
        const blobUrl = await fetchAuthorizedPdfBlobUrl(inlineUrl);
        setUploadedPreviewUrl(blobUrl);
      } catch (err) {
        setCertsError(
          err instanceof Error ? err.message : "Unable to load uploaded certificate preview."
        );
      } finally {
        setPreviewLoading(false);
      }
    }
  };

  const handleCopyStudentId = async () => {
    if (!studentId) return;
    try {
      await navigator.clipboard.writeText(studentId);
      setCopiedId(true);
      setTimeout(() => setCopiedId(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleDownloadCertificate = async (cert: CertificateRecord) => {
    if (!cert.download_url) return;
    setDownloadingCertId(cert.id);
    setCertsError(null);
    try {
      await downloadCertificatePdfFile({
        downloadUrl: cert.download_url,
        fileName: `KRE8ECH_${cert.student_id}_${cert.certificate_type}.pdf`
      });
    } catch (err) {
      setCertsError(
        err instanceof Error ? err.message : "Unable to download certificate PDF."
      );
    } finally {
      setDownloadingCertId(null);
    }
  };

  const handleLogout = async () => {
    await logoutStudentServerSession().catch(() => {});
    signOutGoogleSession();
    setStudentSession(null);
    router.push("/");
  };

  if (!student) return null;

  return (
    <div className="pb-24 pt-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      {/* Top Welcome Bar */}
      <div className="bg-[#FAF9F5] rounded-3xl p-6 sm:p-10 border border-gray-200/70 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2 flex-wrap">
            {student.avatarUrl && (
              <img
                src={student.avatarUrl}
                alt={student.fullName}
                referrerPolicy="no-referrer"
                className="w-7 h-7 rounded-full border border-gray-300"
              />
            )}
            <span className="px-3 py-1 rounded-full bg-white border border-gray-200 text-gray-700 text-xs font-semibold uppercase tracking-wider">
              Student Dashboard
            </span>
            <span className="text-xs font-bold text-emerald-800 bg-emerald-100/70 px-2.5 py-0.5 rounded-full">
              Active Cohort 1
            </span>
            {student.authProvider === "google" && (
              <span className="text-[11px] font-bold text-sky-800 bg-sky-50 border border-sky-200 px-2.5 py-0.5 rounded-full">
                Google Verified
              </span>
            )}
            {studentId && (
              <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-[#121316] text-[#F6C900] font-mono text-xs font-black">
                ID: {studentId}
              </span>
            )}
          </div>

          <h1 className="text-2xl sm:text-4xl font-black text-[#202124]">
            Welcome back, {student.fullName}! 👋
          </h1>

          <p className="text-sm text-gray-600">
            Enrolled in <strong>{student.registeredProgram}</strong>. Your next live builder session starts soon!
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/builder-program"
            className="px-5 py-2.5 rounded-full bg-[#F6C900] hover:bg-[#E5BA00] text-[#202124] font-bold text-xs shadow-xs transition-all"
          >
            Access Curriculum
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="p-2.5 rounded-full bg-white border border-gray-200 text-gray-600 hover:bg-gray-100 transition-colors"
            title="Log Out"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column (8 cols) */}
        <div className="lg:col-span-8 space-y-8">
          {/* Profile Card */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-[0_2px_15px_rgba(0,0,0,0.03)] space-y-4">
            <h3 className="text-base font-black text-[#202124] flex items-center justify-between">
              <span>Student Profile Details</span>
              <span className="text-xs font-semibold text-gray-400">Verified Enrollment</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3.5 bg-gray-50/80 rounded-2xl space-y-1 border border-gray-100">
                <span className="text-gray-400 font-medium">Institution</span>
                <p className="font-bold text-[#202124] text-sm flex items-center gap-1.5">
                  <Building className="w-4 h-4 text-gray-500" />
                  {student.schoolCollege}
                </p>
              </div>

              <div className="p-3.5 bg-gray-50/80 rounded-2xl space-y-1 border border-gray-100">
                <span className="text-gray-400 font-medium">Class / Academic Year</span>
                <p className="font-bold text-[#202124] text-sm flex items-center gap-1.5">
                  <GraduationCap className="w-4 h-4 text-gray-500" />
                  {student.classYear}
                </p>
              </div>

              <div className="p-3.5 bg-gray-50/80 rounded-2xl space-y-1 border border-gray-100">
                <span className="text-gray-400 font-medium">City / Location</span>
                <p className="font-bold text-[#202124] text-sm flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-gray-500" />
                  {student.city}
                </p>
              </div>

              <div className="p-3.5 bg-gray-50/80 rounded-2xl space-y-1 border border-gray-100">
                <span className="text-gray-400 font-medium">Contact Email</span>
                <p className="font-bold text-[#202124] text-sm truncate">
                  {student.email}
                </p>
              </div>
            </div>

            <div>
              <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-2">
                Your Technology Interests
              </span>
              <div className="flex flex-wrap gap-2">
                {student.techInterests.map((t) => (
                  <span
                    key={t}
                    className="text-xs font-semibold px-3 py-1 rounded-full bg-amber-50 text-amber-900 border border-amber-200/50"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* My Certificates Section */}
          <div
            id="my-certificates"
            className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-[0_2px_15px_rgba(0,0,0,0.03)] space-y-5"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <span className="text-[11px] font-black uppercase text-amber-600">
                  Official Credentials
                </span>
                <h3 className="text-xl font-black text-[#202124] flex items-center gap-2">
                  <Award className="w-5 h-5 text-[#F6C900]" />
                  <span>My Certificates</span>
                </h3>
              </div>

              {studentId && (
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FAF9F5] border border-gray-200 font-mono text-xs font-black text-[#202124]">
                    <span>Student ID:</span>
                    <span>{studentId}</span>
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyStudentId}
                    className="p-1.5 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700"
                    title="Copy Student ID"
                    aria-label="Copy Student ID"
                  >
                    {copiedId ? (
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                  <Link
                    href={`/verify-certificate?student_id=${encodeURIComponent(studentId)}`}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#121316] text-[#F6C900] text-xs font-bold hover:bg-black"
                  >
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Verify Page</span>
                  </Link>
                </div>
              )}
            </div>

            {certsError && (
              <div className="p-3 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs font-semibold">
                {certsError}
              </div>
            )}

            {certsLoading ? (
              <div className="py-8 flex items-center justify-center gap-2 text-xs text-gray-500">
                <Loader2 className="w-4 h-4 animate-spin text-[#F6C900]" />
                <span>Loading your verified certificates...</span>
              </div>
            ) : !studentSessionVerified ? (
              <div className="p-6 rounded-2xl border border-dashed border-amber-300 bg-amber-50/40 text-center space-y-3">
                <ShieldCheck className="w-8 h-8 text-amber-700 mx-auto" />
                <div className="space-y-1">
                  <p className="text-sm font-black text-[#202124]">
                    Verify Identity with Google to View Your Certificates
                  </p>
                  <p className="text-xs text-gray-600 max-w-md mx-auto">
                    For student privacy, KRE8ECH never serves official certificates from an unverified email. Sign in with the Google account matching your registration to view and download your PDFs.
                  </p>
                </div>
                <div className="max-w-xs mx-auto pt-1">
                  <GoogleSignInButton
                    onSuccess={handleVerifyGoogleSession}
                    onError={(msg) => setCertsError(msg)}
                    label="Verify with Google"
                  />
                </div>
              </div>
            ) : certificates.length === 0 ? (
              <div className="p-6 rounded-2xl border border-dashed border-gray-200 bg-[#FAF9F5] text-center space-y-2">
                <Award className="w-8 h-8 text-gray-300 mx-auto" />
                <p className="text-sm font-bold text-[#202124]">
                  No certificates issued under your account yet
                </p>
                <p className="text-xs text-gray-500 max-w-md mx-auto">
                  {studentId
                    ? `All KRE8ECH workshop, buildathon, and hackathon certificates issued to you will appear here under your permanent ID (${studentId}).`
                    : "Sign in with your registered student email or complete cohort registration to receive your permanent Student ID and certificates."}
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {certificates.map((cert) => {
                  const isRevoked = cert.status === "Revoked";
                  return (
                    <div
                      key={cert.id}
                      className={`p-5 rounded-2xl border flex flex-col justify-between space-y-4 ${
                        isRevoked
                          ? "bg-rose-50/30 border-rose-200"
                          : "bg-[#FAF9F5] border-gray-200/80"
                      }`}
                    >
                      <div className="space-y-2.5">
                        <div className="flex items-center justify-between gap-2 flex-wrap">
                          <span className="px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-[11px] font-black uppercase">
                            {cert.certificate_type}
                          </span>
                          {isRevoked ? (
                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-800 text-[11px] font-bold">
                              <XCircle className="w-3 h-3" />
                              Revoked
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[11px] font-bold">
                              <CheckCircle2 className="w-3 h-3" />
                              Verified
                            </span>
                          )}
                        </div>

                        <div>
                          <h4 className="text-base font-black text-[#202124]">
                            {cert.certificate_title}
                          </h4>
                          <p className="text-xs font-semibold text-gray-600 mt-0.5">
                            {cert.program_name}
                          </p>
                        </div>

                        <div className="flex items-center justify-between text-[11px] text-gray-500 pt-1">
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            Issued: {cert.issue_date}
                          </span>
                          <span className="font-mono font-bold text-[#202124]">
                            {cert.student_id}
                          </span>
                        </div>
                      </div>

                      <div className="pt-3 border-t border-gray-200/70 flex items-center gap-2 flex-wrap">
                        <button
                          type="button"
                          onClick={() => handleTogglePreview(cert)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white border border-gray-200 hover:bg-gray-100 text-xs font-bold text-[#202124]"
                        >
                          <Eye className="w-3.5 h-3.5 text-amber-600" />
                          <span>{previewCert?.id === cert.id ? "Hide Preview" : "Preview"}</span>
                        </button>
                        {!isRevoked && cert.download_url && (
                          <button
                            type="button"
                            onClick={() => handleDownloadCertificate(cert)}
                            disabled={downloadingCertId === cert.id}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#202124] hover:bg-black disabled:opacity-60 text-white text-xs font-bold"
                          >
                            {downloadingCertId === cert.id ? (
                              <Loader2 className="w-3.5 h-3.5 animate-spin text-[#F6C900]" />
                            ) : (
                              <Download className="w-3.5 h-3.5 text-[#F6C900]" />
                            )}
                            <span>Download</span>
                          </button>
                        )}
                        <Link
                          href={`/verify-certificate?student_id=${encodeURIComponent(
                            cert.student_id
                          )}`}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white border border-gray-200 hover:bg-gray-100 text-xs font-bold text-[#202124]"
                        >
                          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                          <span>Verify</span>
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {previewCert && (
              <div className="pt-4 border-t border-gray-100 space-y-3">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <span className="text-xs font-black uppercase text-[#202124]">
                    Certificate Preview — {previewCert.certificate_title}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setPreviewCert(null);
                      if (uploadedPreviewUrl) {
                        URL.revokeObjectURL(uploadedPreviewUrl);
                        setUploadedPreviewUrl(null);
                      }
                    }}
                    className="text-xs font-bold text-gray-500 hover:text-[#202124]"
                  >
                    Close Preview
                  </button>
                </div>
                {previewCert.pdf_source === "uploaded" || Boolean(previewCert.template_id) ? (
                  previewCert.status === "Revoked" ? (
                    <div className="p-6 rounded-2xl border border-rose-200 bg-rose-50 text-xs font-bold text-rose-800">
                      This certificate has been revoked and its PDF document is no longer available for preview or download.
                    </div>
                  ) : previewLoading ? (
                    <div className="py-10 flex items-center justify-center gap-2 text-xs text-gray-500">
                      <Loader2 className="w-4 h-4 animate-spin text-[#F6C900]" />
                      <span>Loading uploaded PDF preview...</span>
                    </div>
                  ) : uploadedPreviewUrl ? (
                    <iframe
                      src={uploadedPreviewUrl}
                      title={`Uploaded Certificate PDF — ${previewCert.certificate_title}`}
                      className="w-full h-[520px] rounded-2xl border border-gray-200 bg-white"
                    />
                  ) : (
                    <div className="p-6 rounded-2xl border border-gray-200 bg-[#FAF9F5] text-xs text-gray-600">
                      Unable to render inline PDF preview in this browser. Use the Download button above to open the PDF.
                    </div>
                  )
                ) : (
                  <CertificateTemplatePreview
                    studentName={student.fullName}
                    studentId={previewCert.student_id}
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

          {/* Builder Program Progress Roadmap */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-[0_2px_15px_rgba(0,0,0,0.03)] space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[11px] font-black uppercase text-amber-600">Learning Progress</span>
                <h3 className="text-xl font-black text-[#202124]">Four-Week Builder Journey</h3>
              </div>
              <span className="text-xs font-semibold px-3 py-1 bg-gray-100 rounded-full text-gray-700">
                12 Days Total (11 Online + 1 Offline)
              </span>
            </div>

            {/* 4-Week Step Tracker */}
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs">
              <div className="p-4 rounded-2xl bg-emerald-50/80 border border-emerald-200 space-y-1">
                <span className="text-[10px] font-extrabold uppercase text-emerald-700">Week 01 • Active</span>
                <p className="font-black text-emerald-950 text-sm">EXPLORE</p>
                <p className="text-emerald-700 text-[11px]">Digital Anatomy & Logic</p>
              </div>

              <div className="p-4 rounded-2xl bg-gray-50/80 border border-gray-100 space-y-1">
                <span className="text-[10px] font-bold uppercase text-gray-400">Week 02 • Next</span>
                <p className="font-bold text-gray-700 text-sm">IDEATE & DESIGN</p>
                <p className="text-gray-500 text-[11px]">User Personas & Wireframing</p>
              </div>

              <div className="p-4 rounded-2xl bg-gray-50/80 border border-gray-100 space-y-1">
                <span className="text-[10px] font-bold uppercase text-gray-400">Week 03</span>
                <p className="font-bold text-gray-700 text-sm">BUILD & CODE</p>
                <p className="text-gray-500 text-[11px]">Frontend Code & MVP</p>
              </div>

              <div className="p-4 rounded-2xl bg-gray-50/80 border border-gray-100 space-y-1">
                <span className="text-[10px] font-bold uppercase text-gray-400">Week 04</span>
                <p className="font-bold text-gray-700 text-sm">OFFLINE HACKATHON</p>
                <p className="text-gray-500 text-[11px]">Live 3-Min Demos</p>
              </div>
            </div>

            <div className="pt-2 flex justify-between items-center text-xs">
              <span className="text-gray-500">Daily session: 60m Guided + 30m Doubt Solving</span>
              <Link href="/builder-program" className="font-bold text-[#202124] hover:underline flex items-center gap-1">
                <span>View Full Curriculum</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Quick Problem Statements */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-[0_2px_15px_rgba(0,0,0,0.03)] space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-black text-[#202124]">
                Curated Challenge Briefs for Your Team
              </h3>
              <Link href="/problem-statements" className="text-xs font-bold text-[#202124] hover:underline">
                View All
              </Link>
            </div>

            <div className="space-y-3">
              {problemStatements.map((ps) => (
                <div key={ps.id} className="p-4 rounded-2xl bg-gray-50/70 border border-gray-100 flex items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-gray-200/80 text-gray-700">
                        {ps.code}
                      </span>
                      <span className="text-xs font-bold text-[#202124]">{ps.title}</span>
                    </div>
                    <p className="text-xs text-gray-500 line-clamp-1">{ps.summary}</p>
                  </div>
                  <Link
                    href={`/problem-statements`}
                    className="shrink-0 text-xs font-bold px-3 py-1.5 rounded-full bg-white border border-gray-200 hover:bg-gray-100 shadow-xs"
                  >
                    View
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column (4 cols) */}
        <div className="lg:col-span-4 space-y-8">
          {/* Announcements Feed */}
          <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-[0_2px_15px_rgba(0,0,0,0.03)] space-y-4">
            <div className="flex items-center gap-2 pb-2 border-b border-gray-100">
              <Bell className="w-4 h-4 text-amber-500" />
              <h3 className="text-sm font-black text-[#202124]">Cohort Announcements</h3>
            </div>

            <div className="space-y-3">
              {announcements.map((ann) => (
                <div key={ann.id} className="p-3.5 rounded-2xl bg-amber-50/60 border border-amber-200/50 space-y-1">
                  <div className="flex items-center justify-between text-[10px] font-bold text-gray-500">
                    <span className="px-2 py-0.5 rounded-full bg-[#F6C900] text-[#202124]">
                      {ann.tag}
                    </span>
                    <span>{ann.date}</span>
                  </div>
                  <h4 className="text-xs font-black text-[#202124]">{ann.title}</h4>
                  <p className="text-xs text-gray-600 leading-relaxed">{ann.content}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Hackathon Participation Badge */}
          <div className="bg-[#121316] text-white rounded-3xl p-6 border border-gray-800 space-y-4">
            <div className="flex items-center gap-2">
              <Trophy className="w-5 h-5 text-[#F6C900]" />
              <h4 className="text-sm font-black">Offline Hackathon 2026</h4>
            </div>
            <p className="text-xs text-gray-300 leading-relaxed">
              Your cohort includes guaranteed entry into the Grand Concluding Offline Hackathon with jury evaluation and awards.
            </p>
            <div className="pt-2">
              <Link
                href="/hackathons"
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-full bg-[#F6C900] hover:bg-[#E5BA00] text-[#202124] font-bold text-xs"
              >
                <span>Check Hackathon Schedule</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
