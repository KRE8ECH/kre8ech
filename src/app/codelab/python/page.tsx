"use client";

import React, { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  Terminal,
  Search,
  CheckCircle2,
  BookOpen,
  GraduationCap,
  SlidersHorizontal,
  Play
} from "lucide-react";
import { CodeLabSubnav } from "@/components/codelab/CodeLabSubnav";
import {
  IntegratedMultiLangWorkspace,
  MultiLangQuestionData
} from "@/components/codelab/IntegratedMultiLangWorkspace";
import { pythonExercises } from "@/data/codelab/pythonExercises";
import {
  PYTHON_UNIVERSITY_UNITS,
  pythonUniversitySyllabusExercises
} from "@/data/codelab/pythonUniversitySyllabus";
import { pythonBeginnerDemos } from "@/data/codelab/pythonBeginnerDemos";
import {
  CExercise,
  CodeLabProgress,
  DifficultyLevel
} from "@/types/codelab";
import { getCodeLabProgress } from "@/lib/codelab/storage";

type WorkspaceMode = "university" | "challenges" | "demos";

function PythonPracticeContent() {
  const searchParams = useSearchParams();
  const initialExParam = searchParams.get("ex");
  const initialDemoParam = searchParams.get("demo");
  const initialSetParam = searchParams.get("set");

  const [workspaceMode, setWorkspaceMode] = useState<WorkspaceMode>(() => {
    if (initialDemoParam) return "demos";
    if (
      initialSetParam === "challenges" ||
      (initialExParam && pythonExercises.some((e) => e.id === initialExParam))
    ) {
      return "challenges";
    }
    return "university";
  });

  const [selectedUniId, setSelectedUniId] = useState<string>(() => {
    const found = pythonUniversitySyllabusExercises.find((e) => e.id === initialExParam);
    return found ? found.id : pythonUniversitySyllabusExercises[0].id;
  });

  const [selectedSkillId, setSelectedSkillId] = useState<string>(() => {
    const found = pythonExercises.find((e) => e.id === initialExParam);
    return found ? found.id : pythonExercises[0].id;
  });

  const [selectedDemoId, setSelectedDemoId] = useState<string>(() => {
    const found = pythonBeginnerDemos.find((d) => d.id === initialDemoParam);
    return found ? found.id : pythonBeginnerDemos[0].id;
  });

  const [unitFilter, setUnitFilter] = useState<number | "All">("All");
  const [difficultyFilter, setDifficultyFilter] = useState<DifficultyLevel | "All">("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [showListMobile, setShowListMobile] = useState(false);
  const [progress, setProgress] = useState<CodeLabProgress | null>(null);

  useEffect(() => {
    setProgress(getCodeLabProgress());
  }, []);

  const completedMap = progress?.completedExercises || {};
  const savedCodeMap = progress?.savedCode || {};

  const filteredUni = useMemo(() => {
    return pythonUniversitySyllabusExercises.filter((ex) => {
      const uMatch = unitFilter === "All" || ex.unitNumber === unitFilter;
      const dMatch = difficultyFilter === "All" || ex.difficulty === difficultyFilter;
      const q = searchQuery.toLowerCase().trim();
      const sMatch =
        !q ||
        ex.title.toLowerCase().includes(q) ||
        ex.topic.toLowerCase().includes(q) ||
        (ex.conceptTested || "").toLowerCase().includes(q);
      return uMatch && dMatch && sMatch;
    });
  }, [unitFilter, difficultyFilter, searchQuery]);

  const filteredSkill = useMemo(() => {
    return pythonExercises.filter((ex) => {
      const dMatch = difficultyFilter === "All" || ex.difficulty === difficultyFilter;
      const q = searchQuery.toLowerCase().trim();
      const sMatch =
        !q ||
        ex.title.toLowerCase().includes(q) ||
        ex.topic.toLowerCase().includes(q) ||
        (ex.conceptTested || "").toLowerCase().includes(q);
      return dMatch && sMatch;
    });
  }, [difficultyFilter, searchQuery]);

  const activeUni: CExercise =
    pythonUniversitySyllabusExercises.find((e) => e.id === selectedUniId) ||
    pythonUniversitySyllabusExercises[0];
  const activeSkill: CExercise =
    pythonExercises.find((e) => e.id === selectedSkillId) || pythonExercises[0];
  const activeDemo =
    pythonBeginnerDemos.find((d) => d.id === selectedDemoId) || pythonBeginnerDemos[0];

  const activeQuestion: MultiLangQuestionData = useMemo(() => {
    if (workspaceMode === "demos") {
      return {
        id: activeDemo.id,
        title: activeDemo.title,
        topic: activeDemo.topic,
        categoryLabel: "Beginner Demo",
        difficulty: "Easy",
        problemDescription: activeDemo.description,
        inputFormat: activeDemo.defaultInput
          ? "Interactive input requested directly in Terminal."
          : "No input required.",
        outputFormat: "Descriptive beginner-friendly output.",
        examples: activeDemo.defaultInput
          ? [{ input: activeDemo.defaultInput, output: "Run the program to see live output." }]
          : [],
        constraints: ["Experiment freely by editing the code."],
        starterCode: activeDemo.code,
        defaultInput: activeDemo.defaultInput,
        testCases: [],
        hints: [activeDemo.explanation],
        sampleSolution: activeDemo.code,
        solutionExplanation: activeDemo.explanation,
        hideTestCasesButton: true
      };
    }

    const src = workspaceMode === "university" ? activeUni : activeSkill;
    return {
      id: src.id,
      title: src.serialNumber ? `#${src.serialNumber} ${src.title}` : src.title,
      topic: src.topic,
      conceptTested: src.conceptTested,
      categoryLabel:
        workspaceMode === "university" ? src.unit || "University Syllabus" : src.category,
      difficulty: src.difficulty,
      problemDescription: src.problemDescription,
      inputFormat: src.inputFormat,
      outputFormat: src.outputFormat,
      examples: src.examples,
      constraints: src.constraints,
      starterCode: src.starterCode,
      defaultInput: src.defaultInput,
      testCases: src.testCases,
      hints: src.hints,
      sampleSolution: src.sampleSolution,
      solutionExplanation: src.solutionExplanation
    };
  }, [workspaceMode, activeUni, activeSkill, activeDemo]);

  const activeList =
    workspaceMode === "university" ? pythonUniversitySyllabusExercises : pythonExercises;
  const currentIdx = activeList.findIndex((e) => e.id === activeQuestion.id);

  const uniCompleted = pythonUniversitySyllabusExercises.filter((e) =>
    Boolean(completedMap[e.id])
  ).length;
  const skillCompleted = pythonExercises.filter((e) => Boolean(completedMap[e.id])).length;

  return (
    <div className="pb-20">
      <CodeLabSubnav />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 space-y-5">
        {/* Track Header & Mode Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 border border-amber-200/70 text-[11px] font-bold text-[#202124]">
              <Terminal className="w-3.5 h-3.5 text-amber-600" />
              <span>Python 3.12 Practice Lab</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-[#202124] tracking-tight">
              Python Programming
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setWorkspaceMode("university")}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-extrabold transition-all ${
                workspaceMode === "university"
                  ? "bg-[#202124] text-[#F6C900] shadow-xs"
                  : "bg-white text-gray-700 border border-gray-200 hover:bg-gray-50"
              }`}
            >
              <GraduationCap className="w-3.5 h-3.5" />
              <span>
                University Syllabus ({uniCompleted}/{pythonUniversitySyllabusExercises.length})
              </span>
            </button>
            <button
              type="button"
              onClick={() => setWorkspaceMode("challenges")}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-extrabold transition-all ${
                workspaceMode === "challenges"
                  ? "bg-[#202124] text-[#F6C900] shadow-xs"
                  : "bg-white text-gray-700 border border-gray-200 hover:bg-gray-50"
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>
                Skill Builder ({skillCompleted}/{pythonExercises.length})
              </span>
            </button>
            <button
              type="button"
              onClick={() => setWorkspaceMode("demos")}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-extrabold transition-all ${
                workspaceMode === "demos"
                  ? "bg-[#202124] text-[#F6C900] shadow-xs"
                  : "bg-white text-gray-700 border border-gray-200 hover:bg-gray-50"
              }`}
            >
              <Play className="w-3.5 h-3.5" />
              <span>Beginner Demos ({pythonBeginnerDemos.length})</span>
            </button>
          </div>
        </div>

        {/* Question Browser Drawer (collapsible so IDE gets full 12 columns!) */}
        {showListMobile && (
          <aside className="ios-drawer-in bg-white rounded-3xl border border-gray-200 p-4 sm:p-5 shadow-xs space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-sm font-black text-[#202124]">
                  {workspaceMode === "university"
                    ? "University Syllabus Questions"
                    : workspaceMode === "challenges"
                    ? "Skill Builder Exercises"
                    : "Beginner Demos"}
                </h2>
                {workspaceMode === "university" && (
                  <div className="flex flex-wrap gap-1">
                    <button
                      type="button"
                      onClick={() => setUnitFilter("All")}
                      className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                        unitFilter === "All"
                          ? "bg-[#202124] text-[#F6C900]"
                          : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      All Units
                    </button>
                    {PYTHON_UNIVERSITY_UNITS.map((u) => (
                      <button
                        key={u.unitNumber}
                        type="button"
                        onClick={() => setUnitFilter(u.unitNumber)}
                        className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                          unitFilter === u.unitNumber
                            ? "bg-[#202124] text-[#F6C900]"
                            : "bg-gray-100 text-gray-600"
                        }`}
                      >
                        U{u.unitNumber}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {workspaceMode !== "demos" && (
                <div className="flex flex-wrap items-center gap-2">
                  <div className="relative">
                    <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search topic or question..."
                      className="pl-8 pr-3 py-1.5 rounded-full bg-gray-50 border border-gray-200 text-xs focus:outline-none focus:border-[#F6C900] w-52"
                    />
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {(["All", "Easy", "Medium", "Hard"] as const).map((diff) => (
                      <button
                        key={diff}
                        type="button"
                        onClick={() => setDifficultyFilter(diff)}
                        className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                          difficultyFilter === diff
                            ? "bg-[#F6C900] text-[#202124]"
                            : "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {diff}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 max-h-[340px] overflow-y-auto pr-1">
              {workspaceMode === "university" &&
                filteredUni.map((ex) => {
                  const active = ex.id === selectedUniId;
                  const done = Boolean(completedMap[ex.id]);
                  return (
                    <button
                      key={ex.id}
                      type="button"
                      onClick={() => {
                        setSelectedUniId(ex.id);
                        setShowListMobile(false);
                      }}
                      className={`w-full text-left p-2.5 rounded-2xl border transition-all flex items-start justify-between gap-2 ${
                        active
                          ? "bg-[#FFF9E8] border-[#F6C900] text-[#202124]"
                          : "bg-gray-50/70 border-gray-100 hover:bg-gray-100/70 text-gray-800"
                      }`}
                    >
                      <div className="min-w-0">
                        <p className="text-xs font-bold leading-snug">
                          #{ex.serialNumber} {ex.title}
                        </p>
                        <p className="text-[10px] text-gray-500 mt-0.5">
                          Unit {ex.unitNumber} • {ex.difficulty}
                        </p>
                      </div>
                      {done && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />}
                    </button>
                  );
                })}

              {workspaceMode === "challenges" &&
                filteredSkill.map((ex) => {
                  const active = ex.id === selectedSkillId;
                  const done = Boolean(completedMap[ex.id]);
                  return (
                    <button
                      key={ex.id}
                      type="button"
                      onClick={() => {
                        setSelectedSkillId(ex.id);
                        setShowListMobile(false);
                      }}
                      className={`w-full text-left p-2.5 rounded-2xl border transition-all flex items-start justify-between gap-2 ${
                        active
                          ? "bg-[#FFF9E8] border-[#F6C900] text-[#202124]"
                          : "bg-gray-50/70 border-gray-100 hover:bg-gray-100/70 text-gray-800"
                      }`}
                    >
                      <div className="min-w-0">
                        <p className="text-xs font-bold leading-snug">
                          #{ex.serialNumber} {ex.title}
                        </p>
                        <p className="text-[10px] text-gray-500 mt-0.5">
                          {ex.topic} • {ex.difficulty}
                        </p>
                      </div>
                      {done && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />}
                    </button>
                  );
                })}

              {workspaceMode === "demos" &&
                pythonBeginnerDemos.map((demo) => {
                  const active = demo.id === selectedDemoId;
                  return (
                    <button
                      key={demo.id}
                      type="button"
                      onClick={() => {
                        setSelectedDemoId(demo.id);
                        setShowListMobile(false);
                      }}
                      className={`w-full text-left p-2.5 rounded-2xl border transition-all flex items-start gap-2 ${
                        active
                          ? "bg-[#FFF9E8] border-[#F6C900] text-[#202124]"
                          : "bg-gray-50/70 border-gray-100 hover:bg-gray-100/70 text-gray-800"
                      }`}
                    >
                      <BookOpen className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                      <div>
                        <p className="text-xs font-bold leading-snug">{demo.title}</p>
                        <p className="text-[10px] text-gray-500">{demo.topic}</p>
                      </div>
                    </button>
                  );
                })}
            </div>
          </aside>
        )}

        {/* Full-Width 12-Column Workspace */}
        <IntegratedMultiLangWorkspace
          language="python"
          question={activeQuestion}
          initialSavedCode={savedCodeMap[activeQuestion.id]?.code}
          isCompleted={Boolean(completedMap[activeQuestion.id])}
          onProgressUpdated={() => setProgress(getCodeLabProgress())}
          onOpenExerciseList={() => setShowListMobile((s) => !s)}
          isExerciseListOpen={showListMobile}
          hasPrev={workspaceMode !== "demos" && currentIdx > 0}
          hasNext={workspaceMode !== "demos" && currentIdx >= 0 && currentIdx < activeList.length - 1}
          questionIndexLabel={
            workspaceMode !== "demos" && currentIdx >= 0
              ? `Question ${currentIdx + 1} of ${activeList.length}`
              : undefined
          }
          onPrevQuestion={() => {
            if (currentIdx > 0) {
              const prev = activeList[currentIdx - 1];
              if (workspaceMode === "university") setSelectedUniId(prev.id);
              else setSelectedSkillId(prev.id);
            }
          }}
          onNextQuestion={() => {
            if (currentIdx >= 0 && currentIdx < activeList.length - 1) {
              const next = activeList[currentIdx + 1];
              if (workspaceMode === "university") setSelectedUniId(next.id);
              else setSelectedSkillId(next.id);
            }
          }}
        />
      </div>
    </div>
  );
}

export default function PythonPracticePage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-7xl mx-auto px-4 py-16 text-center text-sm text-gray-500">
          Loading Python Practice Lab...
        </div>
      }
    >
      <PythonPracticeContent />
    </Suspense>
  );
}
