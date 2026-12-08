"use client";

import React, { useState } from "react";
import { Monitor, Tablet, Smartphone, RotateCw, ShieldCheck } from "lucide-react";

interface SandboxedPreviewPaneProps {
  srcDoc: string;
  title?: string;
  previewRevision?: number;
  onRefresh?: () => void;
  minHeightClass?: string;
}

type ViewportMode = "desktop" | "tablet" | "mobile";

export function SandboxedPreviewPane({
  srcDoc,
  title = "Live Preview",
  previewRevision = 0,
  onRefresh,
  minHeightClass = "h-[360px] lg:h-[460px]"
}: SandboxedPreviewPaneProps) {
  const [viewport, setViewport] = useState<ViewportMode>("desktop");

  const frameWidthClass =
    viewport === "mobile"
      ? "w-[375px] max-w-full border-x border-gray-200 shadow-md"
      : viewport === "tablet"
      ? "w-[768px] max-w-full border-x border-gray-200 shadow-sm"
      : "w-full";

  return (
    <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden flex flex-col shadow-xs">
      {/* Browser Bar */}
      <div className="px-3.5 py-2.5 bg-[#FAF9F5] border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-full bg-gray-300" />
            <span className="w-2.5 h-2.5 rounded-full bg-gray-300" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#F6C900]" />
          </div>
          <span className="text-xs font-bold text-[#202124] truncate">{title}</span>
          <span
            className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold"
            title="Isolated sandboxed preview iframe"
          >
            <ShieldCheck className="w-3 h-3" />
            Sandboxed
          </span>
        </div>

        {/* Viewport Toggle & Refresh */}
        <div className="flex items-center gap-1.5">
          <div
            role="group"
            aria-label="Preview viewport width"
            className="inline-flex items-center bg-white border border-gray-200 rounded-full p-0.5"
          >
            <button
              type="button"
              onClick={() => setViewport("desktop")}
              aria-label="Desktop width"
              title="Desktop full width"
              className={`p-1.5 rounded-full transition-colors ${
                viewport === "desktop"
                  ? "bg-[#202124] text-[#F6C900]"
                  : "text-gray-500 hover:text-[#202124]"
              }`}
            >
              <Monitor className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setViewport("tablet")}
              aria-label="Tablet width (768px)"
              title="Tablet (768px)"
              className={`p-1.5 rounded-full transition-colors ${
                viewport === "tablet"
                  ? "bg-[#202124] text-[#F6C900]"
                  : "text-gray-500 hover:text-[#202124]"
              }`}
            >
              <Tablet className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setViewport("mobile")}
              aria-label="Mobile width (375px)"
              title="Mobile (375px)"
              className={`p-1.5 rounded-full transition-colors ${
                viewport === "mobile"
                  ? "bg-[#202124] text-[#F6C900]"
                  : "text-gray-500 hover:text-[#202124]"
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" />
            </button>
          </div>

          {onRefresh && (
            <button
              type="button"
              onClick={onRefresh}
              className="p-1.5 rounded-full bg-white border border-gray-200 text-gray-600 hover:text-[#202124] hover:bg-gray-50 transition-colors"
              aria-label="Refresh preview"
              title="Refresh sandboxed preview"
            >
              <RotateCw className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Sandboxed Viewport Area */}
      <div className={`bg-gray-100/80 flex justify-center overflow-x-auto ${minHeightClass}`}>
        <iframe
          key={previewRevision}
          title={title}
          sandbox="allow-forms allow-popups"
          srcDoc={srcDoc}
          className={`h-full bg-white transition-all duration-200 ${frameWidthClass}`}
        />
      </div>
    </div>
  );
}
