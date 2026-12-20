"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Menu,
  X,
  Search,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  CheckCircle2,
  Code2,
  BookOpen,
  Play,
  ArrowDown,
  Lightbulb,
  Terminal,
  Copy,
  Check,
  GraduationCap,
  BarChart3
} from "lucide-react";
import {
  findTopicSlugForQuestionId,
  getFlatTopics,
  getTopicBySlug,
  getTutorialSections,
  LANGUAGE_META,
  resolveQuestionRefs,
  TutorialLanguage
} from "@/data/codelab/tutorialCurriculum";
import {
  IntegratedCQuestionData,
  IntegratedCWorkspace
} from "@/components/codelab/IntegratedCWorkspace";
import {
  IntegratedMultiLangWorkspace,
  MultiLangQuestionData
} from "@/components/codelab/IntegratedMultiLangWorkspace";
import { getCodeLabProgress } from "@/lib/codelab/storage";
import { CodeLabProgress } from "@/types/codelab";
import { showKre8Toast } from "@/components/ui/MotionFeedbackProvider";

interface TutorialWorkspaceShellProps {
  language: TutorialLanguage;
  topicSlug?: string;
}

export function TutorialWorkspaceShell({
  language,
  topicSlug
}: TutorialWorkspaceShellProps) {
  const searchParams = useSearchParams();
  const qParam = searchParams.get("q");
  const exParam = searchParams.get("ex");
  const demoParam = searchParams.get("demo");
  const setParam = searchParams.get("set");

  const meta = LANGUAGE_META[language];
  const sections = useMemo(() => getTutorialSections(language), [language]);
  const flatTopics = useMemo(() => getFlatTopics(language), [language]);

  // Honor legacy ?ex= / ?demo= / ?set= links seamlessly without losing bookmarks
  const effectiveSlug = useMemo(() => {
    if (topicSlug) return topicSlug;
    const requestedId = qParam || exParam || demoParam;
    const mapped = findTopicSlugForQuestionId(language, requestedId, setParam);
    return mapped || meta.defaultSlug;
  }, [topicSlug, qParam, exParam, demoParam, setParam, language, meta.defaultSlug]);

  const activeTopic = useMemo(
    () => getTopicBySlug(language, effectiveSlug),
    [language, effectiveSlug]
  );

  const activeTopicIndex = flatTopics.findIndex((t) => t.slug === activeTopic.slug);
  const prevTopic = activeTopicIndex > 0 ? flatTopics[activeTopicIndex - 1] : null;
  const nextTopic =
    activeTopicIndex >= 0 && activeTopicIndex < flatTopics.length - 1
      ? flatTopics[activeTopicIndex + 1]
      : null;

  const topicQuestions = useMemo(
    () => resolveQuestionRefs(language, activeTopic.questionRefs),
    [language, activeTopic]
  );

  const [selectedQuestionId, setSelectedQuestionId] = useState<string>(() => {
    const requestedId = qParam || exParam || demoParam;
    if (requestedId && topicQuestions.some((q) => q.exercise.id === requestedId)) {
      return requestedId;
    }
    return topicQuestions[0]?.exercise.id || "";
  });

  // Sync selected question when switching topic or URL query params
  useEffect(() => {
    const requestedId = qParam || exParam || demoParam;
    if (requestedId && topicQuestions.some((q) => q.exercise.id === requestedId)) {
      setSelectedQuestionId(requestedId);
    } else if (topicQuestions[0]) {
      setSelectedQuestionId(topicQuestions[0].exercise.id);
    }
  }, [activeTopic.slug, qParam, exParam, demoParam, topicQuestions]);

  const activeResolvedQuestion = useMemo(
    () =>
      topicQuestions.find((q) => q.exercise.id === selectedQuestionId) ||
      topicQuestions[0] ||
      null,
    [topicQuestions, selectedQuestionId]
  );

  const [progress, setProgress] = useState<CodeLabProgress | null>(null);
  const [sidebarOpenMobile, setSidebarOpenMobile] = useState<boolean>(false);
  const [sidebarFilter, setSidebarFilter] = useState<string>("");
  const [topSearch, setTopSearch] = useState<string>("");
  const [topSearchOpen, setTopSearchOpen] = useState<boolean>(false);
  const [externalCodeRequest, setExternalCodeRequest] = useState<{
    code: string;
    token: number;
  } | null>(null);

  // Track expanded sections in left sidebar (active section always starts expanded)
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>(() => {
    const init: Record<string, boolean> = {};
    for (const sec of sections) init[sec.id] = true;
    return init;
  });

  useEffect(() => {
    const sync = () => setProgress(getCodeLabProgress());
    sync();
    window.addEventListener("kre8ech-session-change", sync);
    window.addEventListener("kre8ech-codelab-progress-change", sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("kre8ech-session-change", sync);
      window.removeEventListener("kre8ech-codelab-progress-change", sync);
      window.removeEventListener("storage", sync);
    };
  }, [activeTopic.slug, selectedQuestionId]);

  useEffect(() => {
    const owner = sections.find((s) => s.topics.some((t) => t.slug === activeTopic.slug));
    if (owner) {
      setExpandedSections((prev) => ({ ...prev, [owner.id]: true }));
    }
  }, [sections, activeTopic.slug]);

  const completedMap = progress?.completedExercises || {};
  const savedCodeMap = progress?.savedCode || {};

  const topSearchMatches = useMemo(() => {
    const q = topSearch.toLowerCase().trim();
    if (!q) return [];
    return flatTopics
      .filter(
        (t) =>
          t.title.toLowerCase().includes(q) ||
          t.shortLabel.toLowerCase().includes(q) ||
          t.heroSummary.toLowerCase().includes(q)
      )
      .slice(0, 8);
  }, [topSearch, flatTopics]);

  const filteredSections = useMemo(() => {
    const q = sidebarFilter.toLowerCase().trim();
    if (!q) return sections;
    return sections
      .map((sec) => ({
        ...sec,
        topics: sec.topics.filter(
          (t) =>
            t.shortLabel.toLowerCase().includes(q) ||
            t.title.toLowerCase().includes(q)
        )
      }))
      .filter((sec) => sec.topics.length > 0);
  }, [sections, sidebarFilter]);

  const toggleSection = (id: string) => {
    setExpandedSections((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const scrollToEditor = () => {
    const el = document.getElementById("interactive-workspace");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleLoadStarterIntoEditor = () => {
    if (activeResolvedQuestion) {
      setExternalCodeRequest({
        code: activeResolvedQuestion.exercise.starterCode,
        token: Date.now()
      });
    }
    scrollToEditor();
  };

  const languageTabs: Array<{ id: TutorialLanguage | "html" | "css" | "college" | "progress"; label: string; href: string }> = [
    { id: "c", label: "C", href: "/codelab/c/introduction" },
    { id: "python", label: "PYTHON", href: "/codelab/python/introduction" },
    { id: "cpp", label: "C++", href: "/codelab/cpp/introduction" },
    { id: "html", label: "HTML", href: "/codelab/html" },
    { id: "css", label: "CSS", href: "/codelab/css" },
    { id: "college", label: "COLLEGE PRACTICE", href: "/codelab/college" },
    { id: "progress", label: "MY PROGRESS", href: "/codelab/progress" }
  ];

  const getTopicStats = (questionIds: Array<{ source: string; id: string }>) => {
    const graded = questionIds.filter((q) => q.source !== "demo");
    const done = graded.filter((q) => Boolean(completedMap[q.id])).length;
    return { done, total: graded.length };
  };

  const renderSidebarList = (closeOnPick: boolean) => (
    <div className="p-3 space-y-4">
      <div className="relative">
        <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={sidebarFilter}
          onChange={(e) => setSidebarFilter(e.target.value)}
          placeholder={`Filter ${meta.shortName} topics...`}
          className="w-full pl-8 pr-3 py-2 rounded-xl bg-white border border-gray-200 text-xs text-[#202124] focus:outline-none focus:border-[#F6C900]"
        />
      </div>

      {filteredSections.map((sec) => {
        const isExpanded = sidebarFilter.trim().length > 0 || Boolean(expandedSections[sec.id]);
        return (
          <div key={sec.id} className="space-y-1">
            <button
              type="button"
              onClick={() => toggleSection(sec.id)}
              className="w-full flex items-center justify-between px-2 py-1.5 text-left rounded-lg hover:bg-gray-200/60 text-xs font-black uppercase tracking-wider text-[#202124]"
            >
              <span>{sec.title}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-gray-500 transition-transform ${
                  isExpanded ? "rotate-0" : "-rotate-90"
                }`}
              />
            </button>

            {isExpanded && (
              <ul className="space-y-0.5 pl-1">
                {sec.topics.map((topic) => {
                  const isActive = topic.slug === activeTopic.slug;
                  const stats = getTopicStats(topic.questionRefs);
                  const allDone = stats.total > 0 && stats.done === stats.total;
                  return (
                    <li key={topic.slug}>
                      <Link
                        href={`${meta.baseHref}/${topic.slug}`}
                        onClick={() => {
                          if (closeOnPick) setSidebarOpenMobile(false);
                        }}
                        className={`flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-[13px] transition-all ${
                          isActive
                            ? "bg-[#F6C900] text-[#202124] font-extrabold shadow-xs"
                            : "text-gray-800 hover:bg-white hover:text-[#202124] font-semibold"
                        }`}
                      >
                        <span className="truncate">{topic.shortLabel}</span>
                        {allDone ? (
                          <CheckCircle2
                            className={`w-3.5 h-3.5 shrink-0 ${
                              isActive ? "text-[#202124]" : "text-emerald-600"
                            }`}
                          />
                        ) : stats.done > 0 ? (
                          <span
                            className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full shrink-0 ${
                              isActive
                                ? "bg-[#202124] text-[#F6C900]"
                                : "bg-emerald-50 text-emerald-700"
                            }`}
                          >
                            {stats.done}/{stats.total}
                          </span>
                        ) : null}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        );
      })}
    </div>
  );

  // Build workspace question objects preserving exact C / Python / C++ types & IDs
  const currentCQuestion: IntegratedCQuestionData | null = useMemo(() => {
    if (language !== "c" || !activeResolvedQuestion) return null;
    const ex = activeResolvedQuestion.exercise;
    return {
      id: ex.id,
      track: "c",
      title: ex.serialNumber ? `#${ex.serialNumber} ${ex.title}` : ex.title,
      topic: ex.topic,
      conceptTested: ex.conceptTested,
      categoryLabel: activeResolvedQuestion.badge,
      difficulty: ex.difficulty,
      problemDescription: ex.problemDescription,
      inputFormat: ex.inputFormat,
      outputFormat: ex.outputFormat,
      examples: ex.examples,
      constraints: ex.constraints,
      starterCode: ex.starterCode,
      defaultInput: ex.defaultInput,
      testCases: ex.testCases,
      hints: ex.hints,
      solutionExplanation: ex.solutionExplanation,
      sampleSolution: ex.sampleSolution,
      friendlyDemoCode: ex.friendlyDemoCode,
      isDemoOnly: activeResolvedQuestion.source === "demo"
    };
  }, [language, activeResolvedQuestion]);

  const currentMultiQuestion: MultiLangQuestionData | null = useMemo(() => {
    if (language === "c" || !activeResolvedQuestion) return null;
    const ex = activeResolvedQuestion.exercise;
    return {
      id: ex.id,
      title: ex.serialNumber ? `#${ex.serialNumber} ${ex.title}` : ex.title,
      topic: ex.topic,
      conceptTested: ex.conceptTested,
      categoryLabel: activeResolvedQuestion.badge,
      difficulty: ex.difficulty,
      problemDescription: ex.problemDescription,
      inputFormat: ex.inputFormat,
      outputFormat: ex.outputFormat,
      examples: ex.examples,
      constraints: ex.constraints,
      starterCode: ex.starterCode,
      defaultInput: ex.defaultInput,
      testCases: ex.testCases,
      hints: ex.hints,
      sampleSolution: ex.sampleSolution,
      solutionExplanation: ex.solutionExplanation,
      hideTestCasesButton: activeResolvedQuestion.source === "demo"
    };
  }, [language, activeResolvedQuestion]);

  const qIdx = activeResolvedQuestion
    ? topicQuestions.findIndex((q) => q.exercise.id === activeResolvedQuestion.exercise.id)
    : -1;

  return (
    <div className="min-h-screen bg-white text-[#202124]">
      {/* =========================================================
          A. PERSISTENT TOP LANGUAGE & TOPIC SEARCH BAR
          ========================================================= */}
      <div className="sticky top-0 z-40 bg-[#202124] text-white border-b border-gray-800 shadow-sm">
        <div className="w-full px-3 sm:px-5 h-12 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpenMobile(true)}
              className="lg:hidden inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-bold shrink-0"
              aria-label="Open topics menu"
            >
              <Menu className="w-4 h-4 text-[#F6C900]" />
              <span className="hidden xs:inline">Topics</span>
            </button>

            <Link
              href="/codelab"
              className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-black tracking-wide text-[#F6C900] hover:bg-white/10 shrink-0"
            >
              <Code2 className="w-4 h-4" />
              <span>CODELAB</span>
            </Link>

            <div className="h-4 w-px bg-gray-700 hidden sm:block shrink-0 mx-1" />

            <nav aria-label="Programming languages" className="flex items-center gap-1">
              {languageTabs.map((tab) => {
                const isActive = tab.id === language;
                return (
                  <Link
                    key={tab.id}
                    href={tab.href}
                    className={`px-3 py-1.5 rounded-lg text-xs font-extrabold tracking-wide whitespace-nowrap transition-colors ${
                      isActive
                        ? "bg-[#F6C900] text-[#202124]"
                        : "text-gray-200 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    {tab.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Search Topics Field */}
          <div className="relative shrink-0">
            <div className="flex items-center bg-[#2D3035] border border-gray-700 rounded-full px-3 py-1 focus-within:border-[#F6C900]">
              <Search className="w-3.5 h-3.5 text-gray-400 mr-1.5 shrink-0" />
              <input
                type="text"
                value={topSearch}
                onFocus={() => setTopSearchOpen(true)}
                onBlur={() => setTimeout(() => setTopSearchOpen(false), 180)}
                onChange={(e) => {
                  setTopSearch(e.target.value);
                  setTopSearchOpen(true);
                }}
                placeholder="Search topics..."
                className="bg-transparent text-xs text-white placeholder-gray-400 focus:outline-none w-24 sm:w-44"
                aria-label="Search CodeLab topics"
              />
            </div>

            {topSearchOpen && topSearchMatches.length > 0 && (
              <div className="ios-panel-in absolute right-0 mt-2 w-72 sm:w-80 rounded-2xl bg-white border border-gray-200 shadow-xl py-2 z-50 text-[#202124]">
                <p className="px-3 pb-1 text-[10px] font-black uppercase tracking-wider text-gray-400">
                  {meta.name} Topics
                </p>
                {topSearchMatches.map((match) => (
                  <Link
                    key={match.slug}
                    href={`${meta.baseHref}/${match.slug}`}
                    onClick={() => {
                      setTopSearch("");
                      setTopSearchOpen(false);
                    }}
                    className="block px-3 py-2 hover:bg-[#FFF9E8] transition-colors"
                  >
                    <p className="text-xs font-bold text-[#202124]">{match.title}</p>
                    <p className="text-[11px] text-gray-500 truncate">{match.sectionTitle}</p>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* =========================================================
          MOBILE SIDEBAR DRAWER
          ========================================================= */}
      {sidebarOpenMobile && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
            onClick={() => setSidebarOpenMobile(false)}
          />
          <aside className="relative z-10 w-72 max-w-[85vw] bg-[#FAF9F5] h-full shadow-2xl border-r border-gray-200 flex flex-col">
            <div className="px-4 py-3 bg-[#202124] text-white flex items-center justify-between">
              <span className="text-xs font-black tracking-wide text-[#F6C900]">
                {meta.name}
              </span>
              <button
                type="button"
                onClick={() => setSidebarOpenMobile(false)}
                className="p-1 rounded-lg hover:bg-white/10"
                aria-label="Close topics menu"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto">{renderSidebarList(true)}</div>
          </aside>
        </div>
      )}

      {/* =========================================================
          MAIN WORKSPACE SHELL: LEFT SIDEBAR + CENTRAL TUTORIAL/IDE
          ========================================================= */}
      <div className="w-full flex items-start">
        {/* B. PERSISTENT LEFT TOPIC SIDEBAR (Desktop) */}
        <aside className="hidden lg:block w-[272px] shrink-0 bg-[#FAF9F5] border-r border-gray-200 lg:sticky lg:top-12 lg:h-[calc(100vh-3rem)] overflow-y-auto">
          <div className="px-4 pt-4 pb-2 border-b border-gray-200/80 flex items-center justify-between">
            <span className="text-xs font-black text-[#202124]">{meta.name}</span>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-900">
              {flatTopics.length} Topics
            </span>
          </div>
          {renderSidebarList(false)}
        </aside>

        {/* C. MAIN LEARNING & FULL-WIDTH CODING CONTENT */}
        <main className="flex-1 min-w-0 px-4 sm:px-8 lg:px-10 py-6 sm:py-8 space-y-6">
          {/* Top Breadcrumb + Prev / Next Topic Buttons */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-[13px] text-gray-600">
              <div className="flex items-center gap-1.5 flex-wrap">
                <Link href="/codelab" className="hover:text-[#202124] font-semibold">
                  CodeLab
                </Link>
                <span>/</span>
                <Link href={`${meta.baseHref}/introduction`} className="hover:text-[#202124] font-semibold">
                  {meta.name}
                </Link>
                <span>/</span>
                <span className="font-bold text-[#202124]">{activeTopic.shortLabel}</span>
              </div>

              <span className="text-xs font-bold px-3 py-1 rounded-full bg-gray-100 text-gray-800">
                {meta.compilerBadge}
              </span>
            </div>

            <div className="flex items-center justify-between gap-3">
              {prevTopic ? (
                <Link
                  href={`${meta.baseHref}/${prevTopic.slug}`}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#202124] hover:bg-black text-white text-xs font-extrabold shadow-xs transition-all"
                >
                  <ChevronLeft className="w-4 h-4 text-[#F6C900]" />
                  <span>Previous</span>
                  <span className="hidden sm:inline text-gray-300 font-semibold">
                    • {prevTopic.shortLabel}
                  </span>
                </Link>
              ) : (
                <Link
                  href="/codelab"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-gray-200 hover:bg-gray-50 text-[#202124] text-xs font-bold"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>CodeLab Home</span>
                </Link>
              )}

              {nextTopic ? (
                <Link
                  href={`${meta.baseHref}/${nextTopic.slug}`}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F6C900] hover:bg-[#E5BA00] text-[#202124] text-xs font-extrabold shadow-xs transition-all"
                >
                  <span className="hidden sm:inline font-bold">Next: {nextTopic.shortLabel}</span>
                  <span className="sm:hidden">Next</span>
                  <ChevronRight className="w-4 h-4" />
                </Link>
              ) : (
                <Link
                  href="/codelab/progress"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F6C900] hover:bg-[#E5BA00] text-[#202124] text-xs font-extrabold shadow-xs"
                >
                  <BarChart3 className="w-4 h-4" />
                  <span>View Progress</span>
                </Link>
              )}
            </div>
          </div>

          {/* Topic Intro Card (W3Schools Hero Pattern in KRE8ECH Warm Gold/Cream Branding) */}
          <section className="rounded-3xl bg-[#FFFDF5] border border-amber-200/80 p-6 sm:p-8 shadow-xs space-y-4">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-amber-200/70 text-[11px] font-bold text-[#202124]">
              <BookOpen className="w-3.5 h-3.5 text-amber-600" />
              <span>{activeTopic.sectionTitle}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-black text-[#202124] tracking-tight">
              {activeTopic.title}
            </h1>

            <p className="text-[15px] sm:text-[17px] text-[#202124] leading-relaxed max-w-3xl">
              {activeTopic.heroSummary}
            </p>

            <div className="pt-1 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleLoadStarterIntoEditor}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#202124] hover:bg-black text-white text-xs sm:text-sm font-extrabold shadow-xs"
              >
                <Play className="w-3.5 h-3.5 text-[#F6C900] fill-[#F6C900]" />
                <span>Start Practicing Below</span>
              </button>
              <button
                type="button"
                onClick={scrollToEditor}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white border border-gray-300 hover:bg-gray-50 text-[#202124] text-xs sm:text-sm font-bold"
              >
                <span>Practice Questions ({topicQuestions.length})</span>
                <ArrowDown className="w-3.5 h-3.5" />
              </button>
            </div>
          </section>

          {/* Concept Overview & Important Notes (Clean, no duplicate black code boxes) */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            <div className="lg:col-span-7 space-y-3 bg-white rounded-3xl border border-gray-200 p-5 sm:p-6">
              <h2 className="text-lg sm:text-xl font-black text-[#202124]">Concept Overview</h2>
              <div className="space-y-2.5 text-[15px] text-[#202124] leading-relaxed">
                {activeTopic.conceptExplanation.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </div>

            {activeTopic.importantNotes.length > 0 && (
              <div className="lg:col-span-5 p-5 sm:p-6 rounded-3xl bg-[#FFF9E8] border border-amber-200/80 space-y-2.5">
                <div className="flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-amber-900">
                  <Lightbulb className="w-4 h-4 text-amber-600" />
                  <span>Important Notes</span>
                </div>
                <ul className="list-disc pl-5 text-sm text-[#202124] space-y-1.5 leading-relaxed">
                  {activeTopic.importantNotes.map((note, idx) => (
                    <li key={idx}>{note}</li>
                  ))}
                </ul>
              </div>
            )}
          </section>

          {/* =========================================================
              INTEGRATED PRACTICE QUESTIONS & FULL-WIDTH EDITOR + TERMINAL
              ========================================================= */}
          <section id="interactive-workspace" className="scroll-mt-16 space-y-4 pt-2 border-t border-gray-200">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div>
                <div className="inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-wider text-amber-800">
                  <GraduationCap className="w-4 h-4 text-amber-600" />
                  <span>Hands-On Coding Practice</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-black text-[#202124]">
                  Practice Questions &amp; Live Editor
                </h2>
              </div>
              <span className="text-xs font-semibold text-gray-500">
                Full-width editor + integrated terminal directly below
              </span>
            </div>

            {/* Topic Exercise Selector Strip */}
            {topicQuestions.length > 0 && (
              <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
                {topicQuestions.map((item) => {
                  const isCurrent =
                    activeResolvedQuestion?.exercise.id === item.exercise.id;
                  const done = Boolean(completedMap[item.exercise.id]);
                  return (
                    <button
                      key={item.exercise.id}
                      type="button"
                      onClick={() => setSelectedQuestionId(item.exercise.id)}
                      className={`shrink-0 text-left px-3.5 py-2 rounded-2xl border transition-all flex items-center gap-2 ${
                        isCurrent
                          ? "bg-[#202124] text-white border-[#202124] shadow-xs"
                          : "bg-gray-50 hover:bg-gray-100 text-[#202124] border-gray-200"
                      }`}
                    >
                      <div className="min-w-0">
                        <p className="text-xs font-extrabold whitespace-nowrap">
                          {item.exercise.serialNumber
                            ? `#${item.exercise.serialNumber} `
                            : ""}
                          {item.exercise.title}
                        </p>
                        <p
                          className={`text-[10px] font-semibold ${
                            isCurrent ? "text-[#F6C900]" : "text-gray-500"
                          }`}
                        >
                          {item.badge}
                        </p>
                      </div>
                      {done && (
                        <CheckCircle2
                          className={`w-4 h-4 shrink-0 ${
                            isCurrent ? "text-[#F6C900]" : "text-emerald-600"
                          }`}
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            )}

            {/* Full-Width Stacked C Interactive Workspace */}
            {language === "c" && currentCQuestion && (
              <IntegratedCWorkspace
                question={currentCQuestion}
                isCompleted={Boolean(completedMap[currentCQuestion.id])}
                onProgressUpdated={(next) => setProgress(next)}
                layoutMode="stacked"
                externalCodeRequest={externalCodeRequest}
                hasPrev={qIdx > 0}
                hasNext={qIdx >= 0 && qIdx < topicQuestions.length - 1}
                onPrevQuestion={() => {
                  if (qIdx > 0) setSelectedQuestionId(topicQuestions[qIdx - 1].exercise.id);
                }}
                onNextQuestion={() => {
                  if (qIdx >= 0 && qIdx < topicQuestions.length - 1) {
                    setSelectedQuestionId(topicQuestions[qIdx + 1].exercise.id);
                  }
                }}
              />
            )}

            {/* Full-Width Stacked Python 3 / C++17 Interactive Workspace */}
            {language !== "c" && currentMultiQuestion && (
              <IntegratedMultiLangWorkspace
                language={language}
                question={currentMultiQuestion}
                initialSavedCode={savedCodeMap[currentMultiQuestion.id]?.code}
                isCompleted={Boolean(completedMap[currentMultiQuestion.id])}
                onProgressUpdated={() => setProgress(getCodeLabProgress())}
                layoutMode="stacked"
                externalCodeRequest={externalCodeRequest}
                hasPrev={qIdx > 0}
                hasNext={qIdx >= 0 && qIdx < topicQuestions.length - 1}
                questionIndexLabel={
                  qIdx >= 0 ? `Exercise ${qIdx + 1} of ${topicQuestions.length}` : undefined
                }
                onPrevQuestion={() => {
                  if (qIdx > 0) setSelectedQuestionId(topicQuestions[qIdx - 1].exercise.id);
                }}
                onNextQuestion={() => {
                  if (qIdx >= 0 && qIdx < topicQuestions.length - 1) {
                    setSelectedQuestionId(topicQuestions[qIdx + 1].exercise.id);
                  }
                }}
              />
            )}
          </section>

          {/* Bottom Previous / Next Topic Navigation */}
          <div className="pt-6 border-t border-gray-200 flex items-center justify-between gap-3">
            {prevTopic ? (
              <Link
                href={`${meta.baseHref}/${prevTopic.slug}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#202124] hover:bg-black text-white text-xs sm:text-sm font-extrabold shadow-xs"
              >
                <ChevronLeft className="w-4 h-4 text-[#F6C900]" />
                <span>Previous: {prevTopic.shortLabel}</span>
              </Link>
            ) : (
              <div />
            )}

            {nextTopic ? (
              <Link
                href={`${meta.baseHref}/${nextTopic.slug}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#F6C900] hover:bg-[#E5BA00] text-[#202124] text-xs sm:text-sm font-extrabold shadow-xs"
              >
                <span>Next: {nextTopic.shortLabel}</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            ) : (
              <Link
                href="/codelab/progress"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#F6C900] hover:bg-[#E5BA00] text-[#202124] text-xs sm:text-sm font-extrabold shadow-xs"
              >
                <span>View All Progress</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
