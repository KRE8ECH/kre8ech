"use client";

import React, { useEffect, useState } from "react";
import {
  CheckCircle2,
  Eye,
  EyeOff,
  FileImage,
  FileText,
  Layers,
  Loader2,
  Power,
  RefreshCw,
  Sliders,
  Trash2,
  Upload,
  XCircle,
  Database
} from "lucide-react";
import {
  CertificateTemplateRecord,
  CertificateType,
  D1StorageTelemetry,
  TemplateFileFormat,
  TemplateOverlayConfig
} from "@/types/certificates";
import {
  cleanupD1StorageAdmin,
  createTemplateAdmin,
  deleteTemplateAdmin,
  fetchTemplateLivePreviewPdfBlobUrl,
  getD1StorageTelemetryAdmin,
  updateTemplateAdmin
} from "@/lib/certificatesApi";

const CERT_TYPES: CertificateType[] = ["Participation", "Completion", "Achievement"];

export function buildDefaultOverlayConfig(format: TemplateFileFormat): TemplateOverlayConfig {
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

interface AdminCertificateTemplatesPanelProps {
  templates: CertificateTemplateRecord[];
  loading: boolean;
  onRefreshTemplates: () => Promise<void>;
  onToast: (message: string) => void;
  onError: (message: string | null) => void;
}

export function AdminCertificateTemplatesPanel({
  templates,
  loading,
  onRefreshTemplates,
  onToast,
  onError
}: AdminCertificateTemplatesPanelProps) {
  // Upload New Template State
  const [tplName, setTplName] = useState("");
  const [fileBase64, setFileBase64] = useState("");
  const [fileName, setFileName] = useState("");
  const [fileFormat, setFileFormat] = useState<TemplateFileFormat>("pdf");
  const [assignedTypes, setAssignedTypes] = useState<CertificateType[]>(["Participation"]);
  const [isActive, setIsActive] = useState(true);
  const [overlayConfig, setOverlayConfig] = useState<TemplateOverlayConfig>(() =>
    buildDefaultOverlayConfig("pdf")
  );
  const [showOverlaySettings, setShowOverlaySettings] = useState(false);
  const [uploading, setUploading] = useState(false);

  // Live Preview State
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [previewLabel, setPreviewLabel] = useState<string>("");
  const [previewLoading, setPreviewLoading] = useState(false);

  // Per-template action states
  const [editingTpl, setEditingTpl] = useState<CertificateTemplateRecord | null>(null);
  const [editOverlay, setEditOverlay] = useState<TemplateOverlayConfig | null>(null);
  const [editName, setEditName] = useState("");
  const [editTypes, setEditTypes] = useState<CertificateType[]>([]);
  const [savingEdit, setSavingEdit] = useState(false);
  const [replacingId, setReplacingId] = useState<string | null>(null);
  const [togglingId, setTogglingId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [telemetry, setTelemetry] = useState<D1StorageTelemetry | null>(null);
  const [cleaningStorage, setCleaningStorage] = useState(false);

  useEffect(() => {
    let active = true;
    getD1StorageTelemetryAdmin()
      .then((data) => {
        if (active) setTelemetry(data);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [templates]);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const setNewPreviewUrl = (next: string | null, label = "") => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setPreviewUrl(next);
    setPreviewLabel(label);
  };

  const handleUploadFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) {
      setFileBase64("");
      setFileName("");
      return;
    }

    const lower = file.name.toLowerCase();
    let detected: TemplateFileFormat | null = null;
    if (file.type === "application/pdf" || lower.endsWith(".pdf")) detected = "pdf";
    else if (file.type === "image/png" || lower.endsWith(".png")) detected = "png";
    else if (
      file.type === "image/jpeg" ||
      file.type === "image/jpg" ||
      lower.endsWith(".jpg") ||
      lower.endsWith(".jpeg")
    ) {
      detected = "jpg";
    }

    if (!detected) {
      onError("Unsupported template file. Upload an A4 landscape PDF, PNG, or JPG.");
      return;
    }
    if (file.size > 3 * 1024 * 1024) {
      onError("Template file must be 3 MB or smaller.");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const res = typeof reader.result === "string" ? reader.result : "";
      setFileBase64(res);
      setFileName(file.name);
      setFileFormat(detected);
      if (!tplName.trim()) {
        setTplName(file.name.replace(/\.[^.]+$/, "").replace(/[_-]+/g, " "));
      }
      setOverlayConfig(buildDefaultOverlayConfig(detected));
      onError(null);
    };
    reader.onerror = () => onError("Failed to read template file.");
    reader.readAsDataURL(file);
  };

  const toggleTypeInList = (
    list: CertificateType[],
    setList: React.Dispatch<React.SetStateAction<CertificateType[]>>,
    type: CertificateType
  ) => {
    setList((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
  };

  const handleUploadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fileBase64) {
      onError("Please choose a PDF, PNG, or JPG certificate template file.");
      return;
    }
    setUploading(true);
    onError(null);
    try {
      const created = await createTemplateAdmin({
        name: tplName.trim(),
        file_base64: fileBase64,
        file_name: fileName,
        assigned_types: assignedTypes,
        is_active: isActive,
        overlay_config: overlayConfig
      });
      onToast(
        `Template "${created.name}" (${created.file_format.toUpperCase()}) saved cleanly via D1 chunked storage.`
      );
      setTplName("");
      setFileBase64("");
      setFileName("");
      setNewPreviewUrl(null, "");
      await onRefreshTemplates();
    } catch (err) {
      onError(err instanceof Error ? err.message : "Failed to upload template.");
    } finally {
      setUploading(false);
    }
  };

  const handlePreviewDraft = async () => {
    if (!fileBase64) {
      onError("Select a PDF, PNG, or JPG template file first to preview it.");
      return;
    }
    setPreviewLoading(true);
    onError(null);
    try {
      const blobUrl = await fetchTemplateLivePreviewPdfBlobUrl({
        file_base64: fileBase64,
        file_name: fileName,
        overlay_config: overlayConfig,
        student_id: "RAHU-K8-2026-127",
        student_name: "Rahul Sharma",
        certificate_title: `${assignedTypes[0] || "Participation"} Certificate`,
        program_name: "AI & Builder Innovation Workshop",
        certificate_type: assignedTypes[0] || "Participation",
        issue_date: new Date().toISOString().split("T")[0]
      });
      setNewPreviewUrl(blobUrl, `Draft Preview — ${tplName || fileName}`);
    } catch (err) {
      onError(err instanceof Error ? err.message : "Failed to preview draft template.");
    } finally {
      setPreviewLoading(false);
    }
  };

  const handlePreviewSavedTemplate = async (
    tpl: CertificateTemplateRecord,
    customOverlay?: TemplateOverlayConfig
  ) => {
    setPreviewLoading(true);
    onError(null);
    try {
      const sampleType = tpl.assigned_types[0] || "Participation";
      const blobUrl = await fetchTemplateLivePreviewPdfBlobUrl({
        template_id: tpl.id,
        overlay_config: customOverlay || tpl.overlay_config,
        student_id: "RAHU-K8-2026-127",
        student_name: "Rahul Sharma",
        certificate_title: `${sampleType} Certificate`,
        program_name: "AI & Builder Innovation Workshop",
        certificate_type: sampleType,
        issue_date: new Date().toISOString().split("T")[0]
      });
      setNewPreviewUrl(blobUrl, `Template Preview — ${tpl.name} (v${tpl.version})`);
    } catch (err) {
      onError(err instanceof Error ? err.message : "Failed to preview template.");
    } finally {
      setPreviewLoading(false);
    }
  };

  const handleToggleActive = async (tpl: CertificateTemplateRecord) => {
    setTogglingId(tpl.id);
    onError(null);
    try {
      const updated = await updateTemplateAdmin({
        id: tpl.id,
        is_active: !tpl.is_active
      });
      onToast(
        `Template "${updated.name}" is now ${updated.is_active ? "Active" : "Inactive"}.`
      );
      await onRefreshTemplates();
    } catch (err) {
      onError(err instanceof Error ? err.message : "Failed to update template status.");
    } finally {
      setTogglingId(null);
    }
  };

  const handleReplaceFile = async (
    tpl: CertificateTemplateRecord,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    if (file.size > 3 * 1024 * 1024) {
      onError("Replacement template file must be 3 MB or smaller.");
      return;
    }

    setReplacingId(tpl.id);
    onError(null);
    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const b64 = typeof reader.result === "string" ? reader.result : "";
        const updated = await updateTemplateAdmin({
          id: tpl.id,
          file_base64: b64,
          file_name: file.name
        });
        onToast(
          `Template "${updated.name}" replaced (now v${updated.version}). Existing issued certificates remain unchanged.`
        );
        await onRefreshTemplates();
        if (editingTpl?.id === tpl.id) {
          setEditingTpl(updated);
          setEditOverlay(updated.overlay_config);
        }
      } catch (err) {
        onError(err instanceof Error ? err.message : "Failed to replace template file.");
      } finally {
        setReplacingId(null);
      }
    };
    reader.onerror = () => {
      setReplacingId(null);
      onError("Failed to read replacement template file.");
    };
    reader.readAsDataURL(file);
  };

  const handleStartEdit = (tpl: CertificateTemplateRecord) => {
    setEditingTpl(tpl);
    setEditName(tpl.name);
    setEditTypes([...tpl.assigned_types]);
    setEditOverlay(JSON.parse(JSON.stringify(tpl.overlay_config)) as TemplateOverlayConfig);
  };

  const handleSaveEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingTpl || !editOverlay) return;
    setSavingEdit(true);
    onError(null);
    try {
      const updated = await updateTemplateAdmin({
        id: editingTpl.id,
        name: editName.trim(),
        assigned_types: editTypes,
        overlay_config: editOverlay
      });
      onToast(`Saved overlay & assignment settings for "${updated.name}".`);
      setEditingTpl(null);
      setEditOverlay(null);
      await onRefreshTemplates();
    } catch (err) {
      onError(err instanceof Error ? err.message : "Failed to save template updates.");
    } finally {
      setSavingEdit(false);
    }
  };

  const handleDelete = async (tpl: CertificateTemplateRecord) => {
    if (tpl.usage_count > 0) {
      onError(
        `Cannot delete "${tpl.name}" because ${tpl.usage_count} issued certificate(s) use it.`
      );
      return;
    }
    if (!confirm(`Delete unused template "${tpl.name}" permanently?`)) return;

    setDeletingId(tpl.id);
    onError(null);
    try {
      await deleteTemplateAdmin(tpl.id);
      onToast(`Template "${tpl.name}" deleted.`);
      if (editingTpl?.id === tpl.id) setEditingTpl(null);
      await onRefreshTemplates();
    } catch (err) {
      onError(err instanceof Error ? err.message : "Failed to delete template.");
    } finally {
      setDeletingId(null);
    }
  };

  const renderOverlayEditor = (
    cfg: TemplateOverlayConfig,
    setCfg: (next: TemplateOverlayConfig) => void
  ) => {
    const fieldKeys: Array<{
      key: "certificateTitle" | "studentName" | "studentId" | "programName" | "issueDate";
      label: string;
    }> = [
      { key: "certificateTitle", label: "Certificate Title" },
      { key: "studentName", label: "Student Full Name" },
      { key: "studentId", label: "Permanent Student ID" },
      { key: "programName", label: "Program / Workshop Name" },
      { key: "issueDate", label: "Issue Date" }
    ];

    return (
      <div className="p-4 rounded-2xl bg-white border border-gray-200 space-y-3">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <span className="text-[11px] font-black uppercase text-[#202124]">
            A4 Landscape Overlay Coordinates (X% Left, Y% Top, Font Size, Color)
          </span>
          <span className="text-[11px] text-gray-500">
            50% X = horizontally centered
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
          {fieldKeys.map(({ key, label }) => {
            const f = cfg[key];
            return (
              <div
                key={key}
                className="p-3 rounded-xl bg-[#FAF9F5] border border-gray-200/70 space-y-2"
              >
                <div className="flex items-center justify-between">
                  <label className="inline-flex items-center gap-1.5 text-xs font-bold text-[#202124]">
                    <input
                      type="checkbox"
                      checked={f.enabled}
                      onChange={(e) =>
                        setCfg({
                          ...cfg,
                          [key]: { ...f, enabled: e.target.checked }
                        })
                      }
                      className="rounded accent-[#202124]"
                    />
                    <span>{label}</span>
                  </label>
                  <input
                    type="color"
                    value={f.color}
                    onChange={(e) =>
                      setCfg({ ...cfg, [key]: { ...f, color: e.target.value } })
                    }
                    className="w-6 h-5 rounded border border-gray-300 cursor-pointer"
                    title="Text Color"
                  />
                </div>
                <div className="grid grid-cols-3 gap-1.5 text-[11px]">
                  <label className="block">
                    <span className="text-gray-500 font-semibold">X %</span>
                    <input
                      type="number"
                      min={2}
                      max={98}
                      step={0.5}
                      value={f.xPct}
                      onChange={(e) =>
                        setCfg({
                          ...cfg,
                          [key]: { ...f, xPct: Number(e.target.value) }
                        })
                      }
                      className="w-full px-2 py-1 rounded-lg border border-gray-200 bg-white font-mono"
                    />
                  </label>
                  <label className="block">
                    <span className="text-gray-500 font-semibold">Y %</span>
                    <input
                      type="number"
                      min={2}
                      max={98}
                      step={0.5}
                      value={f.yPct}
                      onChange={(e) =>
                        setCfg({
                          ...cfg,
                          [key]: { ...f, yPct: Number(e.target.value) }
                        })
                      }
                      className="w-full px-2 py-1 rounded-lg border border-gray-200 bg-white font-mono"
                    />
                  </label>
                  <label className="block">
                    <span className="text-gray-500 font-semibold">Size (pt)</span>
                    <input
                      type="number"
                      min={7}
                      max={64}
                      value={f.fontSize}
                      onChange={(e) =>
                        setCfg({
                          ...cfg,
                          [key]: { ...f, fontSize: Number(e.target.value) }
                        })
                      }
                      className="w-full px-2 py-1 rounded-lg border border-gray-200 bg-white font-mono"
                    />
                  </label>
                </div>
              </div>
            );
          })}

          {/* Auto QR Code Placement */}
          <div className="p-3 rounded-xl bg-[#FAF9F5] border border-gray-200/70 space-y-2">
            <div className="flex items-center justify-between">
              <label className="inline-flex items-center gap-1.5 text-xs font-bold text-[#202124]">
                <input
                  type="checkbox"
                  checked={cfg.qrCode.enabled}
                  onChange={(e) =>
                    setCfg({
                      ...cfg,
                      qrCode: { ...cfg.qrCode, enabled: e.target.checked }
                    })
                  }
                  className="rounded accent-[#202124]"
                />
                <span>Auto Verification QR Code</span>
              </label>
              <label className="inline-flex items-center gap-1 text-[11px] text-gray-600">
                <input
                  type="checkbox"
                  checked={cfg.qrCode.includeLabel}
                  onChange={(e) =>
                    setCfg({
                      ...cfg,
                      qrCode: { ...cfg.qrCode, includeLabel: e.target.checked }
                    })
                  }
                  className="rounded accent-[#202124]"
                />
                <span>Label</span>
              </label>
            </div>
            <div className="grid grid-cols-3 gap-1.5 text-[11px]">
              <label className="block">
                <span className="text-gray-500 font-semibold">X %</span>
                <input
                  type="number"
                  min={6}
                  max={94}
                  step={0.5}
                  value={cfg.qrCode.xPct}
                  onChange={(e) =>
                    setCfg({
                      ...cfg,
                      qrCode: { ...cfg.qrCode, xPct: Number(e.target.value) }
                    })
                  }
                  className="w-full px-2 py-1 rounded-lg border border-gray-200 bg-white font-mono"
                />
              </label>
              <label className="block">
                <span className="text-gray-500 font-semibold">Y %</span>
                <input
                  type="number"
                  min={8}
                  max={92}
                  step={0.5}
                  value={cfg.qrCode.yPct}
                  onChange={(e) =>
                    setCfg({
                      ...cfg,
                      qrCode: { ...cfg.qrCode, yPct: Number(e.target.value) }
                    })
                  }
                  className="w-full px-2 py-1 rounded-lg border border-gray-200 bg-white font-mono"
                />
              </label>
              <label className="block">
                <span className="text-gray-500 font-semibold">QR (pt)</span>
                <input
                  type="number"
                  min={44}
                  max={145}
                  value={cfg.qrCode.sizePt}
                  onChange={(e) =>
                    setCfg({
                      ...cfg,
                      qrCode: { ...cfg.qrCode, sizePt: Number(e.target.value) }
                    })
                  }
                  className="w-full px-2 py-1 rounded-lg border border-gray-200 bg-white font-mono"
                />
              </label>
            </div>
          </div>

          {/* Authorized Signature Area */}
          <div className="p-3 rounded-xl bg-[#FAF9F5] border border-gray-200/70 space-y-2 md:col-span-2">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <label className="inline-flex items-center gap-1.5 text-xs font-bold text-[#202124]">
                <input
                  type="checkbox"
                  checked={cfg.signatureArea.enabled}
                  onChange={(e) =>
                    setCfg({
                      ...cfg,
                      signatureArea: { ...cfg.signatureArea, enabled: e.target.checked }
                    })
                  }
                  className="rounded accent-[#202124]"
                />
                <span>Overlay Authorized Signature Area</span>
              </label>
              <input
                type="color"
                value={cfg.signatureArea.color}
                onChange={(e) =>
                  setCfg({
                    ...cfg,
                    signatureArea: { ...cfg.signatureArea, color: e.target.value }
                  })
                }
                className="w-6 h-5 rounded border border-gray-300 cursor-pointer"
              />
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px]">
              <label className="block col-span-2 sm:col-span-1">
                <span className="text-gray-500 font-semibold">Signer Name</span>
                <input
                  type="text"
                  value={cfg.signatureArea.signerName}
                  onChange={(e) =>
                    setCfg({
                      ...cfg,
                      signatureArea: { ...cfg.signatureArea, signerName: e.target.value }
                    })
                  }
                  className="w-full px-2 py-1 rounded-lg border border-gray-200 bg-white"
                />
              </label>
              <label className="block col-span-2 sm:col-span-1">
                <span className="text-gray-500 font-semibold">Designation</span>
                <input
                  type="text"
                  value={cfg.signatureArea.signerTitle}
                  onChange={(e) =>
                    setCfg({
                      ...cfg,
                      signatureArea: { ...cfg.signatureArea, signerTitle: e.target.value }
                    })
                  }
                  className="w-full px-2 py-1 rounded-lg border border-gray-200 bg-white"
                />
              </label>
              <label className="block">
                <span className="text-gray-500 font-semibold">X %</span>
                <input
                  type="number"
                  min={10}
                  max={90}
                  step={0.5}
                  value={cfg.signatureArea.xPct}
                  onChange={(e) =>
                    setCfg({
                      ...cfg,
                      signatureArea: {
                        ...cfg.signatureArea,
                        xPct: Number(e.target.value)
                      }
                    })
                  }
                  className="w-full px-2 py-1 rounded-lg border border-gray-200 bg-white font-mono"
                />
              </label>
              <label className="block">
                <span className="text-gray-500 font-semibold">Y %</span>
                <input
                  type="number"
                  min={10}
                  max={92}
                  step={0.5}
                  value={cfg.signatureArea.yPct}
                  onChange={(e) =>
                    setCfg({
                      ...cfg,
                      signatureArea: {
                        ...cfg.signatureArea,
                        yPct: Number(e.target.value)
                      }
                    })
                  }
                  className="w-full px-2 py-1 rounded-lg border border-gray-200 bg-white font-mono"
                />
              </label>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const handleCleanupStorage = async () => {
    setCleaningStorage(true);
    onError(null);
    try {
      const res = await cleanupD1StorageAdmin();
      setTelemetry(res.telemetry);
      onToast(
        res.cleaned.reclaimed_objects > 0
          ? `Cleaned ${res.cleaned.reclaimed_objects} unused asset(s), reclaiming ${Math.round(
              res.cleaned.reclaimed_bytes / 1024
            )} KB in D1.`
          : "All stored D1 template versions are currently active or referenced."
      );
    } catch (err) {
      onError(err instanceof Error ? err.message : "Failed to clean up D1 storage.");
    } finally {
      setCleaningStorage(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Zero-Cost D1 Storage Telemetry & Cleanup Strip */}
      {telemetry && (
        <div className="bg-[#FAF9F5] rounded-3xl border border-gray-200/80 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="flex items-center gap-2 flex-wrap">
              <Database className="w-4 h-4 text-[#F6C900]" />
              <span className="text-xs font-black text-[#202124] uppercase">
                Cloudflare D1 Chunked Storage ($0 Free Tier)
              </span>
              <span className="px-2 py-0.5 rounded-full bg-white border border-gray-200 text-[10px] font-mono font-bold text-[#202124]">
                {(telemetry.total_estimated_bytes / (1024 * 1024)).toFixed(2)} MB / 500 MB (
                {telemetry.quota_used_percent}%)
              </span>
            </div>
            <p className="text-[11px] text-gray-600">
              {telemetry.total_templates} template(s) across {telemetry.total_template_versions}{" "}
              immutable version(s) • {telemetry.total_certificates} certificate(s) •{" "}
              {telemetry.total_binary_chunks} BLOB chunk(s) (&le; 750 KB/row)
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0 flex-wrap">
            {telemetry.reclaimable_objects > 0 && (
              <span className="text-[11px] font-bold text-amber-900 bg-amber-50 border border-amber-200 px-2.5 py-1 rounded-full">
                {telemetry.reclaimable_objects} reclaimable ({Math.round(telemetry.reclaimable_bytes / 1024)} KB)
              </span>
            )}
            <button
              type="button"
              onClick={handleCleanupStorage}
              disabled={cleaningStorage}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-gray-200 hover:bg-gray-100 text-[11px] font-bold text-[#202124]"
            >
              <RefreshCw className={`w-3 h-3 ${cleaningStorage ? "animate-spin" : ""}`} />
              <span>{cleaningStorage ? "Cleaning..." : "Clean Unused Versions"}</span>
            </button>
          </div>
        </div>
      )}

      {/* Upload New Designer Template Card */}
      <div className="bg-white rounded-3xl border border-gray-200/80 p-5 sm:p-6 shadow-xs space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="text-base font-black text-[#202124] flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#F6C900]" />
              <span>Certificate Templates — Upload &amp; Configure</span>
            </h3>
            <p className="text-xs text-gray-500 mt-0.5">
              Upload A4 landscape PDF, PNG, or JPG artwork from your graphic designer. Student details and verification QR codes are automatically overlaid without altering previously issued certificates.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onRefreshTemplates()}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gray-100 hover:bg-gray-200 text-xs font-bold text-[#202124] self-start sm:self-auto"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
            <span>Refresh Templates</span>
          </button>
        </div>

        <form onSubmit={handleUploadSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-600 mb-1">
                Template Name
              </label>
              <input
                type="text"
                required
                value={tplName}
                onChange={(e) => setTplName(e.target.value)}
                placeholder="e.g. 2026 Buildathon Gold Edition"
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs font-semibold focus:outline-none focus:border-[#202124]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-600 mb-1">
                Designer File (A4 Landscape PDF / PNG / JPG, max 3 MB)
              </label>
              <div className="flex items-center gap-2 flex-wrap">
                <input
                  type="file"
                  accept="application/pdf,.pdf,image/png,.png,image/jpeg,.jpg,.jpeg"
                  onChange={handleUploadFileChange}
                  className="text-xs text-gray-700 file:mr-3 file:py-2 file:px-3.5 file:rounded-full file:border-0 file:text-xs file:font-bold file:bg-[#F6C900] file:text-[#202124] hover:file:bg-[#E5BA00]"
                />
                {fileName && (
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700">
                    {fileFormat === "pdf" ? (
                      <FileText className="w-3.5 h-3.5" />
                    ) : (
                      <FileImage className="w-3.5 h-3.5" />
                    )}
                    <span>
                      {fileName} ({fileFormat.toUpperCase()})
                    </span>
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-[#FAF9F5] border border-gray-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-1.5">
              <span className="text-[11px] font-black uppercase text-gray-500 block">
                Assign to Certificate Types
              </span>
              <div className="flex flex-wrap gap-2">
                {CERT_TYPES.map((type) => {
                  const checked = assignedTypes.includes(type);
                  return (
                    <button
                      key={type}
                      type="button"
                      onClick={() => toggleTypeInList(assignedTypes, setAssignedTypes, type)}
                      className={`px-3 py-1 rounded-full text-xs font-bold border transition-all ${
                        checked
                          ? "bg-[#202124] text-[#F6C900] border-[#202124]"
                          : "bg-white text-gray-700 border-gray-200 hover:bg-gray-50"
                      }`}
                    >
                      {checked ? `✓ ${type}` : type}
                    </button>
                  );
                })}
              </div>
            </div>

            <label className="inline-flex items-center gap-2 text-xs font-bold text-[#202124] cursor-pointer">
              <input
                type="checkbox"
                checked={isActive}
                onChange={(e) => setIsActive(e.target.checked)}
                className="rounded accent-[#202124]"
              />
              <span>Set as Active Template for Selected Types</span>
            </label>
          </div>

          <div className="flex items-center gap-2.5 flex-wrap">
            <button
              type="button"
              onClick={() => setShowOverlaySettings((s) => !s)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-gray-100 hover:bg-gray-200 text-xs font-bold text-[#202124]"
            >
              <Sliders className="w-3.5 h-3.5" />
              <span>
                {showOverlaySettings ? "Hide Overlay Positions" : "Customize Field & QR Positions"}
              </span>
            </button>

            <button
              type="button"
              onClick={handlePreviewDraft}
              disabled={!fileBase64 || previewLoading}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-gray-300 hover:bg-gray-50 disabled:opacity-50 text-xs font-bold text-[#202124]"
            >
              {previewLoading ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Eye className="w-3.5 h-3.5 text-amber-600" />
              )}
              <span>Preview Overlay + QR</span>
            </button>

            <button
              type="submit"
              disabled={uploading || !fileBase64}
              className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-[#F6C900] hover:bg-[#E5BA00] disabled:opacity-60 text-[#202124] text-xs font-black shadow-xs"
            >
              {uploading ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>Uploading Template...</span>
                </>
              ) : (
                <>
                  <Upload className="w-3.5 h-3.5" />
                  <span>Save Certificate Template</span>
                </>
              )}
            </button>
          </div>

          {showOverlaySettings && renderOverlayEditor(overlayConfig, setOverlayConfig)}
        </form>
      </div>

      {/* Live PDF Overlay Preview Panel */}
      {previewUrl && (
        <div className="bg-white rounded-3xl border border-gray-200/80 p-5 sm:p-6 shadow-xs space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-black uppercase text-[#202124]">
              {previewLabel}
            </span>
            <button
              type="button"
              onClick={() => setNewPreviewUrl(null, "")}
              className="inline-flex items-center gap-1 text-xs font-bold text-gray-500 hover:text-[#202124]"
            >
              <EyeOff className="w-3.5 h-3.5" />
              <span>Close Preview</span>
            </button>
          </div>
          <iframe
            src={previewUrl}
            title={previewLabel || "Certificate Template Live Preview"}
            className="w-full h-[540px] rounded-2xl border border-gray-200 bg-white"
          />
        </div>
      )}

      {/* Existing Uploaded Templates Directory */}
      <div className="bg-white rounded-3xl border border-gray-200/80 p-5 sm:p-6 shadow-xs space-y-4">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div>
            <h3 className="text-base font-black text-[#202124]">
              Managed Certificate Templates ({templates.length})
            </h3>
            <p className="text-xs text-gray-500">
              Only inactive templates with 0 issued certificates can be deleted. Replacing a template leaves previously issued certificates untouched.
            </p>
          </div>
        </div>

        {templates.length === 0 ? (
          <div className="p-6 rounded-2xl border border-dashed border-gray-200 bg-[#FAF9F5] text-center space-y-1.5">
            <Layers className="w-8 h-8 text-gray-300 mx-auto" />
            <p className="text-xs font-bold text-[#202124]">No custom designer templates uploaded yet</p>
            <p className="text-[11px] text-gray-500">
              Upload your designer&apos;s A4 landscape PDF, PNG, or JPG above and assign it to Participation, Completion, or Achievement certificates.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {templates.map((tpl) => (
              <div
                key={tpl.id}
                className={`p-4 rounded-2xl border space-y-3 ${
                  tpl.is_active
                    ? "bg-[#FAF9F5] border-[#F6C900]/70"
                    : "bg-gray-50/70 border-gray-200"
                }`}
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-sm font-black text-[#202124]">{tpl.name}</span>
                      <span className="px-2 py-0.5 rounded-full bg-white border border-gray-200 text-[10px] font-mono font-bold text-gray-700 uppercase">
                        {tpl.file_format} • v{tpl.version} • D1 CHUNKS
                      </span>
                      {tpl.is_active ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] font-bold">
                          <CheckCircle2 className="w-3 h-3" />
                          Active
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-gray-200 text-gray-700 text-[10px] font-bold">
                          <XCircle className="w-3 h-3" />
                          Inactive
                        </span>
                      )}
                      <span className="px-2 py-0.5 rounded-full bg-white border border-gray-200 text-[10px] font-bold text-gray-600">
                        Used by {tpl.usage_count} cert{tpl.usage_count === 1 ? "" : "s"}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5 flex-wrap text-[11px] text-gray-500">
                      <span>Assigned:</span>
                      {tpl.assigned_types.length === 0 ? (
                        <span className="italic text-gray-400">None</span>
                      ) : (
                        tpl.assigned_types.map((t) => (
                          <span
                            key={t}
                            className="px-2 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-900 font-bold text-[10px]"
                          >
                            {t}
                          </span>
                        ))
                      )}
                      <span className="font-mono text-gray-400 ml-1">
                        • {tpl.file_name} ({Math.round(tpl.size_bytes / 1024)} KB)
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 flex-wrap shrink-0">
                    <button
                      type="button"
                      onClick={() => handlePreviewSavedTemplate(tpl)}
                      disabled={previewLoading}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white border border-gray-200 hover:bg-gray-100 text-[11px] font-bold text-[#202124]"
                    >
                      <Eye className="w-3 h-3 text-amber-600" />
                      <span>Preview</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleToggleActive(tpl)}
                      disabled={togglingId === tpl.id}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white border border-gray-200 hover:bg-gray-100 text-[11px] font-bold text-[#202124]"
                    >
                      <Power className="w-3 h-3 text-emerald-600" />
                      <span>{tpl.is_active ? "Deactivate" : "Activate"}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        editingTpl?.id === tpl.id ? setEditingTpl(null) : handleStartEdit(tpl)
                      }
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white border border-gray-200 hover:bg-gray-100 text-[11px] font-bold text-[#202124]"
                    >
                      <Sliders className="w-3 h-3" />
                      <span>{editingTpl?.id === tpl.id ? "Close Edit" : "Edit & Assign"}</span>
                    </button>

                    <label className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#202124] hover:bg-black text-white text-[11px] font-bold cursor-pointer">
                      <Upload className="w-3 h-3 text-[#F6C900]" />
                      <span>{replacingId === tpl.id ? "Replacing..." : "Replace"}</span>
                      <input
                        type="file"
                        accept="application/pdf,.pdf,image/png,.png,image/jpeg,.jpg,.jpeg"
                        onChange={(e) => handleReplaceFile(tpl, e)}
                        className="hidden"
                      />
                    </label>

                    <button
                      type="button"
                      onClick={() => handleDelete(tpl)}
                      disabled={tpl.usage_count > 0 || deletingId === tpl.id}
                      title={
                        tpl.usage_count > 0
                          ? `In use by ${tpl.usage_count} certificate(s)`
                          : "Delete unused template"
                      }
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-rose-50 hover:bg-rose-100 disabled:opacity-40 disabled:cursor-not-allowed border border-rose-200 text-rose-800 text-[11px] font-bold"
                    >
                      <Trash2 className="w-3 h-3" />
                      <span>Delete</span>
                    </button>
                  </div>
                </div>

                {/* Inline Edit Overlay & Assignment Drawer */}
                {editingTpl?.id === tpl.id && editOverlay && (
                  <form
                    onSubmit={handleSaveEdit}
                    className="pt-3 border-t border-gray-200 space-y-3"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-bold text-gray-600 mb-1">
                          Template Name
                        </label>
                        <input
                          type="text"
                          required
                          value={editName}
                          onChange={(e) => setEditName(e.target.value)}
                          className="w-full px-3 py-2 rounded-xl border border-gray-200 bg-white text-xs font-semibold"
                        />
                      </div>
                      <div>
                        <span className="block text-[11px] font-bold text-gray-600 mb-1">
                          Assigned Certificate Types
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {CERT_TYPES.map((type) => {
                            const checked = editTypes.includes(type);
                            return (
                              <button
                                key={type}
                                type="button"
                                onClick={() => toggleTypeInList(editTypes, setEditTypes, type)}
                                className={`px-3 py-1 rounded-full text-xs font-bold border ${
                                  checked
                                    ? "bg-[#202124] text-[#F6C900] border-[#202124]"
                                    : "bg-white text-gray-700 border-gray-200"
                                }`}
                              >
                                {checked ? `✓ ${type}` : type}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    {renderOverlayEditor(editOverlay, setEditOverlay)}

                    <div className="flex items-center gap-2 flex-wrap">
                      <button
                        type="button"
                        onClick={() => handlePreviewSavedTemplate(tpl, editOverlay)}
                        disabled={previewLoading}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-gray-300 hover:bg-gray-50 text-xs font-bold text-[#202124]"
                      >
                        <Eye className="w-3.5 h-3.5 text-amber-600" />
                        <span>Preview Updated Positions</span>
                      </button>

                      <button
                        type="submit"
                        disabled={savingEdit}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F6C900] hover:bg-[#E5BA00] text-[#202124] text-xs font-black"
                      >
                        {savingEdit ? "Saving..." : "Save Template Changes"}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
