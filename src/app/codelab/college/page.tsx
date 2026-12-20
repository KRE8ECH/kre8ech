"use client";

import React, { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Clock,
  Filter,
  GraduationCap,
  Layers,
  Search,
  Terminal
} from "lucide-react";
import { CodeLabSubnav } from "@/components/codelab/CodeLabSubnav";
import { DifficultyBadge } from "@/components/codelab/DifficultyBadge";
import {
  IntegratedCQuestionData,
  IntegratedCWorkspace
} from "@/components/codelab/IntegratedCWorkspace";
import {
  collegeCourseInfo,
  collegeSyllabusUnits,
  getAllCollegeQuestions,
  getTotalCollegeQuestions,
  getTotalCollegeTopics
} from "@/data/codelab/collegeSyllabus";
import { getCodeLabProgress } from "@/lib/codelab/storage";
import {
  CodeLabProgress,
  CollegeDifficultyLevel,
  CollegeQuestion,
  CollegeQuestionType,
  CollegeSyllabusUnit,
  CollegeTopic
} from "@/types/codelab";

const QUESTION_TYPE_LABELS: Record<CollegeQuestionType, string> = {
  conceptual: "Conceptual Program",
  "output-prediction": "Output Trace",
  "error-fix": "Error Fixing",
  coding: "Coding Problem",
  application: "Application"
};

const DIFFICULTY_FILTERS: (CollegeDifficultyLevel | "All")[] = [
  "All",
  "Beginner",
  "Easy/Intermediate",
  "Intermediate",
  "Application-based"
];

function CollegePracticeContent() {
  const searchParams = useSearchParams();
  const unitParam = searchParams.get("unit");
  const topicParam = searchParams.get("topic");
  const questionParam = searchParams.get("q");

  const [selectedUnitId, setSelectedUnitId] = useState<string | null>(null);
  const [selectedTopicId, setSelectedTopicId] = useState<string | null>(null);
  const [selectedQuestionId, setSelectedQuestionId] = useState<string | null>(null);
  const [difficultyFilter, setDifficultyFilter] = useState<
    CollegeDifficultyLevel | "All"
  >("All");
  const [topicSearch, setTopicSearch] = useState<string>("");
  const [progress, setProgress] = useState<CodeLabProgress | null>(null);

  const allQuestions = useMemo(() => getAllCollegeQuestions(), []);
  const totalTopicsCount = useMemo(() => getTotalCollegeTopics(), []);
  const totalQuestionsCount = useMemo(() => getTotalCollegeQuestions(), []);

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
  }, []);

  // Sync deep-link query params (?unit=...&topic=...&q=...)
  useEffect(() => {
    if (questionParam) {
      const matchedQ = allQuestions.find((q) => q.id === questionParam);
      if (matchedQ) {
        setSelectedUnitId(matchedQ.unitId);
        setSelectedTopicId(matchedQ.topicId);
        setSelectedQuestionId(matchedQ.id);
        return;
      }
    }
    if (topicParam) {
      for (const unit of collegeSyllabusUnits) {
        const matchedTopic = unit.topics.find((t) => t.id === topicParam);
        if (matchedTopic) {
          setSelectedUnitId(unit.id);
          setSelectedTopicId(matchedTopic.id);
          setSelectedQuestionId(null);
          return;
        }
      }
    }
    if (unitParam) {
      const matchedUnit = collegeSyllabusUnits.find((u) => u.id === unitParam);
      if (matchedUnit) {
        setSelectedUnitId(matchedUnit.id);
        setSelectedTopicId(null);
        setSelectedQuestionId(null);
      }
    }
  }, [unitParam, topicParam, questionParam, allQuestions]);

  const completedMap = progress?.collegeCompletedQuestions || {};

  const activeUnit: CollegeSyllabusUnit | null = useMemo(() => {
    if (!selectedUnitId) return null;
    return collegeSyllabusUnits.find((u) => u.id === selectedUnitId) || null;
  }, [selectedUnitId]);

  const activeTopic: CollegeTopic | null = useMemo(() => {
    if (!activeUnit || !selectedTopicId) return null;
    return activeUnit.topics.find((t) => t.id === selectedTopicId) || null;
  }, [activeUnit, selectedTopicId]);

  const activeQuestion: CollegeQuestion | null = useMemo(() => {
    if (!selectedQuestionId) return null;
    return allQuestions.find((q) => q.id === selectedQuestionId) || null;
  }, [selectedQuestionId, allQuestions]);

  const totalCompleted = useMemo(
    () => allQuestions.filter((q) => Boolean(completedMap[q.id])).length,
    [allQuestions, completedMap]
  );

  const overallPercent =
    totalQuestionsCount > 0
      ? Math.round((totalCompleted / totalQuestionsCount) * 100)
      : 0;

  const getUnitStats = (unit: CollegeSyllabusUnit) => {
    const unitQuestions = unit.topics.flatMap((t) => t.questions);
    const done = unitQuestions.filter((q) => Boolean(completedMap[q.id])).length;
    const total = unitQuestions.length;
    const pct = total > 0 ? Math.round((done / total) * 100) : 0;
    return { done, total, pct };
  };

  const getTopicStats = (topic: CollegeTopic) => {
    const done = topic.questions.filter((q) => Boolean(completedMap[q.id])).length;
    const total = topic.questions.length;
    const pct = total > 0 ? Math.round((done / total) * 100) : 0;
    return { done, total, pct };
  };

  const openUnit = (unitId: string) => {
    setSelectedUnitId(unitId);
    setSelectedTopicId(null);
    setSelectedQuestionId(null);
    setTopicSearch("");
  };

  const openTopic = (unitId: string, topicId: string) => {
    setSelectedUnitId(unitId);
    setSelectedTopicId(topicId);
    setSelectedQuestionId(null);
  };

  const openQuestion = (q: CollegeQuestion) => {
    setSelectedUnitId(q.unitId);
    setSelectedTopicId(q.topicId);
    setSelectedQuestionId(q.id);
  };

  // Filtered topics when browsing inside a Unit
  const filteredUnitTopics = useMemo(() => {
    if (!activeUnit) return [];
    const search = topicSearch.toLowerCase().trim();
    return activeUnit.topics.filter((topic) => {
      const matchesText =
        !search ||
        topic.title.toLowerCase().includes(search) ||
        topic.summary.toLowerCase().includes(search) ||
        topic.questions.some((q) => q.title.toLowerCase().includes(search));

      const matchesDiff =
        difficultyFilter === "All" ||
        topic.questions.some((q) => q.difficulty === difficultyFilter);

      return matchesText && matchesDiff;
    });
  }, [activeUnit, topicSearch, difficultyFilter]);

  // Filtered questions when viewing a specific Topic
  const filteredTopicQuestions = useMemo(() => {
    if (!activeTopic) return [];
    if (difficultyFilter === "All") return activeTopic.questions;
    return activeTopic.questions.filter((q) => q.difficulty === difficultyFilter);
  }, [activeTopic, difficultyFilter]);

  // Prev / Next navigation across the entire 215-question syllabus
  const activeGlobalIndex = activeQuestion
    ? allQuestions.findIndex((q) => q.id === activeQuestion.id)
    : -1;

  const mappedWorkspaceQuestion: IntegratedCQuestionData | null = useMemo(() => {
    if (!activeQuestion || !activeUnit) return null;
    return {
      id: activeQuestion.id,
      track: "college",
      unitId: activeQuestion.unitId,
      topicId: activeQuestion.topicId,
      title: activeQuestion.title,
      topic: activeQuestion.topicTitle,
      categoryLabel: `${activeUnit.unitCode} • ${collegeCourseInfo.subjectCode}`,
      questionTypeLabel: `Q${activeQuestion.questionNumber} • ${
        QUESTION_TYPE_LABELS[activeQuestion.questionType]
      }`,
      difficulty: activeQuestion.difficulty,
      problemDescription: activeQuestion.problemDescription,
      inputFormat: activeQuestion.inputFormat,
      outputFormat: activeQuestion.outputFormat,
      examples: activeQuestion.examples,
      constraints: activeQuestion.constraints,
      starterCode: activeQuestion.starterCode,
      defaultInput: activeQuestion.defaultInput,
      testCases: activeQuestion.testCases,
      hints: activeQuestion.hints,
      solutionExplanation: activeQuestion.solutionExplanation,
      sampleSolution: activeQuestion.sampleSolution,
      friendlyDemoCode: activeQuestion.friendlyDemoCode
    };
  }, [activeQuestion, activeUnit]);

  // =========================================================================
  // VIEW 4: ACTIVE QUESTION WORKSPACE (VS Code-like Integrated C IDE)
  // =========================================================================
  if (activeQuestion && activeUnit && activeTopic && mappedWorkspaceQuestion) {
    return (
      <div className="pb-14">
        <CodeLabSubnav />

        {/* Breadcrumb & Question Strip */}
        <div className="bg-[#FAF9F5] border-b border-gray-200/80 py-3 px-4 sm:px-6 lg:px-8">
          <div className="max-w-[1600px] mx-auto flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div className="flex items-center gap-2 flex-wrap text-xs">
              <button
                type="button"
                onClick={() => {
                  setSelectedUnitId(null);
                  setSelectedTopicId(null);
                  setSelectedQuestionId(null);
                }}
                className="font-bold text-gray-500 hover:text-[#202124] transition-colors"
              >
                College Practice ({collegeCourseInfo.subjectCode})
              </button>
              <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
              <button
                type="button"
                onClick={() => {
                  setSelectedTopicId(null);
                  setSelectedQuestionId(null);
                }}
                className="font-bold text-gray-600 hover:text-[#202124] transition-colors"
              >
                {activeUnit.unitCode}
              </button>
              <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
              <button
                type="button"
                onClick={() => setSelectedQuestionId(null)}
                className="inline-flex items-center gap-1 font-extrabold text-[#202124] bg-white border border-gray-200 px-2.5 py-1 rounded-full hover:bg-gray-100 transition-colors"
              >
                <ArrowLeft className="w-3 h-3" />
                <span>{activeTopic.title}</span>
              </button>
            </div>

            {/* Quick switcher for the 5 questions inside this topic */}
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="text-[11px] font-bold text-gray-500 mr-1">
                Topic Questions:
              </span>
              {activeTopic.questions.map((q) => {
                const isCurr = q.id === activeQuestion.id;
                const isDone = Boolean(completedMap[q.id]);
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => openQuestion(q)}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-extrabold border transition-all ${
                      isCurr
                        ? "bg-[#202124] text-[#F6C900] border-[#202124]"
                        : isDone
                        ? "bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100"
                        : "bg-white text-[#202124] border-gray-200 hover:bg-gray-100"
                    }`}
                  >
                    <span>Q{q.questionNumber}</span>
                    {isDone && <CheckCircle2 className="w-3 h-3 shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Integrated C IDE */}
        <section className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 pt-4">
          <IntegratedCWorkspace
            question={mappedWorkspaceQuestion}
            isCompleted={Boolean(completedMap[activeQuestion.id])}
            onProgressUpdated={(updated) => setProgress(updated)}
            hasPrev={activeGlobalIndex > 0}
            hasNext={activeGlobalIndex < allQuestions.length - 1}
            onPrevQuestion={() => {
              if (activeGlobalIndex > 0) {
                openQuestion(allQuestions[activeGlobalIndex - 1]);
              }
            }}
            onNextQuestion={() => {
              if (activeGlobalIndex < allQuestions.length - 1) {
                openQuestion(allQuestions[activeGlobalIndex + 1]);
              }
            }}
            allowManualComplete={true}
          />
        </section>
      </div>
    );
  }

  // =========================================================================
  // VIEWS 1–3: COURSE OVERVIEW -> UNIT TOPICS -> TOPIC QUESTIONS
  // =========================================================================
  return (
    <div className="pb-24 space-y-8">
      <CodeLabSubnav />

      {/* =========================================================
          COURSE HEADER BANNER (ESC-CSE-101G)
          ========================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <div className="bg-[#FAF9F5] rounded-3xl p-6 sm:p-8 border border-gray-200/80 shadow-xs space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2.5">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#202124] text-[#F6C900] text-xs font-black tracking-wide">
                  <GraduationCap className="w-3.5 h-3.5" />
                  <span>COLLEGE SYLLABUS • {collegeCourseInfo.subjectCode}</span>
                </span>
                <Link
                  href="/codelab/c"
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-gray-200 hover:bg-gray-50 text-[#202124] text-xs font-bold transition-colors"
                >
                  <Terminal className="w-3.5 h-3.5 text-amber-600" />
                  <span>Looking for General C Practice?</span>
                </Link>
              </div>

              <h1 className="text-3xl sm:text-4xl font-black text-[#202124] tracking-tight">
                {collegeCourseInfo.subject}
              </h1>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs sm:text-sm font-semibold text-gray-600">
                <span>Subject Code: {collegeCourseInfo.subjectCode}</span>
                <span>•</span>
                <span>Credits: {collegeCourseInfo.credits}</span>
                <span>•</span>
                <span>{collegeCourseInfo.ltp}</span>
                <span>•</span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-gray-500" />
                  Examination: {collegeCourseInfo.examination}
                </span>
              </div>
            </div>

            {/* Overall Course Progress Box */}
            <div className="bg-white rounded-2xl p-4 sm:p-5 border border-gray-200/80 min-w-[260px] space-y-2 shadow-xs">
              <div className="flex items-center justify-between text-xs font-bold text-gray-500">
                <span>Syllabus Completion</span>
                <span className="text-[#202124] font-black">{overallPercent}%</span>
              </div>
              <p className="text-2xl font-black text-[#202124]">
                {totalCompleted}{" "}
                <span className="text-sm font-semibold text-gray-500">
                  / {totalQuestionsCount} Questions
                </span>
              </p>
              <div className="w-full h-2.5 rounded-full bg-gray-100 overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#F6C900] transition-all duration-300"
                  style={{ width: `${overallPercent}%` }}
                />
              </div>
              <p className="text-[11px] text-gray-500 font-medium">
                {collegeSyllabusUnits.length} Units • {totalTopicsCount} Topics • 5
                Questions / Topic
              </p>
            </div>
          </div>

          {/* Unit Quick Tabs + Breadcrumbs */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t border-gray-200/70">
            <div className="flex items-center gap-2 flex-wrap">
              <button
                type="button"
                onClick={() => {
                  setSelectedUnitId(null);
                  setSelectedTopicId(null);
                  setSelectedQuestionId(null);
                }}
                className={`px-3.5 py-2 rounded-full text-xs font-extrabold transition-all border ${
                  !activeUnit
                    ? "bg-[#202124] text-[#F6C900] border-[#202124]"
                    : "bg-white text-[#202124] border-gray-200 hover:bg-gray-50"
                }`}
              >
                All 4 Units
              </button>
              {collegeSyllabusUnits.map((unit) => {
                const isSelected = activeUnit?.id === unit.id;
                const stats = getUnitStats(unit);
                return (
                  <button
                    key={unit.id}
                    type="button"
                    onClick={() => openUnit(unit.id)}
                    className={`px-3.5 py-2 rounded-full text-xs font-extrabold transition-all border inline-flex items-center gap-1.5 ${
                      isSelected
                        ? "bg-[#F6C900] text-[#202124] border-[#E5BA00] shadow-xs"
                        : "bg-white text-[#202124] border-gray-200 hover:bg-gray-50"
                    }`}
                  >
                    <span>{unit.unitCode}</span>
                    <span className="text-[10px] opacity-75 font-bold">
                      ({stats.done}/{stats.total})
                    </span>
                  </button>
                );
              })}
            </div>

            {activeTopic && activeUnit && (
              <button
                type="button"
                onClick={() => setSelectedTopicId(null)}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#202124] hover:underline self-start sm:self-auto"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to {activeUnit.unitCode} Topics</span>
              </button>
            )}
          </div>
        </div>
      </section>

      {/* =========================================================
          DIFFICULTY FILTER BAR (Displayed inside Unit / Topic view)
          ========================================================= */}
      {activeUnit && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-gray-200/80 shadow-xs">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="inline-flex items-center gap-1 text-xs font-bold text-gray-500 mr-1">
                <Filter className="w-3.5 h-3.5" />
                <span>Difficulty:</span>
              </span>
              {DIFFICULTY_FILTERS.map((diff) => (
                <button
                  key={diff}
                  type="button"
                  onClick={() => setDifficultyFilter(diff)}
                  className={`px-3 py-1 rounded-full text-xs font-bold border transition-colors ${
                    difficultyFilter === diff
                      ? "bg-[#202124] text-[#F6C900] border-[#202124]"
                      : "bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100"
                  }`}
                >
                  {diff}
                </button>
              ))}
            </div>

            {!activeTopic && (
              <div className="relative w-full md:w-72">
                <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={topicSearch}
                  onChange={(e) => setTopicSearch(e.target.value)}
                  placeholder="Search topics in this unit..."
                  className="w-full pl-8 pr-3 py-1.5 rounded-full border border-gray-200 bg-gray-50 text-xs focus:outline-none focus:border-[#202124] focus:bg-white"
                />
              </div>
            )}
          </div>
        </section>
      )}

      {/* =========================================================
          VIEW 1: ALL 4 SYLLABUS UNITS GRID
          ========================================================= */}
      {!activeUnit && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {collegeSyllabusUnits.map((unit) => {
              const stats = getUnitStats(unit);
              return (
                <div
                  key={unit.id}
                  className="bg-white rounded-3xl p-6 sm:p-7 border border-gray-200/80 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:border-gray-300 transition-all flex flex-col justify-between gap-5"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-xs font-black">
                        {unit.unitCode}
                      </span>
                      <span className="text-xs font-bold text-gray-500">
                        {unit.topics.length} Topics • {stats.total} Questions
                      </span>
                    </div>

                    <h2 className="text-xl sm:text-2xl font-black text-[#202124] leading-snug">
                      {unit.title}
                    </h2>

                    {/* Topic Pills Preview */}
                    <div className="flex flex-wrap gap-1.5">
                      {unit.topics.map((t) => {
                        const tStats = getTopicStats(t);
                        return (
                          <button
                            key={t.id}
                            type="button"
                            onClick={() => openTopic(unit.id, t.id)}
                            className={`text-[11px] font-semibold px-2.5 py-1 rounded-lg border transition-colors text-left ${
                              tStats.done === tStats.total
                                ? "bg-emerald-50 text-emerald-800 border-emerald-200"
                                : "bg-gray-50 hover:bg-amber-50 text-gray-700 border-gray-200/80"
                            }`}
                          >
                            {t.topicNumber}. {t.title}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="space-y-3 pt-2 border-t border-gray-100">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-gray-500">
                        Unit Progress: {stats.done} / {stats.total} solved
                      </span>
                      <span className="font-black text-[#202124]">{stats.pct}%</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-gray-100 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#F6C900] transition-all duration-300"
                        style={{ width: `${stats.pct}%` }}
                      />
                    </div>

                    <button
                      type="button"
                      onClick={() => openUnit(unit.id)}
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#202124] hover:bg-black text-white font-extrabold text-xs sm:text-sm transition-colors"
                    >
                      <span>Explore {unit.unitCode} Topics</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* =========================================================
          VIEW 2: TOPICS INSIDE SELECTED UNIT
          ========================================================= */}
      {activeUnit && !activeTopic && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <span className="text-xs font-black uppercase tracking-wider text-amber-700">
                {activeUnit.unitCode}
              </span>
              <h2 className="text-2xl font-black text-[#202124]">
                {activeUnit.title}
              </h2>
            </div>
            <span className="text-xs font-bold text-gray-500">
              Showing {filteredUnitTopics.length} of {activeUnit.topics.length} topics
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredUnitTopics.map((topic) => {
              const tStats = getTopicStats(topic);
              const visibleQuestions =
                difficultyFilter === "All"
                  ? topic.questions
                  : topic.questions.filter((q) => q.difficulty === difficultyFilter);

              return (
                <div
                  key={topic.id}
                  className="bg-white rounded-3xl p-5 sm:p-6 border border-gray-200/80 shadow-[0_4px_16px_rgba(0,0,0,0.03)] flex flex-col justify-between gap-4 hover:border-gray-300 transition-all"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-gray-100 text-[#202124] text-[11px] font-black">
                        <Layers className="w-3 h-3 text-amber-600" />
                        <span>Topic {topic.topicNumber}</span>
                      </span>
                      <span
                        className={`text-[11px] font-extrabold px-2.5 py-0.5 rounded-full border ${
                          tStats.done === tStats.total
                            ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                            : "bg-amber-50 text-amber-900 border-amber-200"
                        }`}
                      >
                        {tStats.done} / {tStats.total} Done
                      </span>
                    </div>

                    <h3 className="text-lg font-black text-[#202124] leading-snug">
                      {topic.title}
                    </h3>

                    <p className="text-xs text-gray-600 leading-relaxed line-clamp-2">
                      {topic.summary}
                    </p>

                    {/* Mini list of the 5 questions */}
                    <div className="space-y-1.5 pt-1">
                      {visibleQuestions.map((q) => {
                        const isDone = Boolean(completedMap[q.id]);
                        return (
                          <button
                            key={q.id}
                            type="button"
                            onClick={() => openQuestion(q)}
                            className="w-full text-left px-3 py-2 rounded-xl bg-gray-50 hover:bg-[#FFF9E8] border border-gray-100 hover:border-amber-200 transition-colors flex items-center justify-between gap-2 group"
                          >
                            <span className="text-xs font-bold text-[#202124] truncate group-hover:underline">
                              Q{q.questionNumber}. {q.title}
                            </span>
                            {isDone ? (
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                            ) : (
                              <ChevronRight className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => openTopic(activeUnit.id, topic.id)}
                    className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-[#F6C900] hover:bg-[#E5BA00] text-[#202124] font-extrabold text-xs transition-colors"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>View All 5 Questions</span>
                  </button>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* =========================================================
          VIEW 3: 5 QUESTIONS INSIDE SELECTED TOPIC
          ========================================================= */}
      {activeUnit && activeTopic && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <div className="bg-white rounded-3xl p-6 border border-gray-200/80 shadow-xs space-y-2">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <span className="text-xs font-black uppercase tracking-wider text-amber-700">
                {activeUnit.unitCode} • Topic {activeTopic.topicNumber}
              </span>
              <span className="text-xs font-bold text-gray-500">
                {getTopicStats(activeTopic).done} / {activeTopic.questions.length}{" "}
                Questions Completed
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#202124]">
              {activeTopic.title}
            </h2>
            <p className="text-xs sm:text-sm text-gray-600">{activeTopic.summary}</p>
          </div>

          <div className="space-y-3">
            {filteredTopicQuestions.map((q) => {
              const isDone = Boolean(completedMap[q.id]);
              return (
                <div
                  key={q.id}
                  className="bg-white rounded-2xl p-5 border border-gray-200/80 shadow-xs hover:border-gray-300 transition-all flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="space-y-1.5 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="px-2.5 py-0.5 rounded-full bg-[#202124] text-[#F6C900] text-[11px] font-black">
                        Question {q.questionNumber}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-gray-100 text-gray-700 text-[11px] font-bold">
                        {QUESTION_TYPE_LABELS[q.questionType]}
                      </span>
                      <DifficultyBadge difficulty={q.difficulty} />
                      {isDone && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] font-bold">
                          <CheckCircle2 className="w-3 h-3" />
                          Completed
                        </span>
                      )}
                    </div>

                    <h3 className="text-base sm:text-lg font-black text-[#202124]">
                      {q.title}
                    </h3>
                    <p className="text-xs text-gray-600 line-clamp-2 leading-relaxed">
                      {q.problemDescription}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => openQuestion(q)}
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#F6C900] hover:bg-[#E5BA00] text-[#202124] font-extrabold text-xs sm:text-sm shrink-0 transition-colors"
                  >
                    <span>{isDone ? "Practice Again" : "Open in C IDE"}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              );
            })}

            {filteredTopicQuestions.length === 0 && (
              <div className="p-8 text-center rounded-2xl bg-white border border-dashed border-gray-200 space-y-2">
                <p className="text-sm font-bold text-[#202124]">
                  No questions match &ldquo;{difficultyFilter}&rdquo; difficulty in this
                  topic.
                </p>
                <button
                  type="button"
                  onClick={() => setDifficultyFilter("All")}
                  className="text-xs font-extrabold text-amber-700 hover:underline"
                >
                  Show All 5 Questions
                </button>
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  );
}

export default function CollegePracticePage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center text-sm font-semibold text-gray-500">
          Loading College Practice (ESC-CSE-101G)...
        </div>
      }
    >
      <CollegePracticeContent />
    </Suspense>
  );
}
