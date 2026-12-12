"use client";

import React, { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  Terminal,
  Search,
  CheckCircle2,
  ChevronRight,
  SlidersHorizontal,
  BookOpen,
  GraduationCap
} from "lucide-react";
import { CodeLabSubnav } from "@/components/codelab/CodeLabSubnav";
import {
  IntegratedCQuestionData,
  IntegratedCWorkspace
} from "@/components/codelab/IntegratedCWorkspace";
import { cExercises } from "@/data/codelab/cExercises";
import {
  cUniversitySyllabusExercises,
  UNIVERSITY_UNITS
} from "@/data/codelab/cUniversitySyllabus";
import { cBeginnerDemos } from "@/data/codelab/cBeginnerDemos";
import {
  CExercise,
  CExerciseCategory,
  CodeLabProgress,
  DifficultyLevel
} from "@/types/codelab";
import { getCodeLabProgress } from "@/lib/codelab/storage";

type WorkspaceMode = "challenges" | "university" | "demos";

function CPracticePageContent() {
  const searchParams = useSearchParams();
  const initialExParam = searchParams.get("ex");
  const initialDemoParam = searchParams.get("demo");
  const initialSetParam = searchParams.get("set");

  const [workspaceMode, setWorkspaceMode] = useState<WorkspaceMode>(() => {
    if (initialDemoParam) return "demos";
    if (
      initialSetParam === "university" ||
      (initialExParam && cUniversitySyllabusExercises.some((e) => e.id === initialExParam))
    ) {
      return "university";
    }
    return "challenges";
  });

  const [selectedSkillId, setSelectedSkillId] = useState<string>(() => {
    const found = cExercises.find((e) => e.id === initialExParam);
    return found ? found.id : cExercises[0].id;
  });

  const [selectedUniId, setSelectedUniId] = useState<string>(() => {
    const found = cUniversitySyllabusExercises.find((e) => e.id === initialExParam);
    return found ? found.id : cUniversitySyllabusExercises[0].id;
  });

  const [selectedDemoId, setSelectedDemoId] = useState<string>(() => {
    const found = cBeginnerDemos.find((d) => d.id === initialDemoParam);
    return found ? found.id : cBeginnerDemos[0].id;
  });

  const activeSkillExercise: CExercise = useMemo(
    () => cExercises.find((e) => e.id === selectedSkillId) || cExercises[0],
    [selectedSkillId]
  );

  const activeUniExercise: CExercise = useMemo(
    () =>
      cUniversitySyllabusExercises.find((e) => e.id === selectedUniId) ||
      cUniversitySyllabusExercises[0],
    [selectedUniId]
  );

  const activeDemo = useMemo(
    () => cBeginnerDemos.find((d) => d.id === selectedDemoId) || cBeginnerDemos[0],
    [selectedDemoId]
  );

  const [categoryFilter, setCategoryFilter] = useState<CExerciseCategory | "All">("All");
  const [unitFilter, setUnitFilter] = useState<number | "All">("All");
  const [difficultyFilter, setDifficultyFilter] = useState<DifficultyLevel | "All">("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [showExerciseList, setShowExerciseList] = useState<boolean>(false);
  const [progress, setProgress] = useState<CodeLabProgress | null>(null);

  useEffect(() => {
    setProgress(getCodeLabProgress());
  }, []);

  useEffect(() => {
    if (initialExParam && cUniversitySyllabusExercises.some((e) => e.id === initialExParam)) {
      setWorkspaceMode("university");
      setSelectedUniId(initialExParam);
    } else if (initialExParam && cExercises.some((e) => e.id === initialExParam)) {
      setWorkspaceMode("challenges");
      setSelectedSkillId(initialExParam);
    } else if (initialSetParam === "university") {
      setWorkspaceMode("university");
    } else if (initialDemoParam && cBeginnerDemos.some((d) => d.id === initialDemoParam)) {
      setWorkspaceMode("demos");
      setSelectedDemoId(initialDemoParam);
    }
  }, [initialExParam, initialDemoParam, initialSetParam]);

  const filteredSkillExercises = useMemo(() => {
    return cExercises.filter((ex) => {
      const catMatch = categoryFilter === "All" || ex.category === categoryFilter;
      const diffMatch = difficultyFilter === "All" || ex.difficulty === difficultyFilter;
      const q = searchQuery.toLowerCase().trim();
      const searchMatch =
        !q ||
        ex.title.toLowerCase().includes(q) ||
        ex.topic.toLowerCase().includes(q) ||
        (ex.conceptTested || "").toLowerCase().includes(q);
      return catMatch && diffMatch && searchMatch;
    });
  }, [categoryFilter, difficultyFilter, searchQuery]);

  const groupedSkillByCategory = useMemo(() => {
    const groups: { category: CExerciseCategory; items: CExercise[] }[] = [
      { category: "Basics", items: [] },
      { category: "Intermediate", items: [] },
      { category: "Advanced", items: [] }
    ];
    for (const ex of filteredSkillExercises) {
      const group = groups.find((g) => g.category === ex.category);
      if (group) group.items.push(ex);
    }
    return groups.filter((g) => g.items.length > 0);
  }, [filteredSkillExercises]);

  const filteredUniExercises = useMemo(() => {
    return cUniversitySyllabusExercises.filter((ex) => {
      const unitMatch = unitFilter === "All" || ex.unitNumber === unitFilter;
      const diffMatch = difficultyFilter === "All" || ex.difficulty === difficultyFilter;
      const q = searchQuery.toLowerCase().trim();
      const searchMatch =
        !q ||
        ex.title.toLowerCase().includes(q) ||
        ex.topic.toLowerCase().includes(q) ||
        (ex.unit || "").toLowerCase().includes(q) ||
        (ex.conceptTested || "").toLowerCase().includes(q);
      return unitMatch && diffMatch && searchMatch;
    });
  }, [unitFilter, difficultyFilter, searchQuery]);

  const groupedUniByUnit = useMemo(() => {
    return UNIVERSITY_UNITS.map((u) => ({
      unitNumber: u.unitNumber,
      title: u.title,
      items: filteredUniExercises.filter((ex) => ex.unitNumber === u.unitNumber)
    })).filter((g) => g.items.length > 0);
  }, [filteredUniExercises]);

  const completedMap = progress?.completedExercises || {};
  const completedSkillCount = cExercises.filter((e) => Boolean(completedMap[e.id])).length;
  const completedUniCount = cUniversitySyllabusExercises.filter((e) =>
    Boolean(completedMap[e.id])
  ).length;

  const activeSkillIdx = cExercises.findIndex((e) => e.id === activeSkillExercise.id);
  const activeUniIdx = cUniversitySyllabusExercises.findIndex(
    (e) => e.id === activeUniExercise.id
  );
  const activeDemoIdx = cBeginnerDemos.findIndex((d) => d.id === activeDemo.id);

  const mappedQuestion: IntegratedCQuestionData = useMemo(() => {
    if (workspaceMode === "demos") {
      return activeDemo;
    }
    if (workspaceMode === "university") {
      return {
        id: activeUniExercise.id,
        track: "c",
        title: `${activeUniExercise.serialNumber}. ${activeUniExercise.title}`,
        topic: activeUniExercise.topic,
        conceptTested: activeUniExercise.conceptTested,
        categoryLabel: `University Syllabus Practice • Unit ${activeUniExercise.unitNumber}`,
        difficulty: activeUniExercise.difficulty,
        problemDescription: activeUniExercise.problemDescription,
        inputFormat: activeUniExercise.inputFormat,
        outputFormat: activeUniExercise.outputFormat,
        examples: activeUniExercise.examples,
        constraints: activeUniExercise.constraints,
        starterCode: activeUniExercise.starterCode,
        defaultInput: activeUniExercise.defaultInput,
        testCases: activeUniExercise.testCases,
        hints: activeUniExercise.hints,
        solutionExplanation: activeUniExercise.solutionExplanation,
        sampleSolution: activeUniExercise.sampleSolution,
        friendlyDemoCode: activeUniExercise.friendlyDemoCode
      };
    }
    return {
      id: activeSkillExercise.id,
      track: "c",
      title: activeSkillExercise.title,
      topic: activeSkillExercise.topic,
      conceptTested: activeSkillExercise.conceptTested,
      categoryLabel: `Skill Builder Practice • ${activeSkillExercise.category}`,
      difficulty: activeSkillExercise.difficulty,
      problemDescription: activeSkillExercise.problemDescription,
      inputFormat: activeSkillExercise.inputFormat,
      outputFormat: activeSkillExercise.outputFormat,
      examples: activeSkillExercise.examples,
      constraints: activeSkillExercise.constraints,
      starterCode: activeSkillExercise.starterCode,
      defaultInput: activeSkillExercise.defaultInput,
      testCases: activeSkillExercise.testCases,
      hints: activeSkillExercise.hints,
      solutionExplanation: activeSkillExercise.solutionExplanation,
      sampleSolution: activeSkillExercise.sampleSolution,
      friendlyDemoCode: activeSkillExercise.friendlyDemoCode
    };
  }, [workspaceMode, activeDemo, activeUniExercise, activeSkillExercise]);

  const currentCompleted =
    workspaceMode === "university"
      ? Boolean(completedMap[activeUniExercise.id])
      : workspaceMode === "challenges"
      ? Boolean(completedMap[activeSkillExercise.id])
      : false;

  return (
    <div className="pb-20">
      <CodeLabSubnav />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 space-y-5">
        {/* Top Workspace Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-gray-100">
          <div className="space-y-1">
            <div className="flex items-center gap-2 flex-wrap">
              <span
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-bold ${
                  workspaceMode === "university"
                    ? "bg-[#121316] border-[#121316] text-[#F6C900]"
                    : "bg-amber-50 border-amber-200/70 text-amber-900"
                }`}
              >
                {workspaceMode === "university" ? (
                  <GraduationCap className="w-3.5 h-3.5 text-[#F6C900]" />
                ) : (
                  <Terminal className="w-3.5 h-3.5 text-amber-700" />
                )}
                {workspaceMode === "university"
                  ? "University Syllabus Practice (Units 1–6)"
                  : workspaceMode === "demos"
                  ? "Beginner Console Demos"
                  : "Skill Builder Practice"}
              </span>
              {workspaceMode !== "demos" && (
                <span className="text-xs font-bold text-gray-500">
                  {workspaceMode === "university"
                    ? `${completedUniCount} / ${cUniversitySyllabusExercises.length} Completed`
                    : `${completedSkillCount} / ${cExercises.length} Completed`}
                </span>
              )}
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-[#202124]">
              C Programming IDE
            </h1>
          </div>

          <div className="flex items-center flex-wrap gap-2">
            <div className="inline-flex flex-wrap items-center bg-gray-100 p-1 rounded-full border border-gray-200 gap-0.5">
              <button
                type="button"
                onClick={() => {
                  setWorkspaceMode("university");
                  setDifficultyFilter("All");
                  setShowExerciseList(true);
                }}
                className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold transition-all ${
                  workspaceMode === "university"
                    ? "bg-[#121316] text-[#F6C900] shadow-xs"
                    : "text-gray-700 hover:text-[#202124]"
                }`}
              >
                University Syllabus ({cUniversitySyllabusExercises.length})
              </button>
              <button
                type="button"
                onClick={() => {
                  setWorkspaceMode("challenges");
                  setDifficultyFilter("All");
                }}
                className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold transition-all ${
                  workspaceMode === "challenges"
                    ? "bg-[#202124] text-[#F6C900] shadow-xs"
                    : "text-gray-700 hover:text-[#202124]"
                }`}
              >
                Skill Builder ({cExercises.length})
              </button>
              <button
                type="button"
                onClick={() => {
                  setWorkspaceMode("demos");
                  setShowExerciseList(false);
                }}
                className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold transition-all ${
                  workspaceMode === "demos"
                    ? "bg-[#F6C900] text-[#202124] shadow-xs"
                    : "text-gray-700 hover:text-[#202124]"
                }`}
              >
                Beginner Demos ({cBeginnerDemos.length})
              </button>
            </div>
            <Link
              href="/codelab/college"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FFF9E8] border border-amber-200/80 hover:bg-amber-100/70 text-xs font-bold text-[#202124]"
            >
              <BookOpen className="w-3.5 h-3.5 text-amber-700" />
              <span>College Syllabus (ESC-CSE-101G)</span>
            </Link>
            {workspaceMode !== "demos" && (
              <button
                type="button"
                onClick={() => setShowExerciseList((v) => !v)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-gray-200 hover:bg-gray-50 text-xs font-bold text-[#202124] shadow-xs"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>
                  {showExerciseList
                    ? "Hide Catalog"
                    : workspaceMode === "university"
                    ? `Browse All ${cUniversitySyllabusExercises.length} Syllabus Questions`
                    : `Browse All ${cExercises.length} Exercises`}
                </span>
              </button>
            )}
          </div>
        </div>

        {/* Beginner Console Demos Selector Strip */}
        {workspaceMode === "demos" && (
          <div className="bg-[#FAF9F5] rounded-3xl p-4 sm:p-5 border border-gray-200/80 space-y-3">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <p className="text-xs font-black uppercase tracking-wider text-gray-500">
                Beginner Interactive Console Demos (Run Directly in Unified Terminal)
              </p>
              <span className="text-[11px] font-semibold text-gray-500">
                Uses clear input prompts, descriptive labels &amp; commented C structure
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
              {cBeginnerDemos.map((demo, idx) => {
                const isSelected = demo.id === activeDemo.id;
                return (
                  <button
                    key={demo.id}
                    type="button"
                    onClick={() => setSelectedDemoId(demo.id)}
                    className={`text-left px-3.5 py-2.5 rounded-2xl border transition-all flex items-center justify-between gap-2 ${
                      isSelected
                        ? "bg-white border-[#F6C900] ring-2 ring-[#F6C900]/40 shadow-xs"
                        : "bg-white border-gray-200/80 hover:border-gray-300"
                    }`}
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-[#202124] truncate">
                        {idx + 1}. {demo.title}
                      </p>
                      <p className="text-[11px] text-gray-500 truncate">
                        {demo.questionTypeLabel}
                      </p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-gray-400 shrink-0" />
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* University Syllabus Practice Catalog (Units 1–6, Sequential #1–19) */}
        {workspaceMode === "university" && showExerciseList && (
          <div className="bg-[#FAF9F5] rounded-3xl p-4 sm:p-5 border border-gray-200/80 space-y-4">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setUnitFilter("All")}
                  className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${
                    unitFilter === "All"
                      ? "bg-[#202124] text-white"
                      : "bg-white text-gray-700 border border-gray-200 hover:bg-gray-50"
                  }`}
                >
                  All Units
                </button>
                {UNIVERSITY_UNITS.map((u) => (
                  <button
                    key={u.unitNumber}
                    type="button"
                    onClick={() => setUnitFilter(u.unitNumber)}
                    className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${
                      unitFilter === u.unitNumber
                        ? "bg-[#202124] text-white"
                        : "bg-white text-gray-700 border border-gray-200 hover:bg-gray-50"
                    }`}
                  >
                    {u.label}
                  </button>
                ))}
                <span className="text-gray-300 px-1">|</span>
                {(["All", "Easy", "Medium", "Hard"] as const).map((diff) => (
                  <button
                    key={diff}
                    type="button"
                    onClick={() => setDifficultyFilter(diff)}
                    className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${
                      difficultyFilter === diff
                        ? "bg-[#F6C900] text-[#202124]"
                        : "bg-white text-gray-700 border border-gray-200 hover:bg-gray-50"
                    }`}
                  >
                    {diff}
                  </button>
                ))}
              </div>

              <div className="relative w-full lg:w-64">
                <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search unit, topic, or title..."
                  className="w-full pl-9 pr-3 py-1.5 rounded-full border border-gray-200 bg-white text-xs focus:outline-none focus:border-[#202124]"
                />
              </div>
            </div>

            {groupedUniByUnit.length > 0 ? (
              <div className="space-y-4">
                {groupedUniByUnit.map((group) => (
                  <div key={group.unitNumber} className="space-y-2">
                    <h2 className="text-[11px] font-black uppercase tracking-wider text-gray-600">
                      {group.title}
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                      {group.items.map((ex) => {
                        const isSelected = ex.id === activeUniExercise.id;
                        const isDone = Boolean(completedMap[ex.id]);
                        return (
                          <button
                            key={ex.id}
                            type="button"
                            onClick={() => {
                              setSelectedUniId(ex.id);
                              setShowExerciseList(false);
                            }}
                            className={`text-left px-3.5 py-2.5 rounded-2xl border transition-all flex items-center justify-between gap-2 ${
                              isSelected
                                ? "bg-white border-[#F6C900] ring-2 ring-[#F6C900]/40 shadow-xs"
                                : "bg-white border-gray-200/80 hover:border-gray-300"
                            }`}
                          >
                            <div className="min-w-0">
                              <p className="text-xs font-bold text-[#202124] truncate">
                                {ex.serialNumber}. {ex.title}
                              </p>
                              <p className="text-[11px] text-gray-500 truncate">
                                {ex.topic} • {ex.difficulty}
                              </p>
                            </div>
                            {isDone ? (
                              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                            ) : (
                              <ChevronRight className="w-4 h-4 text-gray-400 shrink-0" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-6 text-center bg-white rounded-2xl border border-dashed border-gray-200 text-xs text-gray-500">
                No syllabus questions matched your filters.
              </div>
            )}
          </div>
        )}

        {/* Skill Builder Practice Catalog */}
        {workspaceMode === "challenges" && showExerciseList && (
          <div className="bg-[#FAF9F5] rounded-3xl p-4 sm:p-5 border border-gray-200/80 space-y-4">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                {(["All", "Basics", "Intermediate", "Advanced"] as const).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategoryFilter(cat)}
                    className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${
                      categoryFilter === cat
                        ? "bg-[#202124] text-white"
                        : "bg-white text-gray-700 border border-gray-200 hover:bg-gray-50"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
                <span className="text-gray-300 px-1">|</span>
                {(["All", "Easy", "Medium", "Hard"] as const).map((diff) => (
                  <button
                    key={diff}
                    type="button"
                    onClick={() => setDifficultyFilter(diff)}
                    className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${
                      difficultyFilter === diff
                        ? "bg-[#F6C900] text-[#202124]"
                        : "bg-white text-gray-700 border border-gray-200 hover:bg-gray-50"
                    }`}
                  >
                    {diff}
                  </button>
                ))}
              </div>

              <div className="relative w-full lg:w-64">
                <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search topic or title..."
                  className="w-full pl-9 pr-3 py-1.5 rounded-full border border-gray-200 bg-white text-xs focus:outline-none focus:border-[#202124]"
                />
              </div>
            </div>

            {groupedSkillByCategory.length > 0 ? (
              <div className="space-y-3">
                {groupedSkillByCategory.map((group) => (
                  <div key={group.category} className="space-y-1.5">
                    <h2 className="text-[11px] font-black uppercase tracking-wider text-gray-500">
                      {group.category}
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                      {group.items.map((ex) => {
                        const isSelected = ex.id === activeSkillExercise.id;
                        const isDone = Boolean(completedMap[ex.id]);
                        return (
                          <button
                            key={ex.id}
                            type="button"
                            onClick={() => {
                              setSelectedSkillId(ex.id);
                              setShowExerciseList(false);
                            }}
                            className={`text-left px-3.5 py-2.5 rounded-2xl border transition-all flex items-center justify-between gap-2 ${
                              isSelected
                                ? "bg-white border-[#F6C900] ring-2 ring-[#F6C900]/40 shadow-xs"
                                : "bg-white border-gray-200/80 hover:border-gray-300"
                            }`}
                          >
                            <div className="min-w-0">
                              <p className="text-xs font-bold text-[#202124] truncate">
                                {ex.order}. {ex.title}
                              </p>
                              <p className="text-[11px] text-gray-500 truncate">
                                {ex.topic} • {ex.difficulty}
                              </p>
                            </div>
                            {isDone ? (
                              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                            ) : (
                              <ChevronRight className="w-4 h-4 text-gray-400 shrink-0" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-6 text-center bg-white rounded-2xl border border-dashed border-gray-200 text-xs text-gray-500">
                No exercises matched your filters.
              </div>
            )}
          </div>
        )}

        {/* Unified VS Code-Style Integrated Coding Workspace */}
        <IntegratedCWorkspace
          question={mappedQuestion}
          isCompleted={currentCompleted}
          onProgressUpdated={(next) => setProgress(next)}
          hasPrev={
            workspaceMode === "demos"
              ? activeDemoIdx > 0
              : workspaceMode === "university"
              ? activeUniIdx > 0
              : activeSkillIdx > 0
          }
          hasNext={
            workspaceMode === "demos"
              ? activeDemoIdx < cBeginnerDemos.length - 1
              : workspaceMode === "university"
              ? activeUniIdx < cUniversitySyllabusExercises.length - 1
              : activeSkillIdx < cExercises.length - 1
          }
          onPrevQuestion={() => {
            if (workspaceMode === "demos") {
              if (activeDemoIdx > 0) setSelectedDemoId(cBeginnerDemos[activeDemoIdx - 1].id);
            } else if (workspaceMode === "university") {
              if (activeUniIdx > 0) {
                setSelectedUniId(cUniversitySyllabusExercises[activeUniIdx - 1].id);
              }
            } else if (activeSkillIdx > 0) {
              setSelectedSkillId(cExercises[activeSkillIdx - 1].id);
            }
          }}
          onNextQuestion={() => {
            if (workspaceMode === "demos") {
              if (activeDemoIdx < cBeginnerDemos.length - 1) {
                setSelectedDemoId(cBeginnerDemos[activeDemoIdx + 1].id);
              }
            } else if (workspaceMode === "university") {
              if (activeUniIdx < cUniversitySyllabusExercises.length - 1) {
                setSelectedUniId(cUniversitySyllabusExercises[activeUniIdx + 1].id);
              }
            } else if (activeSkillIdx < cExercises.length - 1) {
              setSelectedSkillId(cExercises[activeSkillIdx + 1].id);
            }
          }}
        />
      </div>
    </div>
  );
}

export default function CPracticePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[60vh] flex items-center justify-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#F6C900]" />
        </div>
      }
    >
      <CPracticePageContent />
    </Suspense>
  );
}
