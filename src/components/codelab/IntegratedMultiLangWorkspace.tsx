"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Play,
  Square,
  RotateCcw,
  Save,
  CheckCircle2,
  XCircle,
  Lightbulb,
  BookOpen,
  Terminal,
  AlertTriangle,
  FlaskConical,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Trash2,
  RefreshCw,
  Copy,
  Check,
  Loader2,
  Eye,
  EyeOff,
  Lock
} from "lucide-react";
import { CodeEditorPane } from "@/components/codelab/CodeEditorPane";
import { DifficultyBadge } from "@/components/codelab/DifficultyBadge";
import {
  CExample,
  CTestCase,
  CTestRunResult,
  DifficultyLevel
} from "@/types/codelab";
import {
  clearExerciseSavedCode,
  getActiveStudentProfile,
  recordExerciseAttempt,
  saveExerciseWorkspaceCode
} from "@/lib/codelab/storage";
import { outputsMatch } from "@/lib/codelab/validators";
import { showKre8Toast } from "@/components/ui/MotionFeedbackProvider";
import {
  evaluateManagedLanguageTestCases,
  executeManagedLanguageCode,
  explainLanguageError,
  FriendlyDiagnostic,
  LANGUAGE_LABELS,
  ManagedCodeLanguage,
  needsStdinForLanguage
} from "@/lib/codelab/multiLangRunner";

export interface MultiLangQuestionData {
  id: string;
  title: string;
  topic: string;
  conceptTested?: string;
  categoryLabel?: string;
  difficulty: DifficultyLevel;
  problemDescription: string;
  inputFormat: string;
  outputFormat: string;
  examples: CExample[];
  constraints: string[];
  starterCode: string;
  defaultInput: string;
  testCases: CTestCase[];
  hints: string[];
  sampleSolution: string;
  solutionExplanation: string;
  hideTestCasesButton?: boolean;
}

interface TerminalHistoryEntry {
  id: number;
  command: string;
  stdinEcho: string;
  stdout: string;
  stderr: string;
  compileOutput: string;
  statusDescription: string;
  success: boolean;
  time: string | null;
  memory: number | null;
}

interface IntegratedMultiLangWorkspaceProps {
  language: ManagedCodeLanguage;
  question: MultiLangQuestionData;
  initialSavedCode?: string;
  isCompleted: boolean;
  onProgressUpdated: () => void;
  onPrevQuestion?: () => void;
  onNextQuestion?: () => void;
  hasPrev?: boolean;
  hasNext?: boolean;
  questionIndexLabel?: string;
  onOpenExerciseList?: () => void;
  isExerciseListOpen?: boolean;
  layoutMode?: "split" | "stacked";
  externalCodeRequest?: { code: string; token: number } | null;
}

/**
 * Renders simple inline markdown (`code` and **bold**) cleanly
 * without pulling in a heavy markdown dependency.
 */
function renderInlineFormatted(text: string): React.ReactNode {
  const parts = text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("`") && part.endsWith("`") && part.length > 2) {
      return (
        <code
          key={idx}
          className="px-1.5 py-0.5 mx-0.5 rounded-md bg-gray-100 border border-gray-200/80 font-mono text-[0.9em] text-[#202124]"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return (
        <strong key={idx} className="font-bold text-[#202124]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

export function IntegratedMultiLangWorkspace({
  language,
  question,
  initialSavedCode,
  isCompleted,
  onProgressUpdated,
  onPrevQuestion,
  onNextQuestion,
  hasPrev = false,
  hasNext = false,
  questionIndexLabel,
  onOpenExerciseList,
  isExerciseListOpen = false,
  layoutMode = "split",
  externalCodeRequest = null
}: IntegratedMultiLangWorkspaceProps) {
  const fileName = language === "python" ? "main.py" : "main.cpp";
  const runCommand = language === "python" ? "python3 main.py" : "./main";

  const [code, setCode] = useState<string>(initialSavedCode ?? question.starterCode);
  const [terminalTab, setTerminalTab] = useState<"terminal" | "tests" | "errors">("terminal");
  const [mobileView, setMobileView] = useState<"problem" | "editor" | "terminal">("editor");
  const [isTerminalCollapsed, setIsTerminalCollapsed] = useState<boolean>(false);
  const [terminalHeightPx, setTerminalHeightPx] = useState<number>(260);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  // Hints & Solution reveal state
  const [showHints, setShowHints] = useState<boolean>(false);
  const [showSolution, setShowSolution] = useState<boolean>(false);
  const [copiedSolution, setCopiedSolution] = useState<boolean>(false);

  // Execution & unified inline terminal state
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [awaitingFreshInput, setAwaitingFreshInput] = useState<boolean>(false);
  const [pendingInput, setPendingInput] = useState<string>("");
  const [history, setHistory] = useState<TerminalHistoryEntry[]>([]);
  const [lastRawError, setLastRawError] = useState<string>("");
  const [showRawError, setShowRawError] = useState<boolean>(false);

  // Test case state
  const [isTesting, setIsTesting] = useState<boolean>(false);
  const [testResults, setTestResults] = useState<CTestRunResult[] | null>(null);
  const [testSummaryMsg, setTestSummaryMsg] = useState<string | null>(null);

  const runCounterRef = useRef<number>(0);
  const abortControllerRef = useRef<AbortController | null>(null);
  const terminalScrollRef = useRef<HTMLDivElement | null>(null);
  const inlineInputRef = useRef<HTMLTextAreaElement | null>(null);
  const isResizingRef = useRef<boolean>(false);
  const resizeStartYRef = useRef<number>(0);
  const resizeStartHeightRef = useRef<number>(260);

  // Editor height (resizable)
  const [editorHeightPx, setEditorHeightPx] = useState<number>(
    layoutMode === "stacked" ? 410 : 390
  );

  // Reset per-question state when switching questions
  useEffect(() => {
    abortControllerRef.current?.abort();
    setCode(initialSavedCode ?? question.starterCode);
    setShowHints(false);
    setShowSolution(false);
    setIsRunning(false);
    setAwaitingFreshInput(false);
    setPendingInput("");
    setHistory([]);
    setLastRawError("");
    setShowRawError(false);
    setTestResults(null);
    setTestSummaryMsg(null);
    setTerminalTab("terminal");
  }, [question.id, initialSavedCode, question.starterCode]);

  // Allow tutorial topic page examples to load cleanly into editor
  useEffect(() => {
    if (!externalCodeRequest) return;
    abortControllerRef.current?.abort();
    setCode(externalCodeRequest.code);
    setAwaitingFreshInput(false);
    setPendingInput("");
    setLastRawError("");
    setTerminalTab("terminal");
    setIsTerminalCollapsed(false);
    setMobileView("editor");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [externalCodeRequest?.token]);

  // Auto-scroll terminal when output or prompt updates
  useEffect(() => {
    if (terminalScrollRef.current) {
      terminalScrollRef.current.scrollTop = terminalScrollRef.current.scrollHeight;
    }
  }, [history, awaitingFreshInput, isRunning]);

  // Resize drag listeners
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      if (!isResizingRef.current) return;
      const delta = resizeStartYRef.current - e.clientY;
      setTerminalHeightPx(Math.min(520, Math.max(170, resizeStartHeightRef.current + delta)));
    };
    const onUp = () => {
      isResizingRef.current = false;
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
    };
  }, []);

  const showToast = (msg: string, tone: "success" | "info" | "warning" | "error" = "success") => {
    setToastMsg(null);
    showKre8Toast({ title: msg, tone });
  };

  const diagnostic: FriendlyDiagnostic | null = useMemo(
    () => (lastRawError ? explainLanguageError(language, lastRawError) : null),
    [language, lastRawError]
  );

  const executeWithStdin = async (stdinValue: string) => {
    abortControllerRef.current?.abort();
    const controller = new AbortController();
    abortControllerRef.current = controller;

    setAwaitingFreshInput(false);
    setPendingInput(""); // Clear immediately so previous stdin is never reused!
    setIsRunning(true);
    setLastRawError("");
    setTerminalTab("terminal");
    setIsTerminalCollapsed(false);
    setMobileView("terminal");

    const runId = ++runCounterRef.current;

    try {
      const result = await executeManagedLanguageCode(
        language,
        code,
        stdinValue,
        controller.signal
      );

      if (controller.signal.aborted) return;

      const rawErr = (result.compileOutput || result.stderr || "").trim();
      setLastRawError(rawErr);

      setHistory((prev) => [
        ...prev.slice(-14),
        {
          id: runId,
          command: runCommand,
          stdinEcho: stdinValue,
          stdout: result.stdout,
          stderr: result.stderr,
          compileOutput: result.compileOutput,
          statusDescription: result.statusDescription,
          success: result.success,
          time: result.time,
          memory: result.memory
        }
      ]);

      if (!result.success && (result.statusId === 6 || /SyntaxError|IndentationError/.test(rawErr))) {
        setShowRawError(false);
        showToast("Check the Errors tab for a quick fix tip.", "warning");
      } else if (result.success) {
        showToast("Program executed successfully!", "success");
      }

      if (!question.hideTestCasesButton && getActiveStudentProfile().isAuthenticated) {
        const hasTests = question.testCases.length > 0;
        const codeWasEdited = code.trim() !== question.starterCode.trim();
        const matchesExpected = hasTests
          ? question.testCases.some(
              (tc) =>
                outputsMatch(result.stdout, tc.expectedStdout) &&
                (tc.stdin.trim() === "" ||
                  tc.stdin.trim() === stdinValue.trim())
            )
          : codeWasEdited || result.stdout.trim().length > 0;
        const didSolve = result.success && matchesExpected;

        recordExerciseAttempt({
          id: question.id,
          track: language,
          title: question.title,
          topic: question.topic,
          difficulty: question.difficulty,
          passed: didSolve
        });
        onProgressUpdated();

        if (didSolve) {
          showToast("Exercise marked as Solved in My Progress!", "success");
        }
      }
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") {
        setHistory((prev) => [
          ...prev.slice(-14),
          {
            id: runId,
            command: runCommand,
            stdinEcho: stdinValue,
            stdout: "",
            stderr: "Execution stopped by user.",
            compileOutput: "",
            statusDescription: "Stopped",
            success: false,
            time: null,
            memory: null
          }
        ]);
      }
    } finally {
      setIsRunning(false);
      abortControllerRef.current = null;
    }
  };

  const handleRunCode = () => {
    if (isRunning || isTesting) return;
    setIsTerminalCollapsed(false);
    setTerminalTab("terminal");
    setMobileView("terminal");
    // Always clear previous input before every new execution!
    setPendingInput("");

    if (needsStdinForLanguage(code, language)) {
      setAwaitingFreshInput(true);
      showToast("Enter fresh input in the Terminal.", "info");
      setTimeout(() => inlineInputRef.current?.focus(), 40);
      return;
    }

    executeWithStdin("");
  };

  const handleInlineInputSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!awaitingFreshInput || isRunning) return;
    const freshStdin = pendingInput;
    executeWithStdin(freshStdin);
  };

  const handleStop = () => {
    if (awaitingFreshInput) {
      setAwaitingFreshInput(false);
      setPendingInput("");
      return;
    }
    abortControllerRef.current?.abort();
  };

  const handleReset = () => {
    abortControllerRef.current?.abort();
    setCode(question.starterCode);
    setAwaitingFreshInput(false);
    setPendingInput("");
    setLastRawError("");
    setTestResults(null);
    setTestSummaryMsg(null);
    clearExerciseSavedCode(question.id);
    showToast("Code reset to starter template.");
  };

  const handleSave = () => {
    if (!getActiveStudentProfile().isAuthenticated) {
      showToast("Sign in or register to save your progress.", "info");
      return;
    }
    saveExerciseWorkspaceCode(question.id, { code });
    showToast("Code saved to your student account.");
  };

  const handleRunTests = async () => {
    if (isRunning || isTesting || question.testCases.length === 0) return;
    setIsTesting(true);
    setAwaitingFreshInput(false);
    setPendingInput("");
    setTerminalTab("tests");
    setIsTerminalCollapsed(false);
    setMobileView("terminal");
    setTestSummaryMsg(null);

    try {
      const outcome = await evaluateManagedLanguageTestCases(
        language,
        code,
        question.testCases
      );

      if (outcome.providerError) {
        setTestSummaryMsg(outcome.providerError);
        setTestResults([]);
        return;
      }

      if (outcome.compileError) {
        setLastRawError(outcome.compileError);
        setTestResults(outcome.results);
        setTestSummaryMsg("Syntax / Compilation Error — fix the highlighted issue and re-run.");
        showToast("Compilation error — check Errors tab.", "error");
        return;
      }

      setLastRawError("");
      setTestResults(outcome.results);
      const passedCount = outcome.results.filter((r) => r.passed).length;
      setTestSummaryMsg(
        outcome.allPassed
          ? `All ${passedCount}/${outcome.results.length} test cases passed!`
          : `${passedCount}/${outcome.results.length} test cases passed.`
      );

      recordExerciseAttempt({
        id: question.id,
        track: language,
        title: question.title,
        topic: question.topic,
        difficulty: question.difficulty,
        passed: outcome.allPassed,
        passedTests: passedCount,
        totalTests: outcome.results.length
      });
      onProgressUpdated();

      if (outcome.allPassed) {
        showToast(`All ${passedCount}/${outcome.results.length} tests passed!`, "success");
      } else {
        showToast(`${passedCount}/${outcome.results.length} tests passed — keep going!`, "warning");
      }
    } finally {
      setIsTesting(false);
    }
  };

  const handleCopySolution = async () => {
    try {
      await navigator.clipboard.writeText(question.sampleSolution);
      setCopiedSolution(true);
      setTimeout(() => setCopiedSolution(false), 1600);
    } catch {
      // Clipboard blocked
    }
  };

  return (
    <div className="space-y-3">
      {/* Compact Workspace Top Bar */}
      <div className="bg-white rounded-2xl border border-gray-200 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 shadow-2xs">
        <div className="flex items-center gap-2 min-w-0 flex-wrap">
          {onOpenExerciseList && (
            <button
              type="button"
              onClick={onOpenExerciseList}
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border transition-colors ${
                isExerciseListOpen
                  ? "bg-[#202124] text-[#F6C900] border-[#202124]"
                  : "bg-gray-50 hover:bg-gray-100 text-[#202124] border-gray-200"
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>{isExerciseListOpen ? "Hide Questions" : "Browse Questions"}</span>
            </button>
          )}
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#202124] text-[#F6C900] text-[10px] font-black uppercase tracking-wide">
            {LANGUAGE_LABELS[language]}
          </span>
          <DifficultyBadge difficulty={question.difficulty} />
          {isCompleted && (
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[11px] font-bold">
              <CheckCircle2 className="w-3 h-3" />
              Completed
            </span>
          )}
          {questionIndexLabel && (
            <span className="text-[11px] font-semibold text-gray-500">
              {questionIndexLabel}
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5 flex-wrap">
          {toastMsg && (
            <span className="px-2.5 py-1 rounded-full bg-amber-50 border border-amber-200 text-[11px] font-bold text-amber-900">
              {toastMsg}
            </span>
          )}
          {onPrevQuestion && (
            <button
              type="button"
              onClick={onPrevQuestion}
              disabled={!hasPrev}
              className="p-1.5 rounded-full border border-gray-200 bg-white hover:bg-gray-50 disabled:opacity-35 text-[#202124]"
              aria-label="Previous question"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
          )}
          {onNextQuestion && (
            <button
              type="button"
              onClick={onNextQuestion}
              disabled={!hasNext}
              className="p-1.5 rounded-full border border-gray-200 bg-white hover:bg-gray-50 disabled:opacity-35 text-[#202124]"
              aria-label="Next question"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Mobile Tab Switcher (Problem / Editor / Terminal) */}
      <div className="lg:hidden grid grid-cols-3 gap-1.5 bg-[#FAF9F5] p-1 rounded-2xl border border-gray-200">
        {(
          [
            { id: "problem", label: "Problem" },
            { id: "editor", label: "Editor" },
            { id: "terminal", label: isRunning || awaitingFreshInput ? "Terminal •" : "Terminal" }
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setMobileView(tab.id)}
            className={`py-2 rounded-xl text-xs font-extrabold transition-all ${
              mobileView === tab.id
                ? "bg-[#202124] text-[#F6C900] shadow-xs"
                : "text-gray-600 hover:bg-white"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Main Workspace (Split or Full-Width Stacked) */}
      <div
        className={
          layoutMode === "stacked"
            ? "flex flex-col gap-5"
            : "grid grid-cols-1 lg:grid-cols-12 gap-4 items-start"
        }
      >
        {/* LEFT / TOP PANEL: PROBLEM STATEMENT */}
        <section
          className={`${
            layoutMode === "stacked"
              ? "w-full"
              : "lg:col-span-5 lg:sticky lg:top-20 lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto"
          } bg-white rounded-3xl border border-gray-200 p-5 sm:p-6 shadow-xs space-y-4 ${
            mobileView === "problem" ? "block" : "hidden lg:block"
          }`}
        >
          <div className="space-y-2">
            <div className="flex items-center gap-2 flex-wrap">
              {question.categoryLabel && (
                <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-gray-100 text-gray-700">
                  {question.categoryLabel}
                </span>
              )}
              <span className="text-[11px] font-semibold text-gray-500">
                {question.topic}
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-[#202124] leading-snug">
              {question.title}
            </h2>
            <p className="text-sm sm:text-[15px] text-[#202124] leading-relaxed whitespace-pre-line">
              {renderInlineFormatted(question.problemDescription)}
            </p>
          </div>

          {question.conceptTested && (
            <div className="px-3.5 py-2.5 rounded-2xl bg-[#FFF9E8] border border-amber-200/70">
              <span className="text-[11px] font-black uppercase tracking-wider text-amber-800 block">
                Concept Tested
              </span>
              <p className="text-[13px] sm:text-sm font-semibold text-[#202124] mt-0.5">
                {renderInlineFormatted(question.conceptTested)}
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-3.5 rounded-2xl bg-gray-50 border border-gray-200/70">
              <h3 className="text-[11px] font-black uppercase tracking-wider text-gray-600 mb-1">
                Input Format
              </h3>
              <p className="text-[13px] sm:text-sm text-[#202124] leading-relaxed">
                {renderInlineFormatted(question.inputFormat)}
              </p>
            </div>
            <div className="p-3.5 rounded-2xl bg-gray-50 border border-gray-200/70">
              <h3 className="text-[11px] font-black uppercase tracking-wider text-gray-600 mb-1">
                Output Format
              </h3>
              <p className="text-[13px] sm:text-sm text-[#202124] leading-relaxed">
                {renderInlineFormatted(question.outputFormat)}
              </p>
            </div>
          </div>

          {/* Examples */}
          {question.examples.length > 0 && (
            <div className="space-y-2.5">
              <h3 className="text-xs font-black uppercase tracking-wider text-[#202124]">
                Sample Input &amp; Output
              </h3>
              {question.examples.map((ex, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-gray-200 bg-[#FAF9F5] p-3.5 space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-black text-gray-600">
                      Example {idx + 1}
                    </span>
                    {ex.input && (
                      <button
                        type="button"
                        onClick={() => {
                          if (awaitingFreshInput) {
                            setPendingInput(ex.input);
                            setMobileView("terminal");
                            setTimeout(() => inlineInputRef.current?.focus(), 30);
                            showToast("Sample input inserted. Press Enter to run.");
                          } else {
                            if (typeof navigator !== "undefined" && navigator.clipboard) {
                              navigator.clipboard.writeText(ex.input).catch(() => {});
                            }
                            showToast("Sample input copied! Click Run Code & paste in Terminal.");
                          }
                        }}
                        className="text-[11px] font-bold text-amber-800 hover:underline"
                      >
                        {awaitingFreshInput ? "Insert in Terminal" : "Copy Input"}
                      </button>
                    )}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono">
                    <div className="bg-white rounded-xl border border-gray-200 p-2.5">
                      <span className="text-[10px] font-sans font-bold uppercase text-gray-400 block mb-1">
                        Input
                      </span>
                      <pre className="whitespace-pre-wrap text-[#202124]">
                        {ex.input || "(none)"}
                      </pre>
                    </div>
                    <div className="bg-white rounded-xl border border-gray-200 p-2.5">
                      <span className="text-[10px] font-sans font-bold uppercase text-gray-400 block mb-1">
                        Expected Output
                      </span>
                      <pre className="whitespace-pre-wrap text-emerald-700 font-semibold">
                        {ex.output}
                      </pre>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Constraints */}
          {question.constraints.length > 0 && (
            <div className="space-y-1.5">
              <h3 className="text-xs font-black uppercase tracking-wider text-gray-600">
                Constraints
              </h3>
              <ul className="list-disc pl-5 text-[13px] sm:text-sm text-gray-800 space-y-1">
                {question.constraints.map((c, i) => (
                  <li key={i}>{renderInlineFormatted(c)}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Hints */}
          {question.hints.length > 0 && (
            <div className="border border-amber-200/80 rounded-2xl overflow-hidden bg-amber-50/40">
              <button
                type="button"
                onClick={() => setShowHints((s) => !s)}
                className="w-full px-4 py-2.5 flex items-center justify-between text-xs font-bold text-amber-900"
              >
                <span className="inline-flex items-center gap-1.5">
                  <Lightbulb className="w-3.5 h-3.5 text-amber-600" />
                  Hints ({question.hints.length})
                </span>
                {showHints ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>
              {showHints && (
                <ul className="ios-panel-in px-4 pb-3 space-y-1.5 text-xs text-gray-700 list-disc pl-8">
                  {question.hints.map((h, i) => (
                    <li key={i}>{renderInlineFormatted(h)}</li>
                  ))}
                </ul>
              )}
            </div>
          )}

          {/* Reference Solution (hidden initially) */}
          <div className="border border-gray-200 rounded-2xl overflow-hidden bg-gray-50/70">
            <button
              type="button"
              onClick={() => setShowSolution((s) => !s)}
              className="w-full px-4 py-2.5 flex items-center justify-between text-xs font-bold text-[#202124]"
            >
              <span className="inline-flex items-center gap-1.5">
                {showSolution ? (
                  <EyeOff className="w-3.5 h-3.5 text-gray-600" />
                ) : (
                  <Eye className="w-3.5 h-3.5 text-gray-600" />
                )}
                {showSolution ? "Hide Reference Solution" : "Show Solution & Explanation"}
              </span>
              {showSolution ? (
                <ChevronUp className="w-4 h-4" />
              ) : (
                <ChevronDown className="w-4 h-4" />
              )}
            </button>
            {showSolution && (
              <div className="ios-panel-in px-4 pb-4 space-y-3 border-t border-gray-200 pt-3">
                <p className="text-xs text-gray-700 leading-relaxed flex items-start gap-2">
                  <BookOpen className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                  <span>{renderInlineFormatted(question.solutionExplanation)}</span>
                </p>
                <div className="relative rounded-xl bg-[#121316] text-gray-100 p-3 font-mono text-[11px] overflow-x-auto">
                  <button
                    type="button"
                    onClick={handleCopySolution}
                    className="absolute top-2 right-2 inline-flex items-center gap-1 px-2 py-1 rounded-md bg-gray-800 hover:bg-gray-700 text-[10px] font-sans font-bold text-gray-200"
                  >
                    {copiedSolution ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                    {copiedSolution ? "Copied" : "Copy"}
                  </button>
                  <pre className="pr-14 whitespace-pre">{question.sampleSolution.trim()}</pre>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* RIGHT / FULL-WIDTH PANEL: EDITOR + INTEGRATED INLINE TERMINAL */}
        <section
          className={`${
            layoutMode === "stacked" ? "w-full" : "lg:col-span-7"
          } flex flex-col gap-3 min-w-0 ${
            mobileView === "problem" ? "hidden lg:flex" : "flex"
          }`}
        >
          {/* Editor Area */}
          <div className={mobileView === "terminal" ? "hidden lg:block" : "block"}>
            <CodeEditorPane
              value={code}
              onChange={setCode}
              language={language}
              fileName={fileName}
              height={`${editorHeightPx}px`}
              minHeight="260px"
              onRunShortcut={handleRunCode}
              highlightedLine={diagnostic?.line ?? null}
              highlightedSeverity={diagnostic?.severity ?? "error"}
              rightHeaderSlot={
                <div className="flex items-center gap-1.5 shrink-0">
                  <div className="hidden sm:inline-flex items-center bg-white border border-gray-200 rounded-full px-1 py-0.5 text-[10px] font-bold text-gray-600">
                    <button
                      type="button"
                      onClick={() => setEditorHeightPx((h) => Math.max(260, h - 50))}
                      className="px-1.5 py-0.5 hover:text-[#202124]"
                      title="Compact editor height"
                      aria-label="Decrease editor height"
                    >
                      -H
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditorHeightPx((h) => Math.min(680, h + 50))}
                      className="px-1.5 py-0.5 hover:text-[#202124]"
                      title="Expand editor height"
                      aria-label="Increase editor height"
                    >
                      +H
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={handleSave}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white border border-gray-200 hover:bg-gray-50 text-[11px] font-bold text-gray-700"
                    title="Save code locally"
                  >
                    <Save className="w-3 h-3" />
                    <span className="hidden sm:inline">Save</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white border border-gray-200 hover:bg-gray-50 text-[11px] font-bold text-gray-700"
                    title="Reset starter code"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span className="hidden sm:inline">Reset</span>
                  </button>
                </div>
              }
            />
          </div>

          {/* Persistent Run / Test Action Bar */}
          <div className="bg-white rounded-2xl border border-gray-200 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 shadow-2xs">
            <div className="flex items-center gap-2 flex-wrap">
              {isRunning || awaitingFreshInput ? (
                <button
                  type="button"
                  onClick={handleStop}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-rose-600 hover:bg-rose-700 text-white text-xs font-extrabold transition-colors"
                >
                  <Square className="w-3 h-3 fill-white" />
                  <span>Stop</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleRunCode}
                  disabled={isTesting}
                  className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-[#F6C900] hover:bg-[#E5BA00] disabled:opacity-50 text-[#202124] text-xs font-extrabold shadow-xs transition-colors"
                >
                  <Play className="w-3.5 h-3.5 fill-[#202124]" />
                  <span>Run Code</span>
                </button>
              )}

              {!question.hideTestCasesButton && question.testCases.length > 0 && (
                <button
                  type="button"
                  onClick={handleRunTests}
                  disabled={isRunning || isTesting}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#202124] hover:bg-black disabled:opacity-50 text-white text-xs font-extrabold transition-colors"
                >
                  {isTesting ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin text-[#F6C900]" />
                  ) : (
                    <FlaskConical className="w-3.5 h-3.5 text-[#F6C900]" />
                  )}
                  <span>
                    {isTesting ? "Checking..." : `Run Tests (${question.testCases.length})`}
                  </span>
                </button>
              )}
            </div>

            <div className="hidden sm:flex items-center gap-2 text-[11px] text-gray-500 font-medium">
              <span>Sandboxed • 5s CPU limit</span>
            </div>
          </div>

          {/* INTEGRATED BOTTOM PANEL */}
          <div
            className={`rounded-2xl border border-gray-800 overflow-hidden bg-[#121316] shadow-md flex flex-col ${
              mobileView === "editor" ? "hidden lg:flex" : "flex"
            }`}
          >
            {/* Desktop Resize Handle */}
            <div
              onMouseDown={(e) => {
                isResizingRef.current = true;
                resizeStartYRef.current = e.clientY;
                resizeStartHeightRef.current = terminalHeightPx;
              }}
              className="hidden lg:block h-1.5 bg-[#1B1D22] hover:bg-[#F6C900]/70 cursor-row-resize transition-colors"
              title="Drag to resize terminal"
            />

            {/* Terminal Tab Header — single crisp row on sm+ */}
            <div className="px-3 py-2 bg-[#1A1C21] border-b border-gray-800 flex items-center justify-between gap-2 overflow-x-auto scrollbar-none">
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => setTerminalTab("terminal")}
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold transition-colors ${
                    terminalTab === "terminal"
                      ? "bg-[#F6C900] text-[#202124]"
                      : "text-gray-300 hover:bg-gray-800"
                  }`}
                >
                  <Terminal className="w-3 h-3" />
                  <span>Terminal</span>
                </button>

                {!question.hideTestCasesButton && question.testCases.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setTerminalTab("tests")}
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold transition-colors ${
                      terminalTab === "tests"
                        ? "bg-[#F6C900] text-[#202124]"
                        : "text-gray-300 hover:bg-gray-800"
                    }`}
                  >
                    <FlaskConical className="w-3 h-3" />
                    <span>Test Cases</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setTerminalTab("errors")}
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold transition-colors ${
                    terminalTab === "errors"
                      ? "bg-[#F6C900] text-[#202124]"
                      : lastRawError
                      ? "text-rose-300 bg-rose-950/60 border border-rose-800"
                      : "text-gray-400 hover:bg-gray-800"
                  }`}
                >
                  <AlertTriangle className="w-3 h-3" />
                  <span>Errors</span>
                </button>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={handleRunCode}
                  disabled={isRunning || isTesting}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-gray-800 hover:bg-gray-700 text-gray-200 text-[11px] font-bold disabled:opacity-40"
                >
                  <RefreshCw className="w-3 h-3" />
                  <span className="hidden sm:inline">Run Again</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setHistory([]);
                    setLastRawError("");
                    setPendingInput("");
                    showToast("Terminal cleared.", "info");
                  }}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-gray-800 hover:bg-gray-700 text-gray-200 text-[11px] font-bold"
                >
                  <Trash2 className="w-3 h-3" />
                  <span className="hidden sm:inline">Clear</span>
                </button>
                <button
                  type="button"
                  onClick={() => setIsTerminalCollapsed((c) => !c)}
                  className="hidden lg:inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-gray-800 hover:bg-gray-700 text-gray-200 text-[11px] font-bold"
                >
                  {isTerminalCollapsed ? (
                    <ChevronUp className="w-3.5 h-3.5" />
                  ) : (
                    <ChevronDown className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
            </div>

            {/* Terminal Body */}
            {!isTerminalCollapsed && (
              <div
                style={{ height: `${terminalHeightPx}px` }}
                className="flex flex-col bg-[#121316] text-gray-100 overflow-hidden"
              >
                {/* TAB 1: UNIFIED INLINE TERMINAL */}
                {terminalTab === "terminal" && (
                  <div
                    ref={terminalScrollRef}
                    onClick={() => {
                      if (awaitingFreshInput) {
                        inlineInputRef.current?.focus();
                      }
                    }}
                    className="flex-1 overflow-y-auto overscroll-contain p-3.5 sm:p-4 font-mono text-xs sm:text-[13px] space-y-3 leading-relaxed cursor-text"
                  >
                    {history.map((entry, idx) => {
                      const isLatest = !isRunning && !awaitingFreshInput && idx === history.length - 1;
                      return (
                        <div
                          key={entry.id}
                          className={`space-y-1.5 ${
                            isLatest ? "border-l-2 border-[#F6C900] pl-2.5" : "opacity-80"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2 text-[11px]">
                            <span className="text-[#F6C900] font-bold select-none">
                              KRE8ECH-CodeLab %{" "}
                              <span className="text-gray-200 font-normal">{entry.command}</span>
                            </span>
                            <span
                              className={`font-sans text-[10px] font-bold px-2 py-0.5 rounded-full ${
                                entry.success
                                  ? "bg-emerald-950 text-emerald-300 border border-emerald-800"
                                  : "bg-rose-950 text-rose-300 border border-rose-800"
                              }`}
                            >
                              {entry.statusDescription}
                              {entry.time ? ` • ${entry.time}s` : ""}
                            </span>
                          </div>

                          {entry.stdinEcho && (
                            <pre className="whitespace-pre-wrap text-amber-200/90 text-xs">
                              {entry.stdinEcho}
                            </pre>
                          )}

                          {entry.stdout && (
                            <pre className="whitespace-pre-wrap break-words text-gray-100">
                              {entry.stdout}
                            </pre>
                          )}

                          {(entry.compileOutput || entry.stderr) && (
                            <pre className="whitespace-pre-wrap break-words text-rose-300 text-xs">
                              {entry.compileOutput || entry.stderr}
                            </pre>
                          )}

                          {!entry.stdout && !entry.stderr && !entry.compileOutput && entry.success && (
                            <span className="text-gray-500 text-xs">(No output)</span>
                          )}
                        </div>
                      );
                    })}

                    {/* Inline fresh-input prompt inside the same terminal */}
                    {awaitingFreshInput && (
                      <form onSubmit={handleInlineInputSubmit} className="space-y-2 pt-1">
                        <div className="text-[#F6C900] font-bold text-xs select-none">
                          KRE8ECH-CodeLab %{" "}
                          <span className="text-gray-200 font-normal">{runCommand}</span>
                        </div>
                        <div className="flex flex-col gap-2 pl-2 border-l-2 border-[#F6C900]">
                          <textarea
                            ref={inlineInputRef}
                            rows={Math.min(5, Math.max(1, pendingInput.split("\n").length))}
                            value={pendingInput}
                            onChange={(e) => setPendingInput(e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === "Enter" && !e.shiftKey) {
                                e.preventDefault();
                                handleInlineInputSubmit();
                              }
                            }}
                            placeholder="Type input here (Shift+Enter for new line, Enter to run)..."
                            className="w-full bg-transparent text-amber-100 placeholder-gray-500 font-mono text-[16px] sm:text-[13px] focus:outline-none resize-none leading-snug"
                            aria-label="Program terminal input"
                          />
                          <div className="flex items-center gap-2">
                            <button
                              type="submit"
                              className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#F6C900] hover:bg-[#E5BA00] text-[#202124] font-sans text-[11px] font-extrabold"
                            >
                              <Play className="w-3 h-3 fill-[#202124]" />
                              Run with Input
                            </button>
                            <button
                              type="button"
                              onClick={() => executeWithStdin("")}
                              className="px-2.5 py-1 rounded-full bg-gray-800 hover:bg-gray-700 text-gray-300 font-sans text-[11px] font-semibold"
                            >
                              Run Empty
                            </button>
                          </div>
                        </div>
                      </form>
                    )}

                    {/* Running spinner */}
                    {isRunning && (
                      <div className="flex items-center gap-2 text-xs text-[#F6C900] pt-1">
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        <span>Executing in sandbox...</span>
                      </div>
                    )}

                    {/* Idle prompt */}
                    {!isRunning && !awaitingFreshInput && (
                      <div className="flex items-center gap-1.5 text-xs sm:text-[13px] pt-0.5">
                        <span className="text-[#F6C900] font-bold select-none">
                          KRE8ECH-CodeLab %
                        </span>
                        <span
                          aria-hidden="true"
                          className="inline-block w-2 h-4 bg-gray-300/90 animate-pulse"
                        />
                      </div>
                    )}
                  </div>
                )}

                {/* TAB 2: TEST CASES */}
                {terminalTab === "tests" && (
                  <div className="flex-1 overflow-y-auto p-3.5 space-y-2.5 text-xs">
                    {testSummaryMsg && (
                      <div
                        className={`px-3 py-2 rounded-xl font-bold border ${
                          testResults && testResults.length > 0 && testResults.every((r) => r.passed)
                            ? "bg-emerald-950/70 text-emerald-200 border-emerald-700"
                            : "bg-amber-950/60 text-amber-200 border-amber-700"
                        }`}
                      >
                        {testSummaryMsg}
                      </div>
                    )}

                    {isTesting && (
                      <div className="flex items-center gap-2 text-[#F6C900] p-4">
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Running sample and hidden test cases...</span>
                      </div>
                    )}

                    {!isTesting && testResults && testResults.length > 0 && (
                      <div className="space-y-2">
                        {testResults.map((res) => (
                          <div
                            key={res.testCaseId}
                            className={`rounded-xl border p-3 space-y-1.5 ${
                              res.passed
                                ? "bg-emerald-950/30 border-emerald-800/80"
                                : "bg-rose-950/30 border-rose-800/80"
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-bold text-gray-100 inline-flex items-center gap-1.5">
                                {res.passed ? (
                                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                                ) : (
                                  <XCircle className="w-3.5 h-3.5 text-rose-400" />
                                )}
                                {res.label}
                                {res.isHidden && (
                                  <span className="inline-flex items-center gap-0.5 text-[10px] px-1.5 py-0.5 rounded bg-gray-800 text-gray-300">
                                    <Lock className="w-2.5 h-2.5" /> Hidden
                                  </span>
                                )}
                              </span>
                              <span className="text-[10px] font-mono text-gray-400">
                                {res.statusDescription}
                              </span>
                            </div>

                            {!res.isHidden && (
                              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 font-mono text-[11px] pt-1">
                                <div className="bg-black/40 rounded-lg p-2">
                                  <span className="text-gray-400 block font-sans text-[10px]">
                                    Input
                                  </span>
                                  <pre className="whitespace-pre-wrap text-gray-200">
                                    {res.stdin || "(none)"}
                                  </pre>
                                </div>
                                <div className="bg-black/40 rounded-lg p-2">
                                  <span className="text-gray-400 block font-sans text-[10px]">
                                    Expected
                                  </span>
                                  <pre className="whitespace-pre-wrap text-emerald-300">
                                    {res.expectedStdout}
                                  </pre>
                                </div>
                                <div className="bg-black/40 rounded-lg p-2">
                                  <span className="text-gray-400 block font-sans text-[10px]">
                                    Actual
                                  </span>
                                  <pre
                                    className={`whitespace-pre-wrap ${
                                      res.passed ? "text-emerald-300" : "text-rose-300"
                                    }`}
                                  >
                                    {res.actualStdout || res.stderr || "(empty)"}
                                  </pre>
                                </div>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    )}

                    {!isTesting && !testResults && (
                      <div className="p-6 text-center text-gray-400 space-y-1">
                        <p className="font-bold text-gray-200">
                          Click &ldquo;Run Tests&rdquo; to evaluate your solution
                        </p>
                        <p className="text-[11px]">
                          Tests run both sample and hidden cases inside the sandbox.
                        </p>
                      </div>
                    )}
                  </div>
                )}

                {/* TAB 3: ERRORS & FRIENDLY EXPLANATION */}
                {terminalTab === "errors" && (
                  <div className="flex-1 overflow-y-auto p-3.5 space-y-3 text-xs">
                    {diagnostic ? (
                      <div className="space-y-3">
                        <div className="rounded-xl border border-amber-500/50 bg-amber-950/30 p-3.5 space-y-1.5">
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-black text-[#F6C900]">{diagnostic.title}</span>
                            {diagnostic.line && (
                              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-rose-900/70 text-rose-100">
                                Line {diagnostic.line}
                              </span>
                            )}
                          </div>
                          <p className="text-gray-200 leading-relaxed">{diagnostic.explanation}</p>
                          {diagnostic.fixTip && (
                            <p className="text-amber-200/90 text-[11px]">
                              Tip: {diagnostic.fixTip}
                            </p>
                          )}
                        </div>

                        <div className="rounded-xl border border-gray-800 overflow-hidden">
                          <button
                            type="button"
                            onClick={() => setShowRawError((s) => !s)}
                            className="w-full px-3 py-2 bg-[#1A1C21] flex items-center justify-between text-[11px] font-bold text-gray-300"
                          >
                            <span>Original {language === "python" ? "Python" : "GCC"} Output</span>
                            {showRawError ? (
                              <ChevronUp className="w-3.5 h-3.5" />
                            ) : (
                              <ChevronDown className="w-3.5 h-3.5" />
                            )}
                          </button>
                          {showRawError && (
                            <pre className="p-3 bg-black/50 text-rose-300 font-mono text-[11px] whitespace-pre-wrap overflow-x-auto">
                              {lastRawError}
                            </pre>
                          )}
                        </div>
                      </div>
                    ) : (
                      <div className="p-6 text-center text-gray-400">
                        No compilation or runtime errors from your latest run.
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
