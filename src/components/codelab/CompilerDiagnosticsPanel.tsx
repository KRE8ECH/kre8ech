"use client";

import React, { useState } from "react";
import { AlertTriangle, ChevronDown, ChevronRight, FileWarning } from "lucide-react";
import { ParsedCompilerReport } from "@/lib/codelab/cCompilerExplainer";

interface CompilerDiagnosticsPanelProps {
  report: ParsedCompilerReport;
  variant?: "terminal" | "tab";
  onJumpToDiagnosticsTab?: () => void;
}

export function CompilerDiagnosticsPanel({
  report,
  variant = "tab",
  onJumpToDiagnosticsTab
}: CompilerDiagnosticsPanelProps) {
  const [showRawGcc, setShowRawGcc] = useState<boolean>(false);

  const isTerminal = variant === "terminal";

  return (
    <div className={isTerminal ? "space-y-2.5" : "space-y-3.5"}>
      {/* Explained Error / Warning Cards */}
      {report.diagnostics.map((diag, idx) => {
        const isWarn = diag.severity === "warning";

        return (
          <div
            key={`${diag.id}-${idx}`}
            className={`rounded-2xl border p-3.5 space-y-2.5 ${
              isTerminal
                ? isWarn
                  ? "bg-amber-950/35 border-amber-500/40 text-amber-100"
                  : "bg-rose-950/50 border-rose-600/50 text-rose-100"
                : isWarn
                ? "bg-amber-50/80 border-amber-200 text-[#202124]"
                : "bg-rose-50/80 border-rose-200 text-[#202124]"
            }`}
          >
            {/* Header Row: ERROR / WARNING + Title + Line Number */}
            <div className="flex items-start justify-between gap-2 flex-wrap">
              <div className="flex items-center gap-2 flex-wrap">
                <span
                  className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-black uppercase ${
                    isWarn
                      ? "bg-[#F6C900] text-[#202124]"
                      : "bg-rose-600 text-white"
                  }`}
                >
                  {isWarn ? (
                    <AlertTriangle className="w-3 h-3" />
                  ) : (
                    <FileWarning className="w-3 h-3" />
                  )}
                  <span>{isWarn ? "WARNING" : "ERROR"}</span>
                </span>
                <span className="text-xs sm:text-sm font-extrabold">
                  {diag.title}
                </span>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {diag.line !== null && (
                  <span
                    className={`px-2 py-0.5 rounded-full text-[11px] font-mono font-bold ${
                      isTerminal
                        ? "bg-[#202124] text-[#F6C900] border border-gray-700"
                        : "bg-[#202124] text-[#F6C900]"
                    }`}
                  >
                    Line {diag.line}
                    {diag.column ? `:${diag.column}` : ""}
                  </span>
                )}
                {isTerminal && onJumpToDiagnosticsTab && (
                  <button
                    type="button"
                    onClick={onJumpToDiagnosticsTab}
                    className="text-[10px] font-bold underline opacity-85 hover:opacity-100"
                  >
                    Details Tab
                  </button>
                )}
              </div>
            </div>

            {/* Simple Beginner Explanation & Likely Mistake */}
            <div className="space-y-1 text-xs leading-relaxed">
              <p>
                <span className="font-bold">Explanation: </span>
                {diag.explanation}
              </p>
              <p className={isTerminal ? "text-gray-300" : "text-gray-600"}>
                <span className="font-bold">Likely mistake: </span>
                {diag.likelyMistake}
              </p>
            </div>

            {/* Small Side-by-Side Incorrect vs Correct Example (When Applicable) */}
            {diag.incorrectExample && diag.correctExample && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-0.5 text-[11px] font-mono">
                <div
                  className={`p-2.5 rounded-xl border ${
                    isTerminal
                      ? "bg-[#121316]/90 border-rose-800/50"
                      : "bg-white border-rose-200"
                  }`}
                >
                  <span
                    className={`block font-sans text-[10px] font-black uppercase mb-1 ${
                      isTerminal ? "text-rose-300" : "text-rose-700"
                    }`}
                  >
                    Example Incorrect
                  </span>
                  <pre className="whitespace-pre-wrap leading-relaxed">
                    {diag.incorrectExample}
                  </pre>
                </div>
                <div
                  className={`p-2.5 rounded-xl border ${
                    isTerminal
                      ? "bg-[#121316]/90 border-emerald-700/50"
                      : "bg-white border-emerald-200"
                  }`}
                >
                  <span
                    className={`block font-sans text-[10px] font-black uppercase mb-1 ${
                      isTerminal ? "text-emerald-300" : "text-emerald-700"
                    }`}
                  >
                    Example Correct
                  </span>
                  <pre className="whitespace-pre-wrap leading-relaxed">
                    {diag.correctExample}
                  </pre>
                </div>
              </div>
            )}
          </div>
        );
      })}

      {/* Collapsible Original GCC Compiler Output (Never Hidden!) */}
      <div
        className={`rounded-2xl border overflow-hidden ${
          isTerminal
            ? "border-gray-700/80 bg-[#181A1F]"
            : "border-gray-200 bg-gray-50"
        }`}
      >
        <button
          type="button"
          onClick={() => setShowRawGcc((v) => !v)}
          className={`w-full px-3.5 py-2 flex items-center justify-between text-xs font-bold transition-colors ${
            isTerminal
              ? "text-gray-300 hover:bg-gray-800/70"
              : "text-[#202124] hover:bg-gray-100"
          }`}
        >
          <span>Original GCC Compiler Output</span>
          <span className="inline-flex items-center gap-1 text-[11px] opacity-80">
            <span>{showRawGcc ? "Hide" : "Show"}</span>
            {showRawGcc ? (
              <ChevronDown className="w-3.5 h-3.5" />
            ) : (
              <ChevronRight className="w-3.5 h-3.5" />
            )}
          </span>
        </button>

        {showRawGcc && (
          <pre
            className={`px-3.5 py-3 border-t text-xs font-mono whitespace-pre-wrap overflow-x-auto leading-relaxed ${
              isTerminal
                ? "border-gray-800 bg-[#0F1013] text-gray-200"
                : "border-gray-200 bg-[#121316] text-gray-100"
            }`}
          >
            {report.rawOutput}
          </pre>
        )}
      </div>
    </div>
  );
}
