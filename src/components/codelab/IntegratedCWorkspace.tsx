"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  Play,
  Square,
  RotateCcw,
  RotateCw,
  Save,
  CheckCircle2,
  XCircle,
  Lightbulb,
  BookOpen,
  FlaskConical,
  Loader2,
  Eye,
  EyeOff,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Terminal as TerminalIcon,
  Code2,
  GripHorizontal,
  FileWarning,
  Trash2,
  CornerDownLeft
} from "lucide-react";
import { CodeEditorPane } from "@/components/codelab/CodeEditorPane";
import { CompilerDiagnosticsPanel } from "@/components/codelab/CompilerDiagnosticsPanel";
import { DifficultyBadge } from "@/components/codelab/DifficultyBadge";
import {
  parseGccDiagnostics,
  ParsedCompilerReport
} from "@/lib/codelab/cCompilerExplainer";
import {
  AnyDifficultyLevel,
  CExample,
  CodeLabLanguage,
  CodeLabProgress,
  CTestCase,
  CTestRunResult
} from "@/types/codelab";
import { evaluateCTestCases } from "@/lib/codelab/cRunner";
import {
  codeLikelyNeedsInteractiveStdin,
  InteractiveCRunner,
  InteractiveCStage
} from "@/lib/codelab/interactiveCRunner";
import {
  clearExerciseSavedCode,
  getActiveStudentProfile,
  getCodeLabProgress,
  recordExerciseAttempt,
  saveExerciseWorkspaceCode,
  toggleCollegeQuestionCompleted,
  touchExerciseOpened
} from "@/lib/codelab/storage";
import { outputsMatch } from "@/lib/codelab/validators";

export interface IntegratedCQuestionData {
  id: string;
  track: CodeLabLanguage;
  unitId?: string;
  topicId?: string;
  title: string;
  topic: string;
  conceptTested?: string;
  categoryLabel?: string;
  questionTypeLabel?: string;
  difficulty: AnyDifficultyLevel;
  problemDescription: string;
  inputFormat: string;
  outputFormat: string;
  examples: CExample[];
  constraints: string[];
  starterCode: string;
  defaultInput: string;
  testCases: CTestCase[];
  hints: string[];
  solutionExplanation: string;
  sampleSolution: string;
  friendlyDemoCode?: string;
  isDemoOnly?: boolean;
}

interface IntegratedCWorkspaceProps {
  question: IntegratedCQuestionData;
  isCompleted: boolean;
  onProgressUpdated?: (nextProgress: CodeLabProgress) => void;
  onPrevQuestion?: () => void;
  onNextQuestion?: () => void;
  hasPrev?: boolean;
  hasNext?: boolean;
  allowManualComplete?: boolean;
  layoutMode?: "split" | "stacked";
  externalCodeRequest?: { code: string; token: number } | null;
}

interface TerminalSessionEntry {
  id: string;
  runNumber: number;
  command: string;
  stdinUsed: string;
  stdout: string;
  stderr: string;
  chunks?: LiveTerminalChunk[];
  compileOutput: string;
  compilerReport?: ParsedCompilerReport | null;
  statusId: number;
  statusDescription: string;
  success: boolean;
  time: string | null;
  memory: number | null;
  timestamp: string;
}

interface LiveTerminalChunk {
  kind: "stdout" | "stderr" | "stdin" | "info";
  text: string;
}

interface ActiveTerminalSession {
  id: string;
  runNumber: number;
  command: string;
  stage: InteractiveCStage;
  chunks: LiveTerminalChunk[];
  awaitingInputFn: string | null;
}

type ProblemTab = "problem" | "hints" | "solution";
type TerminalTab = "terminal" | "tests" | "compilation";
type MobileWorkspaceView = "problem" | "editor" | "terminal";

export function IntegratedCWorkspace({
  question,
  isCompleted,
  onProgressUpdated,
  onPrevQuestion,
  onNextQuestion,
  hasPrev = false,
  hasNext = false,
  allowManualComplete = false,
  layoutMode = "split",
  externalCodeRequest = null
}: IntegratedCWorkspaceProps) {
  // Editor state + fresh stdin state (never prefilled or reused across runs)
  const [code, setCode] = useState<string>(question.starterCode);
  const [terminalInput, setTerminalInput] = useState<string>("");

  // Left panel tabs
  const [problemTab, setProblemTab] = useState<ProblemTab>("problem");
  const [revealedHints, setRevealedHints] = useState<number>(0);
  const [showSolution, setShowSolution] = useState<boolean>(false);

  // Mobile responsive tab + visualViewport state (handles iOS Safari & Android Chrome keyboards)
  const [mobileView, setMobileView] = useState<MobileWorkspaceView>("editor");
  const [isMobileViewport, setIsMobileViewport] = useState<boolean>(false);
  const [visualHeight, setVisualHeight] = useState<number>(700);
  const [keyboardOpen, setKeyboardOpen] = useState<boolean>(false);

  // Unified VS Code-style Bottom Terminal state
  const [terminalTab, setTerminalTab] = useState<TerminalTab>("terminal");
  const [isTerminalCollapsed, setIsTerminalCollapsed] = useState<boolean>(false);
  const [terminalHeight, setTerminalHeight] = useState<number>(260);
  const [terminalHistory, setTerminalHistory] = useState<TerminalSessionEntry[]>([]);
  const [activeSession, setActiveSession] = useState<ActiveTerminalSession | null>(null);
  const [awaitingInput, setAwaitingInput] = useState<boolean>(false);

  // Execution state
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [isTesting, setIsTesting] = useState<boolean>(false);
  const [compilerReport, setCompilerReport] = useState<ParsedCompilerReport | null>(null);
  const [testSummary, setTestSummary] = useState<{
    allPassed: boolean;
    compileError: string | null;
    providerError: string | null;
    results: CTestRunResult[];
  } | null>(null);

  const [notice, setNotice] = useState<string | null>(null);

  // Refs for resizing, auto-scroll, focusing terminal input, and interactive C runner
  const isResizingRef = useRef<boolean>(false);
  const dragStartYRef = useRef<number>(0);
  const dragStartHeightRef = useRef<number>(260);
  const runCounterRef = useRef<number>(0);
  const terminalScrollRef = useRef<HTMLDivElement | null>(null);
  const terminalInputRef = useRef<HTMLInputElement | null>(null);
  const interactiveRunnerRef = useRef<InteractiveCRunner | null>(null);
  const activeSessionRef = useRef<ActiveTerminalSession | null>(null);

  useEffect(() => {
    activeSessionRef.current = activeSession;
  }, [activeSession]);

  // Track mobile breakpoint & visualViewport (virtual keyboard open/close)
  useEffect(() => {
    if (typeof window === "undefined") return;
    const updateViewport = () => {
      const mobile = window.innerWidth < 1024;
      setIsMobileViewport(mobile);
      const vv = window.visualViewport;
      const vh = vv ? vv.height : window.innerHeight;
      setVisualHeight(vh);
      const kbOpen = mobile && window.innerHeight - vh > 120;
      setKeyboardOpen(kbOpen);
      if (kbOpen && terminalScrollRef.current) {
        requestAnimationFrame(() => {
          if (terminalScrollRef.current) {
            terminalScrollRef.current.scrollTop = terminalScrollRef.current.scrollHeight;
          }
        });
      }
    };

    updateViewport();
    window.addEventListener("resize", updateViewport);
    window.visualViewport?.addEventListener("resize", updateViewport);
    window.visualViewport?.addEventListener("scroll", updateViewport);
    return () => {
      window.removeEventListener("resize", updateViewport);
      window.visualViewport?.removeEventListener("resize", updateViewport);
      window.visualViewport?.removeEventListener("scroll", updateViewport);
    };
  }, []);

  // Pre-warm the shared C WASM runtime in the background and detach (do not kill) on unmount
  useEffect(() => {
    if (!interactiveRunnerRef.current) {
      interactiveRunnerRef.current = new InteractiveCRunner();
    }
    const runner = interactiveRunnerRef.current;
    const initialNeedsAsyncify = codeLikelyNeedsInteractiveStdin(
      question.starterCode
    );
    const timer = window.setTimeout(() => {
      runner.prewarm(initialNeedsAsyncify);
    }, 350);

    return () => {
      window.clearTimeout(timer);
      runner.detach();
      interactiveRunnerRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Reset pending stdin cleanly whenever the active question changes
  useEffect(() => {
    const progress = getCodeLabProgress();
    const saved = progress.savedCode[question.id];

    if (isRunning) {
      interactiveRunnerRef.current?.stop();
    }

    setCode(saved?.code ?? question.starterCode);
    setTerminalInput("");
    setProblemTab("problem");
    setRevealedHints(0);
    setShowSolution(false);
    setCompilerReport(null);
    setTestSummary(null);
    setActiveSession(null);
    setAwaitingInput(false);
    setIsRunning(false);
    setTerminalTab("terminal");

    if (!question.isDemoOnly) {
      const updated = touchExerciseOpened({
        id: question.id,
        track: question.track,
        title: question.title,
        topic: question.topic,
        unitId: question.unitId,
        topicId: question.topicId
      });
      onProgressUpdated?.(updated);
    }

    // Lazily pre-warm Binaryen only when the opened question actually reads stdin
    const nextCode = saved?.code ?? question.starterCode;
    if (interactiveRunnerRef.current && codeLikelyNeedsInteractiveStdin(nextCode)) {
      const timer = window.setTimeout(() => {
        interactiveRunnerRef.current?.prewarm(true);
      }, 250);
      return () => window.clearTimeout(timer);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [question.id]);

  // Allow parent topic tutorials to load an example directly into the editor
  useEffect(() => {
    if (!externalCodeRequest) return;
    if (isRunning) {
      interactiveRunnerRef.current?.stop();
    }
    setCode(externalCodeRequest.code);
    setCompilerReport(null);
    setTerminalTab("terminal");
    setIsTerminalCollapsed(false);
    setMobileView("editor");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [externalCodeRequest?.token]);

  // Keep unified terminal scrolled to newest session output
  useEffect(() => {
    if (terminalTab === "terminal" && !isTerminalCollapsed && terminalScrollRef.current) {
      terminalScrollRef.current.scrollTop = terminalScrollRef.current.scrollHeight;
    }
  }, [terminalHistory, activeSession, awaitingInput, isRunning, terminalTab, isTerminalCollapsed]);

  // Global mouse listeners for smooth vertical terminal resizing
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isResizingRef.current) return;
      const deltaY = dragStartYRef.current - e.clientY;
      const nextHeight = Math.max(170, Math.min(460, dragStartHeightRef.current + deltaY));
      setTerminalHeight(nextHeight);
    };

    const handleMouseUp = () => {
      if (isResizingRef.current) {
        isResizingRef.current = false;
        document.body.style.userSelect = "";
        document.body.style.cursor = "";
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, []);

  const startResize = (e: React.MouseEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (isTerminalCollapsed) {
      setIsTerminalCollapsed(false);
    }
    isResizingRef.current = true;
    dragStartYRef.current = e.clientY;
    dragStartHeightRef.current = terminalHeight;
    document.body.style.userSelect = "none";
    document.body.style.cursor = "row-resize";
  };

  const showToast = useCallback((msg: string) => {
    setNotice(msg);
    setTimeout(() => {
      setNotice((curr) => (curr === msg ? null : curr));
    }, 2600);
  }, []);

  const handleCodeChange = (nextCode: string) => {
    setCode(nextCode);
    saveExerciseWorkspaceCode(question.id, {
      code: nextCode
    });
  };

  const handleSaveProgress = () => {
    if (!getActiveStudentProfile().isAuthenticated) {
      showToast("Sign in or register to save your progress.");
      return;
    }
    const next = saveExerciseWorkspaceCode(question.id, {
      code
    });
    onProgressUpdated?.(next);
    showToast("Code saved to your student account.");
  };

  const handleReset = () => {
    if (isRunning) {
      interactiveRunnerRef.current?.stop();
    }
    setCode(question.starterCode);
    setTerminalInput("");
    setCompilerReport(null);
    setTestSummary(null);
    setActiveSession(null);
    setAwaitingInput(false);
    setIsRunning(false);
    const next = clearExerciseSavedCode(question.id);
    onProgressUpdated?.(next);
    showToast("Workspace reset to starter code.");
  };

  const handleClearTerminal = () => {
    setTerminalHistory([]);
    setCompilerReport(null);
    setTerminalInput("");
    if (!isRunning) {
      setActiveSession(null);
      setAwaitingInput(false);
    }
  };

  const handleStopCode = () => {
    if (!isRunning) return;
    interactiveRunnerRef.current?.stop();
  };

  const finalizeSessionToHistory = useCallback(
    (
      session: ActiveTerminalSession,
      opts: {
        statusId: number;
        statusDescription: string;
        success: boolean;
        compileOutput?: string;
        compilerReport?: ParsedCompilerReport | null;
        time?: string | null;
      }
    ) => {
      const stdout = session.chunks
        .filter((c) => c.kind === "stdout")
        .map((c) => c.text)
        .join("");
      const stderr = session.chunks
        .filter((c) => c.kind === "stderr")
        .map((c) => c.text)
        .join("");
      const stdinUsed = session.chunks
        .filter((c) => c.kind === "stdin")
        .map((c) => c.text)
        .join("");

      const entry: TerminalSessionEntry = {
        id: session.id,
        runNumber: session.runNumber,
        command: opts.statusId === 6 ? "tcc main.c -o program" : session.command,
        stdinUsed,
        stdout,
        stderr,
        chunks: session.chunks,
        compileOutput: opts.compileOutput ?? "",
        compilerReport: opts.compilerReport ?? null,
        statusId: opts.statusId,
        statusDescription: opts.statusDescription,
        success: opts.success,
        time: opts.time ?? null,
        memory: null,
        timestamp: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit"
        })
      };

      setTerminalHistory((prev) => [...prev.slice(-19), entry]);
      setActiveSession(null);
      setAwaitingInput(false);
      setIsRunning(false);
    },
    []
  );

  const handleRunCode = async () => {
    if (isRunning || isTesting) return;

    if (!code.trim()) {
      showToast("Please write some C code before running.");
      return;
    }

    setTerminalInput("");
    setAwaitingInput(false);
    setIsRunning(true);
    setCompilerReport(null);
    setIsTerminalCollapsed(false);
    setTerminalTab("terminal");
    setMobileView("terminal");

    saveExerciseWorkspaceCode(question.id, { code });

    const runNum = ++runCounterRef.current;
    const initialSession: ActiveTerminalSession = {
      id: `run-${runNum}-${Date.now()}`,
      runNumber: runNum,
      command: "./program",
      stage: "loading",
      chunks: [],
      awaitingInputFn: null
    };
    activeSessionRef.current = initialSession;
    setActiveSession(initialSession);

    if (!interactiveRunnerRef.current) {
      interactiveRunnerRef.current = new InteractiveCRunner();
    }

    interactiveRunnerRef.current.start(code, {
      onStage: (stage, warnings) => {
        if (warnings) {
          const parsedWarn = parseGccDiagnostics(warnings, code);
          setCompilerReport(parsedWarn);
        }
        const prev = activeSessionRef.current;
        if (prev) {
          const next = { ...prev, stage };
          activeSessionRef.current = next;
          setActiveSession(next);
        }
      },
      onStdout: (text) => {
        const prev = activeSessionRef.current;
        if (prev) {
          const next = {
            ...prev,
            chunks: [...prev.chunks, { kind: "stdout" as const, text }]
          };
          activeSessionRef.current = next;
          setActiveSession(next);
        }
      },
      onStderr: (text) => {
        const prev = activeSessionRef.current;
        if (prev) {
          const next = {
            ...prev,
            chunks: [...prev.chunks, { kind: "stderr" as const, text }]
          };
          activeSessionRef.current = next;
          setActiveSession(next);
        }
      },
      onStdinRequest: (fnName) => {
        setAwaitingInput(true);
        setTerminalTab("terminal");
        setIsTerminalCollapsed(false);
        setMobileView("terminal");
        const prev = activeSessionRef.current;
        if (prev) {
          const next = { ...prev, awaitingInputFn: fnName };
          activeSessionRef.current = next;
          setActiveSession(next);
        }
        setTimeout(() => {
          terminalInputRef.current?.focus();
          terminalInputRef.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
        }, 80);
      },
      onCompileError: (compileOutput) => {
        const parsedReport = parseGccDiagnostics(compileOutput, code);
        setCompilerReport(parsedReport);
        const curr = activeSessionRef.current ?? initialSession;
        finalizeSessionToHistory(curr, {
          statusId: 6,
          statusDescription: "Compilation Error",
          success: false,
          compileOutput,
          compilerReport: parsedReport,
          time: null
        });
      },
      onDone: ({ exitCode, runtimeError, elapsedSec, stopped }) => {
        const curr = activeSessionRef.current ?? initialSession;
        const nextChunks = runtimeError
          ? [...curr.chunks, { kind: "stderr" as const, text: `${runtimeError}\n` }]
          : curr.chunks;
        const finalizedSession = { ...curr, chunks: nextChunks, awaitingInputFn: null };

        finalizeSessionToHistory(finalizedSession, {
          statusId: stopped ? 130 : exitCode === 0 ? 3 : 11,
          statusDescription: stopped
            ? "Stopped by User"
            : exitCode === 0
            ? "Accepted"
            : `Exited with code ${exitCode}`,
          success: !stopped && exitCode === 0 && !runtimeError,
          time: elapsedSec
        });

        if (!stopped && !question.isDemoOnly && getActiveStudentProfile().isAuthenticated) {
          const runClean = exitCode === 0 && !runtimeError;
          const stdoutText = finalizedSession.chunks
            .filter((c) => c.kind === "stdout")
            .map((c) => c.text)
            .join("");
          const codeWasEdited = code.trim() !== question.starterCode.trim();
          const hasTests = question.testCases.length > 0;
          const matchesExpected = hasTests
            ? question.testCases.some(
                (tc) =>
                  outputsMatch(stdoutText, tc.expectedStdout) &&
                  (tc.stdin.trim() === "" ||
                    finalizedSession.chunks.some((c) => c.kind === "stdin"))
              )
            : codeWasEdited || stdoutText.trim().length > 0;

          const didSolve = runClean && matchesExpected;

          const updated = recordExerciseAttempt({
            id: question.id,
            track: question.track,
            title: question.title,
            topic: question.topic,
            difficulty: question.difficulty,
            passed: didSolve,
            unitId: question.unitId,
            topicId: question.topicId
          });
          onProgressUpdated?.(updated);

          if (didSolve) {
            showToast("Exercise marked as Solved in My Progress!");
          } else if (runClean && hasTests) {
            showToast("Ran cleanly! Click Run Tests to verify & mark Solved.");
          }
        }
      }
    });
  };

  const handleTerminalInputSubmit = () => {
    if (!isRunning || !awaitingInput) return;
    const raw = terminalInput;
    const payload = raw.endsWith("\n") ? raw : `${raw}\n`;
    setTerminalInput("");
    setAwaitingInput(false);

    const prev = activeSessionRef.current;
    if (prev) {
      const next = {
        ...prev,
        awaitingInputFn: null,
        chunks: [...prev.chunks, { kind: "stdin" as const, text: payload }]
      };
      activeSessionRef.current = next;
      setActiveSession(next);
    }

    interactiveRunnerRef.current?.sendInput(payload);
  };

  const handleRunTests = async () => {
    if (isRunning || isTesting || question.testCases.length === 0) return;

    setIsTesting(true);
    setTestSummary(null);
    setCompilerReport(null);
    setIsTerminalCollapsed(false);
    setTerminalTab("tests");
    setMobileView("terminal");

    saveExerciseWorkspaceCode(question.id, { code });

    const evaluation = await evaluateCTestCases(code, question.testCases);
    setTestSummary(evaluation);

    const warnOutput = evaluation.compileError || evaluation.results[0]?.compileOutput || "";
    if (warnOutput) {
      setCompilerReport(parseGccDiagnostics(warnOutput, code));
    }
    if (evaluation.compileError) {
      setTerminalTab("compilation");
    }

    if (!evaluation.providerError && !question.isDemoOnly) {
      const passedCount = evaluation.results.filter((r) => r.passed).length;
      const updated = recordExerciseAttempt({
        id: question.id,
        track: question.track,
        title: question.title,
        topic: question.topic,
        difficulty: question.difficulty,
        passed: evaluation.allPassed,
        passedTests: passedCount,
        totalTests: question.testCases.length,
        unitId: question.unitId,
        topicId: question.topicId
      });
      onProgressUpdated?.(updated);

      if (evaluation.allPassed) {
        showToast("All test cases passed! Marked as Completed.");
      }
    }

    setIsTesting(false);
  };

  const handleManualToggleComplete = () => {
    if (!question.unitId || !question.topicId) return;
    const updated = toggleCollegeQuestionCompleted({
      id: question.id,
      unitId: question.unitId,
      topicId: question.topicId,
      title: question.title,
      topic: question.topic,
      difficulty: question.difficulty
    });
    onProgressUpdated?.(updated);
    showToast(
      updated.collegeCompletedQuestions[question.id]
        ? "Question marked Completed."
        : "Completion status cleared."
    );
  };

  const editorHeightPx = isTerminalCollapsed ? 480 : Math.max(230, 530 - terminalHeight);
  const mobileEditorHeightPx = Math.max(
    240,
    Math.min(480, visualHeight - (keyboardOpen ? 190 : 280))
  );
  const mobileTerminalHeightPx = Math.max(
    220,
    Math.min(520, visualHeight - (keyboardOpen ? 185 : 250))
  );
  const effectiveTerminalHeightPx = isMobileViewport ? mobileTerminalHeightPx : terminalHeight;

  return (
    <div className="space-y-3 lg:space-y-0">
      {/* =========================================================
          MOBILE WORKSPACE BAR (< lg): TABS + STICKY RUN/STOP/RESET
          ========================================================= */}
      <div className="lg:hidden sticky top-[56px] z-30 bg-white/95 backdrop-blur-xs rounded-2xl border border-gray-200/90 p-2 shadow-xs space-y-2">
        <div
          className="grid grid-cols-3 gap-1 bg-[#FAF9F5] p-1 rounded-xl border border-gray-200/80"
          role="tablist"
          aria-label="Mobile workspace view"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mobileView === "problem"}
            onClick={() => setMobileView("problem")}
            className={`inline-flex items-center justify-center gap-1 py-2 px-1.5 rounded-lg text-xs font-bold transition-colors min-h-[38px] ${
              mobileView === "problem"
                ? "bg-[#202124] text-white shadow-2xs"
                : "text-gray-700 hover:bg-white"
            }`}
          >
            <BookOpen
              className={`w-3.5 h-3.5 shrink-0 ${
                mobileView === "problem" ? "text-[#F6C900]" : "text-gray-500"
              }`}
            />
            <span className="truncate">Problem</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={mobileView === "editor"}
            onClick={() => setMobileView("editor")}
            className={`inline-flex items-center justify-center gap-1 py-2 px-1.5 rounded-lg text-xs font-bold transition-colors min-h-[38px] ${
              mobileView === "editor"
                ? "bg-[#202124] text-white shadow-2xs"
                : "text-gray-700 hover:bg-white"
            }`}
          >
            <Code2
              className={`w-3.5 h-3.5 shrink-0 ${
                mobileView === "editor" ? "text-[#F6C900]" : "text-gray-500"
              }`}
            />
            <span className="truncate">Editor</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={mobileView === "terminal"}
            onClick={() => {
              setMobileView("terminal");
              setIsTerminalCollapsed(false);
            }}
            className={`inline-flex items-center justify-center gap-1 py-2 px-1.5 rounded-lg text-xs font-bold transition-colors min-h-[38px] ${
              mobileView === "terminal"
                ? "bg-[#202124] text-white shadow-2xs"
                : awaitingInput
                ? "bg-amber-50 text-amber-900 border border-amber-300"
                : "text-gray-700 hover:bg-white"
            }`}
          >
            <TerminalIcon
              className={`w-3.5 h-3.5 shrink-0 ${
                mobileView === "terminal"
                  ? "text-[#F6C900]"
                  : awaitingInput
                  ? "text-amber-600"
                  : "text-gray-500"
              }`}
            />
            <span className="truncate">Terminal</span>
            {(isRunning || awaitingInput) && (
              <span
                className={`w-2 h-2 rounded-full shrink-0 ${
                  awaitingInput ? "bg-amber-500 animate-pulse" : "bg-emerald-400 animate-pulse"
                }`}
              />
            )}
          </button>
        </div>

        {/* Always-accessible Run / Stop / Reset / Test row on 320px+ */}
        <div className="flex items-center justify-between gap-1.5 flex-wrap">
          <div className="flex items-center gap-1.5 flex-wrap">
            {isRunning ? (
              <button
                type="button"
                onClick={handleStopCode}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-rose-600 hover:bg-rose-700 text-white text-xs font-extrabold shadow-xs min-h-[38px]"
              >
                <Square className="w-3 h-3 fill-white" />
                <span>Stop</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={handleRunCode}
                disabled={isTesting}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#202124] hover:bg-black disabled:opacity-60 text-white text-xs font-extrabold shadow-xs min-h-[38px]"
              >
                <Play className="w-3.5 h-3.5 text-[#F6C900] fill-[#F6C900]" />
                <span>Run</span>
              </button>
            )}

            {question.testCases.length > 0 && (
              <button
                type="button"
                onClick={handleRunTests}
                disabled={isRunning || isTesting}
                className="inline-flex items-center gap-1 px-3 py-2 rounded-full bg-[#F6C900] hover:bg-[#E5BA00] disabled:opacity-60 text-[#202124] text-xs font-extrabold shadow-xs min-h-[38px]"
              >
                {isTesting ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <CheckCircle2 className="w-3.5 h-3.5" />
                )}
                <span>Tests</span>
              </button>
            )}
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1 px-2.5 py-2 rounded-full bg-white border border-gray-200 hover:bg-gray-100 text-xs font-bold text-gray-800 min-h-[38px]"
              aria-label="Reset code"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
            <button
              type="button"
              onClick={handleSaveProgress}
              className="inline-flex items-center gap-1 px-2.5 py-2 rounded-full bg-white border border-gray-200 hover:bg-gray-100 text-xs font-bold text-[#202124] min-h-[38px]"
              aria-label="Save progress"
            >
              <Save className="w-3.5 h-3.5" />
              <span className="hidden xs:inline">Save</span>
            </button>
          </div>
        </div>

        {notice && (
          <div className="px-2.5 py-1 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] font-bold text-center">
            {notice}
          </div>
        )}
      </div>

      <div
        className={
          layoutMode === "stacked"
            ? "flex flex-col gap-5"
            : "grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch"
        }
      >
      {/* =========================================================
          LEFT / TOP PANEL: PROBLEM DESCRIPTION, EXAMPLES, HINTS, SOLUTION
          ========================================================= */}
      <div
        className={`${
          mobileView === "problem" ? "flex" : "hidden"
        } lg:flex ${
          layoutMode === "stacked" ? "w-full" : "lg:col-span-5"
        } bg-white rounded-3xl border border-gray-200/80 p-4 sm:p-6 shadow-[0_4px_20px_rgba(0,0,0,0.04)] flex-col justify-between space-y-5`}
      >
        <div className="space-y-4">
          {/* Top Metadata Badges & Prev/Next Controls */}
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div className="flex items-center flex-wrap gap-1.5">
              {question.categoryLabel && (
                <span className="px-2.5 py-0.5 rounded-full bg-gray-100 text-gray-800 text-[11px] font-bold">
                  {question.categoryLabel}
                </span>
              )}
              {question.questionTypeLabel && (
                <span className="px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200/70 text-amber-900 text-[11px] font-bold">
                  {question.questionTypeLabel}
                </span>
              )}
              <DifficultyBadge difficulty={question.difficulty} />
              {isCompleted && !question.isDemoOnly && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[11px] font-bold">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Completed
                </span>
              )}
            </div>

            {(onPrevQuestion || onNextQuestion) && (
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={onPrevQuestion}
                  disabled={!hasPrev}
                  className="inline-flex items-center gap-0.5 px-2.5 py-1 rounded-full border border-gray-200 bg-white hover:bg-gray-50 disabled:opacity-40 text-xs font-bold text-[#202124]"
                  title="Previous Question"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  <span>Prev</span>
                </button>
                <button
                  type="button"
                  onClick={onNextQuestion}
                  disabled={!hasNext}
                  className="inline-flex items-center gap-0.5 px-2.5 py-1 rounded-full border border-gray-200 bg-white hover:bg-gray-50 disabled:opacity-40 text-xs font-bold text-[#202124]"
                  title="Next Question"
                >
                  <span>Next</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>

          <h2 className="text-xl sm:text-2xl font-black text-[#202124] leading-snug">
            {question.title}
          </h2>

          {/* Tabs: Problem | Hints | Solution */}
          <div className="flex items-center gap-1.5 border-b border-gray-100 pb-3">
            {[
              { key: "problem", label: "Problem", icon: BookOpen },
              { key: "hints", label: `Hints (${question.hints.length})`, icon: Lightbulb },
              { key: "solution", label: "Show Solution", icon: FlaskConical }
            ].map((tab) => {
              const Icon = tab.icon;
              const active = problemTab === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setProblemTab(tab.key as ProblemTab)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
                    active
                      ? "bg-[#202124] text-white"
                      : "bg-gray-50 text-gray-600 hover:bg-gray-100"
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${active ? "text-[#F6C900]" : ""}`} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Problem Tab */}
          {problemTab === "problem" && (
            <div className="space-y-4 text-sm sm:text-[15px] text-[#202124]">
              <div>
                <h3 className="text-xs font-black uppercase tracking-wider text-gray-600 mb-1.5">
                  Problem Statement
                </h3>
                <p className="leading-relaxed whitespace-pre-line text-[#202124]">
                  {question.problemDescription}
                </p>
              </div>

              {question.conceptTested && (
                <div className="px-3.5 py-2.5 rounded-2xl bg-[#FFF9E8] border border-amber-200/70">
                  <span className="text-[11px] font-black uppercase tracking-wider text-amber-800 block">
                    Concept Tested
                  </span>
                  <p className="text-[13px] sm:text-sm font-semibold text-[#202124] mt-0.5">
                    {question.conceptTested}
                  </p>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-3.5 rounded-2xl bg-gray-50/90 border border-gray-200/70">
                  <h4 className="text-[11px] font-black uppercase tracking-wider text-gray-600 mb-1">
                    Input Format
                  </h4>
                  <p className="text-[13px] sm:text-sm text-[#202124] whitespace-pre-line leading-relaxed">
                    {question.inputFormat}
                  </p>
                </div>
                <div className="p-3.5 rounded-2xl bg-gray-50/90 border border-gray-200/70">
                  <h4 className="text-[11px] font-black uppercase tracking-wider text-gray-600 mb-1">
                    Output Format
                  </h4>
                  <p className="text-[13px] sm:text-sm text-[#202124] whitespace-pre-line leading-relaxed">
                    {question.outputFormat}
                  </p>
                </div>
              </div>

              {question.examples.length > 0 && (
                <div className="space-y-2">
                  <h4 className="text-xs font-black uppercase tracking-wider text-gray-600">
                    Examples
                  </h4>
                  {question.examples.map((ex, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-2xl bg-[#FAF9F5] border border-gray-200/70 space-y-2"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-bold text-[#202124]">
                          Example {idx + 1}
                        </span>
                        {ex.input && ex.input !== "(none)" && (
                          <button
                            type="button"
                            onClick={() => {
                              setIsTerminalCollapsed(false);
                              setTerminalTab("terminal");
                              setMobileView("terminal");
                              if (isRunning && awaitingInput) {
                                setTerminalInput(ex.input);
                                showToast("Sample input inserted. Press Enter in Terminal.");
                                setTimeout(() => terminalInputRef.current?.focus(), 30);
                              } else {
                                if (typeof navigator !== "undefined" && navigator.clipboard) {
                                  navigator.clipboard.writeText(ex.input).catch(() => {});
                                }
                                showToast("Sample input copied! Run Code and paste in Terminal.");
                              }
                            }}
                            className="text-[11px] font-bold text-amber-800 hover:underline"
                          >
                            Use Input in Terminal
                          </button>
                        )}
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono">
                        <div>
                          <span className="text-[10px] font-sans font-bold uppercase text-gray-400 block mb-0.5">
                            Example Input
                          </span>
                          <pre className="p-2 rounded-xl bg-white border border-gray-200 text-gray-800 whitespace-pre-wrap">
                            {ex.input}
                          </pre>
                        </div>
                        <div>
                          <span className="text-[10px] font-sans font-bold uppercase text-gray-400 block mb-0.5">
                            Expected Output
                          </span>
                          <pre className="p-2 rounded-xl bg-white border border-gray-200 text-gray-800 whitespace-pre-wrap">
                            {ex.output}
                          </pre>
                        </div>
                      </div>
                      {ex.explanation && (
                        <p className="text-[11px] text-gray-600">{ex.explanation}</p>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {question.constraints.length > 0 && (
                <div>
                  <h4 className="text-xs font-black uppercase tracking-wider text-gray-600 mb-1.5">
                    Constraints
                  </h4>
                  <ul className="space-y-1.5 text-[13px] sm:text-sm text-[#202124]">
                    {question.constraints.map((c, idx) => (
                      <li key={idx} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#F6C900] shrink-0" />
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {/* Hints Tab */}
          {problemTab === "hints" && (
            <div className="space-y-3">
              <p className="text-xs text-gray-500">
                Reveal hints step-by-step before checking the reference solution.
              </p>
              {question.hints.map((hint, idx) => {
                const unlocked = idx < revealedHints;
                return (
                  <div
                    key={idx}
                    className="p-3.5 rounded-2xl bg-amber-50/70 border border-amber-200/70 space-y-1"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-black text-amber-900">
                        Hint {idx + 1}
                      </span>
                      {!unlocked && (
                        <button
                          type="button"
                          onClick={() => setRevealedHints(idx + 1)}
                          className="text-xs font-bold text-[#202124] underline"
                        >
                          Reveal
                        </button>
                      )}
                    </div>
                    {unlocked ? (
                      <p className="text-xs sm:text-sm text-gray-800 leading-relaxed">
                        {hint}
                      </p>
                    ) : (
                      <p className="text-xs text-gray-400 italic">Hidden — click Reveal</p>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* Hidden Initially Reference Solution Tab */}
          {problemTab === "solution" && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-[#FAF9F5] border border-gray-200/70 space-y-1.5">
                <h3 className="text-xs font-black uppercase text-gray-500">
                  Simple Explanation
                </h3>
                <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                  {question.solutionExplanation}
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#202124]">
                    {question.testCases.length > 0
                      ? "Judge-Compatible Reference Solution"
                      : "Reference Solution"}
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowSolution((v) => !v)}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gray-100 hover:bg-gray-200 text-xs font-bold text-[#202124]"
                  >
                    {showSolution ? (
                      <>
                        <EyeOff className="w-3.5 h-3.5" />
                        <span>Hide Solution</span>
                      </>
                    ) : (
                      <>
                        <Eye className="w-3.5 h-3.5" />
                        <span>Show Solution</span>
                      </>
                    )}
                  </button>
                </div>

                {showSolution ? (
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <pre className="p-4 rounded-2xl bg-[#121316] text-gray-100 text-xs font-mono overflow-x-auto leading-relaxed">
                        {question.sampleSolution}
                      </pre>
                      <button
                        type="button"
                        onClick={() => {
                          handleCodeChange(question.sampleSolution);
                          showToast("Reference code loaded into editor.");
                        }}
                        className="px-4 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-xs font-bold text-amber-900 hover:bg-amber-100"
                      >
                        Load into Editor
                      </button>
                    </div>

                    {question.friendlyDemoCode && (
                      <div className="space-y-2 pt-3 border-t border-gray-100">
                        <div className="flex items-center justify-between flex-wrap gap-1">
                          <span className="text-xs font-bold text-[#202124]">
                            Beginner Interactive Console Version
                          </span>
                          <span className="text-[10px] font-semibold text-gray-500">
                            For Terminal practice (includes friendly prompts &amp; labels)
                          </span>
                        </div>
                        <pre className="p-4 rounded-2xl bg-[#121316] text-gray-100 text-xs font-mono overflow-x-auto leading-relaxed">
                          {question.friendlyDemoCode}
                        </pre>
                        <button
                          type="button"
                          onClick={() => {
                            handleCodeChange(question.friendlyDemoCode || question.sampleSolution);
                            setTerminalInput("");
                            showToast("Interactive version loaded into editor.");
                          }}
                          className="px-4 py-1.5 rounded-full bg-[#F6C900] text-xs font-extrabold text-[#202124] hover:bg-[#E5BA00]"
                        >
                          Load Interactive Version
                        </button>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="p-4 rounded-2xl border border-dashed border-gray-200 bg-gray-50 text-xs text-gray-500 text-center">
                    Reference solution is hidden initially. Click <strong>Show Solution</strong> to view.
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Manual Complete / Footer Bar on Left Panel */}
        {allowManualComplete && !question.isDemoOnly && (
          <div className="pt-3 border-t border-gray-100 flex items-center justify-between gap-2">
            <span className="text-[11px] text-gray-500">
              Passing all test cases marks complete automatically.
            </span>
            <button
              type="button"
              onClick={handleManualToggleComplete}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold border transition-all shrink-0 ${
                isCompleted
                  ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                  : "bg-white text-[#202124] border-gray-200 hover:bg-gray-50"
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>{isCompleted ? "Marked Completed" : "Mark Completed"}</span>
            </button>
          </div>
        )}
      </div>

      {/* =========================================================
          RIGHT PANEL: UNIFIED VS CODE-LIKE EDITOR + ONE TERMINAL
          ========================================================= */}
      <div
        onKeyDownCapture={(e) => {
          if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
            e.preventDefault();
            handleRunCode();
          }
        }}
        className={`${
          mobileView === "editor" || mobileView === "terminal" ? "flex" : "hidden"
        } lg:flex ${
          layoutMode === "stacked" ? "w-full" : "lg:col-span-7"
        } bg-white rounded-3xl border border-gray-200/90 shadow-[0_4px_20px_rgba(0,0,0,0.04)] overflow-hidden flex-col`}
      >
        {/* Top Integrated Action Bar (Desktop; mobile uses sticky bar above) */}
        <div className="hidden lg:flex px-4 py-2.5 bg-[#FAF9F5] border-b border-gray-200 flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            {isRunning ? (
              <button
                type="button"
                onClick={handleStopCode}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-rose-600 hover:bg-rose-700 text-white text-xs font-extrabold shadow-xs transition-all"
              >
                <Square className="w-3.5 h-3.5 fill-white" />
                <span>Stop</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={handleRunCode}
                disabled={isTesting}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#202124] hover:bg-black disabled:opacity-60 text-white text-xs font-extrabold shadow-xs transition-all"
              >
                <Play className="w-3.5 h-3.5 text-[#F6C900] fill-[#F6C900]" />
                <span>Run Code</span>
              </button>
            )}

            {question.testCases.length > 0 && (
              <button
                type="button"
                onClick={handleRunTests}
                disabled={isRunning || isTesting}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F6C900] hover:bg-[#E5BA00] disabled:opacity-60 text-[#202124] text-xs font-extrabold shadow-xs transition-all"
              >
                {isTesting ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <CheckCircle2 className="w-3.5 h-3.5" />
                )}
                <span>
                  {isTesting
                    ? "Evaluating..."
                    : `Run Test Cases (${question.testCases.length})`}
                </span>
              </button>
            )}
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {notice && (
              <span className="px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] font-bold">
                {notice}
              </span>
            )}
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white border border-gray-200 hover:bg-gray-100 text-xs font-bold text-gray-800"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
            <button
              type="button"
              onClick={handleSaveProgress}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white border border-gray-200 hover:bg-gray-100 text-xs font-bold text-[#202124]"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Save Progress</span>
            </button>
          </div>
        </div>

        {/* C Editor Surface */}
        <div
          className={`${
            mobileView === "editor" ? "block" : "hidden"
          } lg:block p-2 sm:p-3 bg-gray-50/40`}
        >
          <CodeEditorPane
            language="c"
            fileName="main.c"
            value={code}
            onChange={handleCodeChange}
            onRunShortcut={handleRunCode}
            height={`${isMobileViewport ? mobileEditorHeightPx : editorHeightPx}px`}
            minHeight="220px"
            highlightedLine={compilerReport?.primaryLine ?? null}
            highlightedSeverity={compilerReport?.hasError ? "error" : "warning"}
          />
        </div>

        {/* Resizable Drag Divider Between Editor & Bottom Panel (Desktop only) */}
        <div
          role="separator"
          aria-orientation="horizontal"
          aria-label="Drag to resize terminal"
          onMouseDown={startResize}
          className="hidden lg:flex h-2.5 bg-[#FAF9F5] hover:bg-amber-50 border-y border-gray-200 items-center justify-center cursor-row-resize transition-colors select-none"
          title="Drag vertically to resize terminal"
        >
          <GripHorizontal className="w-4 h-3.5 text-gray-400" />
        </div>

        {/* BOTTOM PANEL: ONE CLEAN VS CODE TERMINAL (+ TEST CASES + COMPILATION ERRORS) */}
        <div
          className={`${
            mobileView === "terminal" ? "flex" : "hidden"
          } lg:flex flex-col bg-white`}
        >
          <div className="px-3.5 py-2 bg-[#FAF9F5] border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
            <div
              className="flex items-center gap-1 flex-wrap"
              role="tablist"
              aria-label="Workspace Terminal Tabs"
            >
              <button
                type="button"
                role="tab"
                aria-selected={terminalTab === "terminal"}
                onClick={() => {
                  setTerminalTab("terminal");
                  setIsTerminalCollapsed(false);
                }}
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold transition-colors ${
                  terminalTab === "terminal" && !isTerminalCollapsed
                    ? "bg-[#202124] text-white"
                    : "bg-white text-gray-700 border border-gray-200 hover:bg-gray-50"
                }`}
              >
                <TerminalIcon
                  className={`w-3 h-3 ${terminalTab === "terminal" ? "text-[#F6C900]" : ""}`}
                />
                <span>Terminal</span>
                {terminalHistory.length > 0 && (
                  <span className="text-[10px] opacity-75">({terminalHistory.length})</span>
                )}
              </button>

              {question.testCases.length > 0 && (
                <button
                  type="button"
                  role="tab"
                  aria-selected={terminalTab === "tests"}
                  onClick={() => {
                    setTerminalTab("tests");
                    setIsTerminalCollapsed(false);
                  }}
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold transition-colors ${
                    terminalTab === "tests" && !isTerminalCollapsed
                      ? "bg-[#202124] text-white"
                      : "bg-white text-gray-700 border border-gray-200 hover:bg-gray-50"
                  }`}
                >
                  <span>Test Cases ({question.testCases.length})</span>
                </button>
              )}

              <button
                type="button"
                role="tab"
                aria-selected={terminalTab === "compilation"}
                onClick={() => {
                  setTerminalTab("compilation");
                  setIsTerminalCollapsed(false);
                }}
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold transition-colors ${
                  terminalTab === "compilation" && !isTerminalCollapsed
                    ? "bg-[#202124] text-white"
                    : compilerReport?.hasError
                    ? "bg-rose-50 text-rose-700 border border-rose-300"
                    : compilerReport?.hasWarning
                    ? "bg-amber-50 text-amber-900 border border-amber-300"
                    : "bg-white text-gray-700 border border-gray-200 hover:bg-gray-50"
                }`}
              >
                <FileWarning className="w-3 h-3" />
                <span>Compilation Errors</span>
                {compilerReport && compilerReport.diagnostics.length > 0 && (
                  <span
                    className={`px-1.5 py-0 rounded-full text-[10px] font-black ${
                      compilerReport.hasError
                        ? "bg-rose-600 text-white"
                        : "bg-[#F6C900] text-[#202124]"
                    }`}
                  >
                    {compilerReport.diagnostics.length}
                  </span>
                )}
              </button>
            </div>

            <div className="flex items-center gap-1.5 flex-wrap">
              <button
                type="button"
                onClick={() => handleRunCode()}
                disabled={isRunning || isTesting}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white border border-gray-200 hover:bg-gray-100 disabled:opacity-50 text-[11px] font-bold text-[#202124]"
                title="Run Again"
              >
                <RotateCw className="w-3 h-3" />
                <span>Run Again</span>
              </button>

              <button
                type="button"
                onClick={handleClearTerminal}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white border border-gray-200 hover:bg-gray-100 text-[11px] font-bold text-gray-700"
                title="Clear Terminal"
              >
                <Trash2 className="w-3 h-3" />
                <span>Clear Terminal</span>
              </button>

              <button
                type="button"
                onClick={() => setIsTerminalCollapsed((c) => !c)}
                className="hidden lg:inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white border border-gray-200 hover:bg-gray-100 text-[11px] font-bold text-gray-700"
                aria-label={isTerminalCollapsed ? "Expand terminal" : "Collapse terminal"}
              >
                {isTerminalCollapsed ? (
                  <>
                    <ChevronUp className="w-3.5 h-3.5" />
                    <span>Expand</span>
                  </>
                ) : (
                  <>
                    <ChevronDown className="w-3.5 h-3.5" />
                    <span>Collapse</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Terminal Body */}
          {!isTerminalCollapsed && (
            <div
              style={{ height: `${effectiveTerminalHeightPx}px` }}
              className="flex flex-col bg-[#121316] text-gray-100 overflow-hidden"
            >
              {/* TAB 1: UNIFIED INLINE TERMINAL */}
              {terminalTab === "terminal" && (
                <div
                  className="flex-1 flex flex-col min-h-0 cursor-text"
                  onClick={() => {
                    if (isRunning && awaitingInput) {
                      terminalInputRef.current?.focus();
                    }
                  }}
                >
                  <div
                    ref={terminalScrollRef}
                    className="flex-1 overflow-y-auto overscroll-contain p-3.5 sm:p-4 font-mono text-xs sm:text-[13px] space-y-3 leading-relaxed"
                  >
                    {/* Preserved Session Run History (Latest clearly marked) */}
                    {terminalHistory.map((entry, idx) => {
                      const isLatest = !activeSession && idx === terminalHistory.length - 1;
                      return (
                        <div
                          key={entry.id}
                          className={`space-y-1.5 pb-3 border-b border-gray-800/80 last:border-b-0 ${
                            isLatest ? "border-l-2 border-l-[#F6C900] pl-3" : "opacity-80 pl-3"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2 text-[11px] text-gray-400">
                            <span className="flex items-center gap-2 flex-wrap">
                              <span className="font-bold">
                                <span className="text-[#F6C900]">KRE8ECH-CodeLab %</span>{" "}
                                <span className="text-gray-100">{entry.command}</span>
                              </span>
                              {isLatest && (
                                <span className="px-1.5 py-0 rounded bg-[#F6C900]/20 text-[#F6C900] text-[10px] font-bold">
                                  Latest
                                </span>
                              )}
                            </span>
                            <span className="shrink-0">
                              #{entry.runNumber} • {entry.timestamp}
                            </span>
                          </div>

                          {entry.compilerReport && (
                            <CompilerDiagnosticsPanel
                              report={entry.compilerReport}
                              variant="terminal"
                              onJumpToDiagnosticsTab={() => setTerminalTab("compilation")}
                            />
                          )}

                          {entry.statusId !== 6 && entry.chunks && entry.chunks.length > 0 ? (
                            <div className="whitespace-pre-wrap break-words leading-relaxed">
                              {entry.chunks.map((chunk, cIdx) => {
                                if (chunk.kind === "stdin") {
                                  return (
                                    <span key={cIdx} className="text-amber-200 font-semibold">
                                      {chunk.text}
                                    </span>
                                  );
                                }
                                if (chunk.kind === "stderr") {
                                  return (
                                    <span key={cIdx} className="text-rose-300">
                                      {chunk.text}
                                    </span>
                                  );
                                }
                                return (
                                  <span key={cIdx} className="text-gray-100">
                                    {chunk.text}
                                  </span>
                                );
                              })}
                            </div>
                          ) : (
                            entry.statusId !== 6 && (
                              <div className="whitespace-pre-wrap break-words leading-relaxed">
                                {entry.stdout && (
                                  <span className="text-gray-100">{entry.stdout}</span>
                                )}
                                {entry.stdinUsed.trim().length > 0 && !entry.stdout && (
                                  <span className="text-amber-200">{entry.stdinUsed}</span>
                                )}
                                {entry.stderr && (
                                  <span className="text-rose-300">{entry.stderr}</span>
                                )}
                              </div>
                            )
                          )}

                          <p
                            className={`text-[11px] ${
                              entry.success ? "text-emerald-400" : "text-rose-400"
                            }`}
                          >
                            {entry.success
                              ? `Process finished (${entry.statusDescription}`
                              : `Process exited (${entry.statusDescription}`}
                            {entry.time !== null ? ` • ${entry.time}s` : ""}
                            {entry.memory !== null ? ` • ${entry.memory} KB` : ""}
                            {")"}
                          </p>
                        </div>
                      );
                    })}

                    {/* Live Interactive Active Session */}
                    {activeSession && (
                      <div className="space-y-1.5 border-l-2 border-l-[#F6C900] pl-3">
                        <div className="flex items-center justify-between gap-2 text-[11px] text-gray-400">
                          <span className="flex items-center gap-2 flex-wrap">
                            <span className="font-bold">
                              <span className="text-[#F6C900]">KRE8ECH-CodeLab %</span>{" "}
                              <span className="text-gray-100">{activeSession.command}</span>
                            </span>
                            <span className="px-1.5 py-0 rounded bg-emerald-500/20 text-emerald-300 text-[10px] font-bold">
                              Live
                            </span>
                          </span>
                          <span className="shrink-0">#{activeSession.runNumber}</span>
                        </div>

                        <div className="whitespace-pre-wrap break-words leading-relaxed">
                          {activeSession.chunks.map((chunk, cIdx) => {
                            if (chunk.kind === "stdin") {
                              return (
                                <span key={cIdx} className="text-amber-200 font-semibold">
                                  {chunk.text}
                                </span>
                              );
                            }
                            if (chunk.kind === "stderr") {
                              return (
                                <span key={cIdx} className="text-rose-300">
                                  {chunk.text}
                                </span>
                              );
                            }
                            return (
                              <span key={cIdx} className="text-gray-100">
                                {chunk.text}
                              </span>
                            );
                          })}

                          {awaitingInput && (
                            <form
                              onSubmit={(e) => {
                                e.preventDefault();
                                if (isRunning && awaitingInput) {
                                  handleTerminalInputSubmit();
                                }
                              }}
                              className="inline align-baseline"
                            >
                              <input
                                ref={terminalInputRef}
                                id={`terminal-stdin-${question.id}`}
                                type="text"
                                value={terminalInput}
                                onChange={(e) => setTerminalInput(e.target.value)}
                                onFocus={() => {
                                  setTimeout(() => {
                                    terminalInputRef.current?.scrollIntoView({
                                      block: "nearest",
                                      behavior: "smooth"
                                    });
                                  }, 150);
                                }}
                                onKeyDown={(e) => {
                                  if (e.key === "Enter") {
                                    e.preventDefault();
                                    if (isRunning && awaitingInput) {
                                      handleTerminalInputSubmit();
                                    }
                                  }
                                }}
                                autoComplete="off"
                                autoCapitalize="off"
                                autoCorrect="off"
                                spellCheck={false}
                                aria-label="Terminal inline input"
                                style={{
                                  width: `${Math.max(2, terminalInput.length + 1)}ch`
                                }}
                                className="inline bg-transparent text-amber-200 caret-[#F6C900] font-mono text-[16px] sm:text-[13px] p-0 m-0 border-0 outline-none focus:outline-none focus:ring-0 max-w-full align-baseline"
                              />
                            </form>
                          )}
                        </div>

                        {!awaitingInput && (
                          <div className="flex items-center gap-2 text-xs text-gray-400 pt-1">
                            <Loader2 className="w-3.5 h-3.5 animate-spin text-[#F6C900]" />
                            <span>
                              {activeSession.stage === "loading"
                                ? "Loading C runtime..."
                                : activeSession.stage === "compiling"
                                ? "Compiling..."
                                : "Running..."}
                            </span>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Idle Shell Prompt (like Antigravity / macOS terminal) */}
                    {!activeSession && !isRunning && (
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
                </div>
              )}

              {/* TAB 2: TEST CASES */}
              {terminalTab === "tests" && (
                <div className="flex-1 overflow-y-auto p-4 bg-white text-[#202124] space-y-3">
                  {isTesting ? (
                    <div className="flex items-center justify-center gap-2 py-8 text-xs text-gray-600">
                      <Loader2 className="w-4 h-4 animate-spin text-amber-600" />
                      <span>Evaluating test cases...</span>
                    </div>
                  ) : testSummary ? (
                    <div className="space-y-3">
                      {testSummary.providerError && (
                        <div className="p-3 rounded-2xl bg-rose-50 border border-rose-200 text-xs font-bold text-rose-800">
                          {testSummary.providerError}
                        </div>
                      )}

                      {testSummary.compileError && (
                        <div className="p-3 rounded-2xl bg-rose-50 border border-rose-200 text-xs text-rose-800 font-bold flex items-center justify-between">
                          <span>Compilation Error</span>
                          <button
                            type="button"
                            onClick={() => setTerminalTab("compilation")}
                            className="px-3 py-1 rounded-full bg-rose-600 text-white text-[11px]"
                          >
                            View Compilation Errors
                          </button>
                        </div>
                      )}

                      {!testSummary.compileError && !testSummary.providerError && (
                        <div
                          className={`p-3 rounded-2xl border flex items-center justify-between text-xs font-bold ${
                            testSummary.allPassed
                              ? "bg-emerald-50 border-emerald-200 text-emerald-900"
                              : "bg-amber-50 border-amber-200 text-amber-900"
                          }`}
                        >
                          <span>
                            {testSummary.allPassed
                              ? "All Test Cases Passed!"
                              : `${testSummary.results.filter((r) => r.passed).length} / ${
                                  testSummary.results.length
                                } Test Cases Passed`}
                          </span>
                        </div>
                      )}

                      <div className="space-y-2">
                        {testSummary.results.map((r) => (
                          <div
                            key={r.testCaseId}
                            className={`p-3 rounded-2xl border space-y-2 ${
                              r.passed
                                ? "bg-white border-emerald-200"
                                : "bg-white border-rose-200"
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-bold text-[#202124] flex items-center gap-1.5">
                                {r.passed ? (
                                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                                ) : (
                                  <XCircle className="w-4 h-4 text-rose-600" />
                                )}
                                {r.label}
                              </span>
                              <span className="text-[11px] font-mono text-gray-500">
                                {r.statusDescription}
                                {r.time ? ` • ${r.time}s` : ""}
                              </span>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-[11px] font-mono">
                              <div>
                                <span className="text-gray-400 font-sans font-bold uppercase block">
                                  Stdin
                                </span>
                                <pre className="p-2 rounded-xl bg-gray-50 border border-gray-100 whitespace-pre-wrap">
                                  {r.stdin || "(empty)"}
                                </pre>
                              </div>
                              <div>
                                <span className="text-gray-400 font-sans font-bold uppercase block">
                                  Expected
                                </span>
                                <pre className="p-2 rounded-xl bg-gray-50 border border-gray-100 whitespace-pre-wrap">
                                  {r.expectedStdout}
                                </pre>
                              </div>
                              <div>
                                <span className="text-gray-400 font-sans font-bold uppercase block">
                                  Your Output
                                </span>
                                <pre
                                  className={`p-2 rounded-xl border whitespace-pre-wrap ${
                                    r.passed
                                      ? "bg-emerald-50/40 border-emerald-200"
                                      : "bg-rose-50/40 border-rose-200"
                                  }`}
                                >
                                  {r.actualStdout || "(empty)"}
                                </pre>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      {question.testCases.map((tc) => (
                        <div
                          key={tc.id}
                          className="p-2.5 rounded-2xl bg-gray-50/80 border border-gray-100 flex items-center justify-between text-xs"
                        >
                          <span className="font-bold text-[#202124]">{tc.label}</span>
                          <span className="font-mono text-[11px] text-gray-500 truncate max-w-[60%]">
                            stdin: {tc.stdin.replace(/\n/g, " ") || "(empty)"}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* TAB 3: COMPILATION ERRORS */}
              {terminalTab === "compilation" && (
                <div className="flex-1 overflow-y-auto p-4 bg-white text-[#202124]">
                  {compilerReport ? (
                    <CompilerDiagnosticsPanel report={compilerReport} variant="tab" />
                  ) : (
                    <div className="py-8 text-center text-xs text-gray-500">
                      <CheckCircle2 className="w-6 h-6 text-emerald-500 mx-auto mb-1" />
                      <p className="font-bold text-[#202124]">No Compilation Errors</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
      </div>
    </div>
  );
}
