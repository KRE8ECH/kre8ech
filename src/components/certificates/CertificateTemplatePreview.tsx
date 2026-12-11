"use client";

import React, { useEffect, useState } from "react";
import QRCode from "qrcode";
import { Award, CheckCircle2, ShieldAlert } from "lucide-react";
import { CertificateStatus, CertificateType } from "@/types/certificates";
import { SITE_URL } from "@/lib/siteConfig";

interface CertificateTemplatePreviewProps {
  studentName: string;
  studentId: string;
  certificateTitle: string;
  programName: string;
  certificateType: CertificateType;
  issueDate: string;
  certificateId?: string;
  status?: CertificateStatus | "Preview";
  verifyOrigin?: string;
}

function formatReadableDate(iso: string): string {
  try {
    const dt = new Date(`${iso}T00:00:00Z`);
    if (Number.isNaN(dt.getTime())) return iso;
    return dt.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      timeZone: "UTC"
    });
  } catch {
    return iso;
  }
}

export function CertificateTemplatePreview({
  studentName,
  studentId,
  certificateTitle,
  programName,
  certificateType,
  issueDate,
  certificateId = "PREVIEW-MODE",
  status = "Preview",
  verifyOrigin
}: CertificateTemplatePreviewProps) {
  const [qrDataUrl, setQrDataUrl] = useState<string>("");

  const origin =
    verifyOrigin ||
    (typeof window !== "undefined" ? window.location.origin : SITE_URL);
  const verifyLink = `${origin}/verify-certificate?student_id=${encodeURIComponent(studentId)}`;

  useEffect(() => {
    let active = true;
    QRCode.toDataURL(verifyLink, {
      width: 140,
      margin: 1,
      color: {
        dark: "#121316",
        light: "#FFFFFF"
      }
    })
      .then((url) => {
        if (active) setQrDataUrl(url);
      })
      .catch(() => {
        if (active) setQrDataUrl("");
      });
    return () => {
      active = false;
    };
  }, [verifyLink]);

  return (
    <div className="w-full bg-[#FAF9F5] p-3 sm:p-5 rounded-3xl border border-gray-200 shadow-xs overflow-hidden">
      {/* A4 Landscape aspect container */}
      <div className="relative bg-white border-[3px] border-[#202124] rounded-2xl overflow-hidden shadow-md">
        {/* Top black & signature yellow bar */}
        <div className="h-3 bg-[#121316] w-full" />
        <div className="h-1 bg-[#F6C900] w-full" />

        {/* Subtle inner yellow border */}
        <div className="m-2.5 sm:m-4 border-2 border-[#F6C900]/70 rounded-xl p-4 sm:p-8 space-y-5 relative">
          {/* Revoked Watermark Overlay if revoked */}
          {status === "Revoked" && (
            <div className="absolute inset-0 bg-white/75 backdrop-blur-[1px] z-20 flex items-center justify-center pointer-events-none">
              <div className="border-4 border-rose-600 text-rose-700 px-6 py-2 rounded-2xl -rotate-12 font-black text-xl sm:text-3xl tracking-widest uppercase bg-white shadow-lg">
                REVOKED
              </div>
            </div>
          )}

          {/* Header Row */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-gray-200">
            <div className="flex items-center gap-3">
              <img
                src="/images/kre8ech-logo-mark.png"
                alt="KRE8ECH Mark"
                className="w-10 h-10 object-contain shrink-0"
              />
              <div className="leading-none">
                <div className="text-xl sm:text-2xl font-black tracking-tight text-[#202124] flex items-center">
                  KRE
                  <span className="text-[#F6C900] text-2xl sm:text-[26px] font-black mx-0.5">
                    8
                  </span>
                  ECH
                </div>
                <div className="text-[8px] font-black tracking-[0.22em] text-gray-500 uppercase mt-1">
                  LEARN • BUILD • INNOVATE
                </div>
              </div>
            </div>

            <div className="inline-flex items-center gap-1.5 self-start sm:self-auto px-3.5 py-1.5 rounded-full bg-[#121316] text-[#F6C900] border border-[#F6C900]/50 text-[11px] font-black uppercase tracking-wider">
              <Award className="w-3.5 h-3.5" />
              <span>{certificateType} Certificate</span>
            </div>
          </div>

          {/* Main Body */}
          <div className="text-center space-y-3 py-2 sm:py-4">
            <h2 className="text-lg sm:text-2xl font-black tracking-wide text-[#202124] uppercase">
              Certificate of {certificateType}
            </h2>
            <p className="text-[11px] font-bold tracking-[0.18em] text-gray-400 uppercase">
              This Credential Is Proudly Awarded To
            </p>

            <div className="pt-1">
              <p className="text-2xl sm:text-4xl font-black text-[#121316] tracking-tight break-words">
                {studentName || "Student Name"}
              </p>
              <div className="w-48 sm:w-72 h-1 bg-[#F6C900] mx-auto mt-2 rounded-full" />
            </div>

            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FAF9F5] border border-gray-200 font-mono text-xs font-bold text-[#202124]">
              <span>STUDENT ID:</span>
              <span className="text-[#121316] font-black">{studentId}</span>
            </div>

            <p className="text-xs sm:text-sm text-gray-600 max-w-2xl mx-auto leading-relaxed pt-1">
              For active {certificateType.toLowerCase()} and demonstrated dedication in{" "}
              <strong className="text-[#202124]">{programName || "Program Name"}</strong> (
              {certificateTitle || "Certificate Title"}) under the KRE8ECH Student Technology
              &amp; Builder Initiative.
            </p>
          </div>

          {/* Footer Grid */}
          <div className="pt-4 border-t border-gray-100 grid grid-cols-1 sm:grid-cols-3 gap-5 items-end">
            {/* Issue Date & Verification Status */}
            <div className="space-y-1 text-left">
              <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block">
                Issue Date
              </span>
              <p className="text-xs sm:text-sm font-black text-[#202124]">
                {formatReadableDate(issueDate)}
              </p>
              <p className="text-[10px] font-mono text-gray-400 truncate">
                Ref: {certificateId}
              </p>
              <div className="pt-0.5">
                {status === "Revoked" ? (
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold text-rose-700">
                    <ShieldAlert className="w-3 h-3" />
                    Revoked Credential
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700">
                    <CheckCircle2 className="w-3 h-3" />
                    {status === "Preview" ? "Preview Draft" : "Digitally Verified"}
                  </span>
                )}
              </div>
            </div>

            {/* Signature Area */}
            <div className="text-center space-y-1">
              <div className="font-serif italic text-xl text-[#202124]">KRE8ECH Team</div>
              <div className="w-40 h-px bg-[#202124] mx-auto" />
              <p className="text-[10px] font-black uppercase tracking-wider text-[#202124]">
                Authorized Signatory
              </p>
              <p className="text-[10px] text-gray-500">Program Director • KRE8ECH</p>
            </div>

            {/* QR Code Block */}
            <div className="flex sm:justify-end">
              <div className="inline-flex flex-col items-center gap-1 p-2 rounded-xl bg-white border border-gray-200">
                {qrDataUrl ? (
                  <img
                    src={qrDataUrl}
                    alt={`QR code verifying ${studentId}`}
                    className="w-20 h-20 object-contain"
                  />
                ) : (
                  <div className="w-20 h-20 bg-gray-100 rounded-lg animate-pulse" />
                )}
                <span className="text-[9px] font-black tracking-wider uppercase text-[#202124]">
                  Scan to Verify
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
