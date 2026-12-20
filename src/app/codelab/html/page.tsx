"use client";

import React, { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  FileCode2,
  Play,
  RotateCcw,
  Save,
  CheckCircle2,
  Circle,
  Lightbulb,
  Eye,
  EyeOff,
  ChevronRight
} from "lucide-react";
import { CodeLabSubnav } from "@/components/codelab/CodeLabSubnav";
import { CodeEditorPane } from "@/components/codelab/CodeEditorPane";
import { SandboxedPreviewPane } from "@/components/codelab/SandboxedPreviewPane";
import { DifficultyBadge } from "@/components/codelab/DifficultyBadge";
import { htmlExercises } from "@/data/codelab/htmlExercises";
import { HTMLExercise, CodeLabProgress } from "@/types/codelab";
import {
  clearExerciseSavedCode,
  getActiveStudentProfile,
  getCodeLabProgress,
  recordExerciseAttempt,
  saveExerciseWorkspaceCode,
  touchExerciseOpened
} from "@/lib/codelab/storage";
import { CheckpointResult, evaluateWebCheckpoints } from "@/lib/codelab/validators";

function HTMLPracticeWorkspace() {
  const searchParams = useSearchParams();
  const initialExParam = searchParams.get("ex");

  const [selectedId, setSelectedId] = useState<string>(() => {
    const found = htmlExercises.find((e) => e.id === initialExParam);
    return found ? found.id : htmlExercises[0].id;
  });

  const activeExercise: HTMLExercise = useMemo(
    () => htmlExercises.find((e) => e.id === selectedId) || htmlExercises[0],
    [selectedId]
  );

  const [htmlCode, setHtmlCode] = useState<string>(activeExercise.starterCode);
  const [renderedSrcDoc, setRenderedSrcDoc] = useState<string>(activeExercise.starterCode);
  const [previewRevision, setPreviewRevision] = useState<number>(0);
  const [checkpointResults, setCheckpointResults] = useState<CheckpointResult[]>([]);
  const [showSolution, setShowSolution] = useState<boolean>(false);
  const [showHint, setShowHint] = useState<boolean>(false);
  const [progress, setProgress] = useState<CodeLabProgress | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    if (initialExParam && htmlExercises.some((e) => e.id === initialExParam)) {
      setSelectedId(initialExParam);
    }
  }, [initialExParam]);

  useEffect(() => {
    const curr = getCodeLabProgress();
    const saved = curr.savedCode[activeExercise.id];
    const startHtml = saved?.html ?? saved?.code ?? activeExercise.starterCode;

    setHtmlCode(startHtml);
    setRenderedSrcDoc(startHtml);
    setPreviewRevision((r) => r + 1);
    setShowSolution(false);
    setShowHint(false);
    setCheckpointResults(
      evaluateWebCheckpoints(startHtml, "", activeExercise.checkpoints)
    );

    const updated = touchExerciseOpened({
      id: activeExercise.id,
      track: "html",
      title: activeExercise.title,
      topic: activeExercise.topic
    });
    setProgress(updated);
  }, [activeExercise]);

  const showToast = (msg: string) => {
    setNotice(msg);
    setTimeout(() => {
      setNotice((c) => (c === msg ? null : c));
    }, 2500);
  };

  const handleCodeChange = (nextHtml: string) => {
    setHtmlCode(nextHtml);
    saveExerciseWorkspaceCode(activeExercise.id, { html: nextHtml });
  };

  const handleRunPreview = () => {
    setRenderedSrcDoc(htmlCode);
    setPreviewRevision((r) => r + 1);
    saveExerciseWorkspaceCode(activeExercise.id, { html: htmlCode });

    const evaluated = evaluateWebCheckpoints(
      htmlCode,
      "",
      activeExercise.checkpoints
    );
    setCheckpointResults(evaluated);

    const passedCount = evaluated.filter((c) => c.passed).length;
    const allPassed = evaluated.length > 0 && passedCount === evaluated.length;

    const isAuth = getActiveStudentProfile().isAuthenticated;
    const updated = isAuth
      ? recordExerciseAttempt({
          id: activeExercise.id,
          track: "html",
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
          ? "All HTML checkpoints verified! Exercise marked Solved."
          : "All checkpoints passed! Sign in to save this as Solved."
      );
    } else {
      showToast(`Preview updated (${passedCount}/${evaluated.length} requirements met).`);
    }
  };

  const handleReset = () => {
    setHtmlCode(activeExercise.starterCode);
    setRenderedSrcDoc(activeExercise.starterCode);
    setPreviewRevision((r) => r + 1);
    setCheckpointResults(
      evaluateWebCheckpoints(activeExercise.starterCode, "", activeExercise.checkpoints)
    );
    const updated = clearExerciseSavedCode(activeExercise.id);
    setProgress(updated);
    showToast("Reset HTML editor to starter template.");
  };

  const handleSave = () => {
    if (!getActiveStudentProfile().isAuthenticated) {
      showToast("Sign in or register to save progress in My Progress.");
      return;
    }
    const updated = saveExerciseWorkspaceCode(activeExercise.id, { html: htmlCode });
    setProgress(updated);
    showToast("HTML workspace saved to your student account.");
  };

  const completedMap = progress?.completedExercises || {};
  const completedCount = htmlExercises.filter((e) => Boolean(completedMap[e.id])).length;

  return (
    <div className="pb-20">
      <CodeLabSubnav />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 space-y-5">
        {/* Top Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-gray-100">
          <div className="space-y-1">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 border border-amber-200/70 text-amber-900 text-xs font-bold">
                <FileCode2 className="w-3.5 h-3.5 text-amber-700" />
                HTML Practice Environment
              </span>
              <span className="text-xs font-bold text-gray-500">
                {completedCount} / {htmlExercises.length} Completed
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

        {/* Horizontal Exercise Picker */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {htmlExercises.map((ex) => {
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

        {/* Instructions + Checkpoints Strip */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-7 bg-[#FAF9F5] rounded-3xl p-5 border border-gray-200/70 space-y-3">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <h2 className="text-xs font-black uppercase tracking-wider text-gray-500">
                Exercise Instructions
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
                  <span>{showSolution ? "Hide Solution" : "Reference Solution"}</span>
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
                  {activeExercise.sampleSolution}
                </pre>
                <button
                  type="button"
                  onClick={() => {
                    handleCodeChange(activeExercise.sampleSolution);
                    showToast("Loaded sample HTML template.");
                  }}
                  className="px-3.5 py-1.5 rounded-full bg-white border border-gray-200 text-xs font-bold text-[#202124] hover:bg-gray-50"
                >
                  Load Reference into Editor
                </button>
              </div>
            )}
          </div>

          <div className="lg:col-span-5 bg-white rounded-3xl p-5 border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.04)] space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-xs font-black uppercase tracking-wider text-gray-500">
                Task Completion Status
              </h2>
              {completedMap[activeExercise.id] ? (
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] font-bold">
                  Completed
                </span>
              ) : (
                <span className="px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-[11px] font-bold">
                  Run Preview to Verify
                </span>
              )}
            </div>

            <div className="space-y-2">
              {checkpointResults.map((cp) => (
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

        {/* Action Toolbar */}
        <div className="bg-white rounded-2xl border border-gray-200 p-3 flex flex-wrap items-center justify-between gap-2 shadow-xs">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleRunPreview}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#F6C900] hover:bg-[#E5BA00] text-[#202124] font-extrabold text-xs sm:text-sm shadow-xs transition-all"
            >
              <Play className="w-4 h-4 fill-[#202124]" />
              <span>Run / Preview HTML</span>
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-gray-100 hover:bg-gray-200 text-xs font-bold text-gray-800"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Template</span>
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-gray-200 hover:bg-gray-50 text-xs font-bold text-[#202124]"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Save Progress</span>
            </button>
          </div>
        </div>

        {/* Editor + Live Preview Side-by-Side */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          <CodeEditorPane
            language="html"
            fileName="index.html"
            value={htmlCode}
            onChange={handleCodeChange}
            onRunShortcut={handleRunPreview}
            height="460px"
            minHeight="360px"
          />

          <SandboxedPreviewPane
            title="Live HTML Output"
            srcDoc={renderedSrcDoc}
            previewRevision={previewRevision}
            onRefresh={handleRunPreview}
            minHeightClass="h-[460px]"
          />
        </div>
      </div>
    </div>
  );
}

export default function HTMLPracticePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[60vh] flex items-center justify-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#F6C900]" />
        </div>
      }
    >
      <HTMLPracticeWorkspace />
    </Suspense>
  );
}
