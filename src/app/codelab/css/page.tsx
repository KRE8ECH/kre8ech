"use client";

import React, { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  Palette,
  Play,
  RotateCcw,
  Save,
  CheckCircle2,
  Circle,
  Lightbulb,
  Eye,
  EyeOff,
  ChevronRight,
  Zap
} from "lucide-react";
import { CodeLabSubnav } from "@/components/codelab/CodeLabSubnav";
import { CodeEditorPane } from "@/components/codelab/CodeEditorPane";
import { SandboxedPreviewPane } from "@/components/codelab/SandboxedPreviewPane";
import { DifficultyBadge } from "@/components/codelab/DifficultyBadge";
import { cssExercises } from "@/data/codelab/cssExercises";
import { CSSExercise, CodeLabProgress } from "@/types/codelab";
import {
  clearExerciseSavedCode,
  getActiveStudentProfile,
  getCodeLabProgress,
  recordExerciseAttempt,
  saveExerciseWorkspaceCode,
  touchExerciseOpened
} from "@/lib/codelab/storage";
import { CheckpointResult, evaluateWebCheckpoints } from "@/lib/codelab/validators";

type EditorPanelMode = "css" | "html" | "split";

const buildCssPreviewDocument = (htmlMarkup: string, cssRules: string) => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<style>
  body { margin: 0; padding: 12px; background: #FFFFFF; color: #202124; }
  ${cssRules}
</style>
</head>
<body>
${htmlMarkup}
</body>
</html>`;

function CSSPracticeWorkspace() {
  const searchParams = useSearchParams();
  const initialExParam = searchParams.get("ex");

  const [selectedId, setSelectedId] = useState<string>(() => {
    const found = cssExercises.find((e) => e.id === initialExParam);
    return found ? found.id : cssExercises[0].id;
  });

  const activeExercise: CSSExercise = useMemo(
    () => cssExercises.find((e) => e.id === selectedId) || cssExercises[0],
    [selectedId]
  );

  const [htmlCode, setHtmlCode] = useState<string>(activeExercise.starterHtml);
  const [cssCode, setCssCode] = useState<string>(activeExercise.starterCss);
  const [panelMode, setPanelMode] = useState<EditorPanelMode>("css");
  const [autoPreview, setAutoPreview] = useState<boolean>(true);
  const [previewDoc, setPreviewDoc] = useState<string>(() =>
    buildCssPreviewDocument(activeExercise.starterHtml, activeExercise.starterCss)
  );
  const [previewRevision, setPreviewRevision] = useState<number>(0);

  const [checkpoints, setCheckpoints] = useState<CheckpointResult[]>([]);
  const [showHint, setShowHint] = useState<boolean>(false);
  const [showSolution, setShowSolution] = useState<boolean>(false);
  const [progress, setProgress] = useState<CodeLabProgress | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    if (initialExParam && cssExercises.some((e) => e.id === initialExParam)) {
      setSelectedId(initialExParam);
    }
  }, [initialExParam]);

  useEffect(() => {
    const curr = getCodeLabProgress();
    const saved = curr.savedCode[activeExercise.id];
    const startHtml = saved?.html ?? activeExercise.starterHtml;
    const startCss = saved?.css ?? activeExercise.starterCss;

    setHtmlCode(startHtml);
    setCssCode(startCss);
    setPreviewDoc(buildCssPreviewDocument(startHtml, startCss));
    setPreviewRevision((r) => r + 1);
    setShowHint(false);
    setShowSolution(false);
    setCheckpoints(
      evaluateWebCheckpoints(startHtml, startCss, activeExercise.checkpoints)
    );

    const updated = touchExerciseOpened({
      id: activeExercise.id,
      track: "css",
      title: activeExercise.title,
      topic: activeExercise.topic
    });
    setProgress(updated);
  }, [activeExercise]);

  // Immediate live preview when autoPreview is enabled
  useEffect(() => {
    if (!autoPreview) return;
    const timer = setTimeout(() => {
      setPreviewDoc(buildCssPreviewDocument(htmlCode, cssCode));
      setCheckpoints(
        evaluateWebCheckpoints(htmlCode, cssCode, activeExercise.checkpoints)
      );
    }, 250);
    return () => clearTimeout(timer);
  }, [htmlCode, cssCode, autoPreview, activeExercise.checkpoints]);

  const showToast = (msg: string) => {
    setNotice(msg);
    setTimeout(() => {
      setNotice((c) => (c === msg ? null : c));
    }, 2600);
  };

  const handleHtmlChange = (nextHtml: string) => {
    setHtmlCode(nextHtml);
    saveExerciseWorkspaceCode(activeExercise.id, {
      html: nextHtml,
      css: cssCode
    });
  };

  const handleCssChange = (nextCss: string) => {
    setCssCode(nextCss);
    saveExerciseWorkspaceCode(activeExercise.id, {
      html: htmlCode,
      css: nextCss
    });
  };

  const handleRunPreview = () => {
    setPreviewDoc(buildCssPreviewDocument(htmlCode, cssCode));
    setPreviewRevision((r) => r + 1);
    saveExerciseWorkspaceCode(activeExercise.id, {
      html: htmlCode,
      css: cssCode
    });

    const evaluated = evaluateWebCheckpoints(
      htmlCode,
      cssCode,
      activeExercise.checkpoints
    );
    setCheckpoints(evaluated);

    const passedCount = evaluated.filter((c) => c.passed).length;
    const allPassed = evaluated.length > 0 && passedCount === evaluated.length;

    const isAuth = getActiveStudentProfile().isAuthenticated;
    const updated = isAuth
      ? recordExerciseAttempt({
          id: activeExercise.id,
          track: "css",
          title: activeExercise.title,
          topic: activeExercise.topic,
          difficulty: activeExercise.difficulty,
          passed: allPassed,
          passedTests: passedCount,
          totalTests: evaluated.length
        })
      : getCodeLabProgress();
    setProgress(updated);

    if (allPassed) {
      showToast(
        isAuth
          ? "All CSS checkpoints verified! Exercise marked Solved."
          : "All checkpoints passed! Sign in to save this as Solved."
      );
    } else {
      showToast(`Preview updated (${passedCount}/${evaluated.length} requirements met).`);
    }
  };

  const handleReset = () => {
    setHtmlCode(activeExercise.starterHtml);
    setCssCode(activeExercise.starterCss);
    setPreviewDoc(
      buildCssPreviewDocument(activeExercise.starterHtml, activeExercise.starterCss)
    );
    setPreviewRevision((r) => r + 1);
    setCheckpoints(
      evaluateWebCheckpoints(
        activeExercise.starterHtml,
        activeExercise.starterCss,
        activeExercise.checkpoints
      )
    );
    const updated = clearExerciseSavedCode(activeExercise.id);
    setProgress(updated);
    showToast("Reset HTML and CSS panels to starter code.");
  };

  const handleSave = () => {
    if (!getActiveStudentProfile().isAuthenticated) {
      showToast("Sign in or register to save progress in My Progress.");
      return;
    }
    const updated = saveExerciseWorkspaceCode(activeExercise.id, {
      html: htmlCode,
      css: cssCode
    });
    setProgress(updated);
    showToast("CSS & HTML workspace saved to your student account.");
  };

  const completedMap = progress?.completedExercises || {};
  const completedCount = cssExercises.filter((e) => Boolean(completedMap[e.id])).length;

  return (
    <div className="pb-20">
      <CodeLabSubnav />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 space-y-5">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-gray-100">
          <div className="space-y-1">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 border border-amber-200/70 text-amber-900 text-xs font-bold">
                <Palette className="w-3.5 h-3.5 text-amber-700" />
                CSS Visual Styling Lab
              </span>
              <span className="text-xs font-bold text-gray-500">
                {completedCount} / {cssExercises.length} Completed
              </span>
              <DifficultyBadge difficulty={activeExercise.difficulty} />
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-[#202124]">
              {activeExercise.order}. {activeExercise.title}
            </h1>
          </div>

          {notice && (
            <span className="px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold self-start md:self-auto">
              {notice}
            </span>
          )}
        </div>

        {/* Exercise Selector Strip */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {cssExercises.map((ex) => {
            const active = ex.id === activeExercise.id;
            const done = Boolean(completedMap[ex.id]);
            return (
              <button
                key={ex.id}
                type="button"
                onClick={() => setSelectedId(ex.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl border text-xs font-bold whitespace-nowrap transition-all ${
                  active
                    ? "bg-[#202124] text-white border-[#202124] shadow-xs"
                    : "bg-white text-gray-700 border-gray-200 hover:bg-gray-50"
                }`}
              >
                {done ? (
                  <CheckCircle2
                    className={`w-3.5 h-3.5 ${active ? "text-[#F6C900]" : "text-emerald-600"}`}
                  />
                ) : (
                  <ChevronRight className="w-3.5 h-3.5 opacity-60" />
                )}
                <span>
                  {ex.order}. {ex.topic}
                </span>
              </button>
            );
          })}
        </div>

        {/* Instructions + Checkpoints */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-7 bg-[#FAF9F5] rounded-3xl p-5 border border-gray-200/70 space-y-3">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <h2 className="text-xs font-black uppercase tracking-wider text-gray-500">
                Design Goal &amp; Instructions
              </h2>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowHint((v) => !v)}
                  className="inline-flex items-center gap-1 text-xs font-bold text-amber-800 hover:underline"
                >
                  <Lightbulb className="w-3.5 h-3.5" />
                  <span>{showHint ? "Hide Hints" : "Hints"}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowSolution((v) => !v)}
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#202124] hover:underline"
                >
                  {showSolution ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  <span>{showSolution ? "Hide CSS Solution" : "Reference CSS"}</span>
                </button>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-gray-700">
              {activeExercise.shortDescription}
            </p>

            <ul className="space-y-1.5 text-xs text-gray-700">
              {activeExercise.instructions.map((step, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="w-5 h-5 rounded-full bg-white border border-gray-200 text-[10px] font-black flex items-center justify-center shrink-0 text-[#202124]">
                    {i + 1}
                  </span>
                  <span className="pt-0.5">{step}</span>
                </li>
              ))}
            </ul>

            {showHint && (
              <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200/80 space-y-1 text-xs text-amber-950">
                {activeExercise.hints.map((h, i) => (
                  <p key={i}>• {h}</p>
                ))}
              </div>
            )}

            {showSolution && (
              <div className="space-y-2 pt-1">
                <pre className="p-3.5 rounded-2xl bg-[#121316] text-gray-100 text-xs font-mono overflow-x-auto">
                  {activeExercise.sampleSolutionCss}
                </pre>
                <button
                  type="button"
                  onClick={() => {
                    handleCssChange(activeExercise.sampleSolutionCss);
                    showToast("Loaded sample CSS rules into editor.");
                  }}
                  className="px-3.5 py-1.5 rounded-full bg-white border border-gray-200 text-xs font-bold text-[#202124] hover:bg-gray-50"
                >
                  Apply Reference CSS
                </button>
              </div>
            )}
          </div>

          <div className="lg:col-span-5 bg-white rounded-3xl p-5 border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.04)] space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-xs font-black uppercase tracking-wider text-gray-500">
                Style Checkpoints
              </h2>
              {completedMap[activeExercise.id] ? (
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] font-bold">
                  Completed
                </span>
              ) : (
                <span className="px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-[11px] font-bold">
                  Run &amp; Verify to Complete
                </span>
              )}
            </div>

            <div className="space-y-2">
              {checkpoints.map((cp) => (
                <div
                  key={cp.id}
                  className={`p-2.5 rounded-2xl border text-xs font-semibold flex items-center gap-2 ${
                    cp.passed
                      ? "bg-emerald-50/60 border-emerald-200 text-emerald-900"
                      : "bg-gray-50 border-gray-200/80 text-gray-700"
                  }`}
                >
                  {cp.passed ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  ) : (
                    <Circle className="w-4 h-4 text-gray-400 shrink-0" />
                  )}
                  <span>{cp.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Controls Bar: Panel Mode + Auto Preview + Run / Reset / Save */}
        <div className="bg-white rounded-2xl border border-gray-200 p-3 flex flex-wrap items-center justify-between gap-2.5 shadow-xs">
          <div className="flex flex-wrap items-center gap-2">
            {/* HTML / CSS / Split Switcher */}
            <div className="inline-flex items-center bg-gray-100 p-1 rounded-full">
              {[
                { key: "css", label: "CSS Editor" },
                { key: "html", label: "HTML Editor" },
                { key: "split", label: "HTML + CSS Split" }
              ].map((m) => (
                <button
                  key={m.key}
                  type="button"
                  onClick={() => setPanelMode(m.key as EditorPanelMode)}
                  className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${
                    panelMode === m.key
                      ? "bg-[#202124] text-white shadow-xs"
                      : "text-gray-600 hover:text-[#202124]"
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={handleRunPreview}
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#F6C900] hover:bg-[#E5BA00] text-[#202124] font-extrabold text-xs sm:text-sm shadow-xs transition-all"
            >
              <Play className="w-4 h-4 fill-[#202124]" />
              <span>Run / Verify Styles</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setAutoPreview((a) => !a)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-bold transition-colors ${
                autoPreview
                  ? "bg-amber-50 border-amber-300 text-amber-950"
                  : "bg-white border-gray-200 text-gray-600"
              }`}
            >
              <Zap className="w-3.5 h-3.5" />
              <span>Auto-Preview: {autoPreview ? "ON" : "OFF"}</span>
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-gray-100 hover:bg-gray-200 text-xs font-bold text-gray-800"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>

            <button
              type="button"
              onClick={handleSave}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white border border-gray-200 hover:bg-gray-50 text-xs font-bold text-[#202124]"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Save</span>
            </button>
          </div>
        </div>

        {/* Dual Editing Panels + Live Visual Preview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Editors Column */}
          <div className="lg:col-span-6 space-y-4">
            {(panelMode === "css" || panelMode === "split") && (
              <CodeEditorPane
                language="css"
                fileName="styles.css"
                value={cssCode}
                onChange={handleCssChange}
                onRunShortcut={handleRunPreview}
                height={panelMode === "split" ? "260px" : "460px"}
                minHeight={panelMode === "split" ? "220px" : "360px"}
              />
            )}

            {(panelMode === "html" || panelMode === "split") && (
              <CodeEditorPane
                language="html"
                fileName="index.html"
                value={htmlCode}
                onChange={handleHtmlChange}
                onRunShortcut={handleRunPreview}
                height={panelMode === "split" ? "220px" : "460px"}
                minHeight={panelMode === "split" ? "180px" : "360px"}
              />
            )}
          </div>

          {/* Preview Column */}
          <div className="lg:col-span-6">
            <SandboxedPreviewPane
              title="Live CSS Visual Preview"
              srcDoc={previewDoc}
              previewRevision={previewRevision}
              onRefresh={handleRunPreview}
              minHeightClass={panelMode === "split" ? "h-[540px]" : "h-[460px]"}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CSSPracticePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[60vh] flex items-center justify-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#F6C900]" />
        </div>
      }
    >
      <CSSPracticeWorkspace />
    </Suspense>
  );
}
