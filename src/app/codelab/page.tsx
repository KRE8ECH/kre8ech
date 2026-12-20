"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Terminal,
  FileCode2,
  Palette,
  BookOpen,
  ArrowRight,
  Flame,
  CheckCircle2,
  Clock,
  Sparkles,
  Play,
  BarChart3,
  Calendar,
  Compass
} from "lucide-react";
import { CodeLabSubnav } from "@/components/codelab/CodeLabSubnav";
import { DifficultyBadge } from "@/components/codelab/DifficultyBadge";
import { cExercises } from "@/data/codelab/cExercises";
import { pythonExercises } from "@/data/codelab/pythonExercises";
import { pythonUniversitySyllabusExercises } from "@/data/codelab/pythonUniversitySyllabus";
import { cppExercises } from "@/data/codelab/cppExercises";
import { cppUniversitySyllabusExercises } from "@/data/codelab/cppUniversitySyllabus";
import { htmlExercises } from "@/data/codelab/htmlExercises";
import { cssExercises } from "@/data/codelab/cssExercises";
import {
  calculateCodingStreak,
  getActiveStudentProfile,
  getCodeLabProgress,
  getDailyChallengeExercise
} from "@/lib/codelab/storage";
import {
  collegeCourseInfo,
  collegeSyllabusUnits,
  getTotalCollegeQuestions,
  getTotalCollegeTopics
} from "@/data/codelab/collegeSyllabus";
import { CodeLabProgress } from "@/types/codelab";

export default function CodeLabLandingPage() {
  const [progress, setProgress] = useState<CodeLabProgress | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const daily = getDailyChallengeExercise();

  useEffect(() => {
    const sync = () => {
      setIsAuthenticated(getActiveStudentProfile().isAuthenticated);
      setProgress(getCodeLabProgress());
    };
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

  const collegeCompletedMap = progress?.collegeCompletedQuestions || {};
  const collegeCompleted = Object.keys(collegeCompletedMap).length;
  const totalCollegeTopics = getTotalCollegeTopics();
  const totalCollegeQuestions = getTotalCollegeQuestions();

  const allPythonExercises = [...pythonUniversitySyllabusExercises, ...pythonExercises];
  const allCppExercises = [...cppUniversitySyllabusExercises, ...cppExercises];

  const totalCodingExercises =
    cExercises.length +
    allPythonExercises.length +
    allCppExercises.length +
    htmlExercises.length +
    cssExercises.length +
    totalCollegeQuestions;

  const completedMap = progress?.completedExercises || {};
  const attemptedMap = progress?.attemptedExercises || {};

  const cCompleted = cExercises.filter((e) => Boolean(completedMap[e.id])).length;
  const pythonCompleted = allPythonExercises.filter((e) => Boolean(completedMap[e.id])).length;
  const cppCompleted = allCppExercises.filter((e) => Boolean(completedMap[e.id])).length;
  const htmlCompleted = htmlExercises.filter((e) => Boolean(completedMap[e.id])).length;
  const cssCompleted = cssExercises.filter((e) => Boolean(completedMap[e.id])).length;
  const totalCompleted =
    cCompleted + pythonCompleted + cppCompleted + htmlCompleted + cssCompleted + collegeCompleted;

  const attemptedCount = Object.keys(attemptedMap).length;
  const successRate =
    attemptedCount > 0 ? Math.round((totalCompleted / attemptedCount) * 100) : 0;
  const streak = calculateCodingStreak(progress?.activityDates || []);

  const isDailySolved = Boolean(completedMap[daily.exercise.id]);
  const lastActive = progress?.lastActiveExercise || null;
  const recentQuestions = progress?.recentlyPracticed || [];

  const trackCards = [
    {
      title: "C Programming",
      description:
        "Master core logic, pointers, arrays, recursion, and data structures inside a secure server-side GCC sandbox with test cases.",
      difficulty: "Beginner Friendly",
      exerciseCount: `${cExercises.length} Exercises`,
      completedCount: cCompleted,
      totalCount: cExercises.length,
      href: "/codelab/c",
      icon: Terminal,
      accentBg: "bg-amber-50 border-amber-200/70 text-amber-900"
    },
    {
      title: "Python Programming",
      description:
        "Practice Python 3.12 fundamentals, loops, lists, dictionaries, functions, file handling, and OOP with live test-case validation.",
      difficulty: "Beginner Friendly",
      exerciseCount: `${allPythonExercises.length} Exercises`,
      completedCount: pythonCompleted,
      totalCount: allPythonExercises.length,
      href: "/codelab/python",
      icon: Terminal,
      accentBg: "bg-amber-50 border-amber-200/70 text-amber-900"
    },
    {
      title: "C++ Programming",
      description:
        "Build strong C++17 skills across cin/cout, arrays, STL, pointers, recursion, classes, inheritance, and polymorphism.",
      difficulty: "Beginner Friendly",
      exerciseCount: `${allCppExercises.length} Exercises`,
      completedCount: cppCompleted,
      totalCount: allCppExercises.length,
      href: "/codelab/cpp",
      icon: Terminal,
      accentBg: "bg-amber-50 border-amber-200/70 text-amber-900"
    },
    {
      title: "HTML Practice",
      description:
        "Learn document structure, headings, links, tables, semantic tags, and accessible forms with an instant sandboxed browser preview.",
      difficulty: "Beginner Friendly",
      exerciseCount: `${htmlExercises.length} Exercises`,
      completedCount: htmlCompleted,
      totalCount: htmlExercises.length,
      href: "/codelab/html",
      icon: FileCode2,
      accentBg: "bg-amber-50 border-amber-200/70 text-amber-900"
    },
    {
      title: "CSS Practice",
      description:
        "Experiment directly with Box Model, Flexbox, CSS Grid, Positioning, transitions, and responsive breakpoints on real UI layouts.",
      difficulty: "Beginner Friendly",
      exerciseCount: `${cssExercises.length} Exercises`,
      completedCount: cssCompleted,
      totalCount: cssExercises.length,
      href: "/codelab/css",
      icon: Palette,
      accentBg: "bg-amber-50 border-amber-200/70 text-amber-900"
    }
  ];

  const totalCollegeUnits = collegeSyllabusUnits.length;

  return (
    <div className="pb-24 space-y-12">
      <CodeLabSubnav />

      {/* =========================================================
          HERO SECTION
          ========================================================= */}
      <section className="relative pt-10 pb-12 bg-gradient-to-b from-[#FFFDF9] via-white to-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-50 border border-amber-200/70 text-[#202124] text-xs font-bold tracking-wide shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              <span>KRE8ECH CODELAB • INTERACTIVE PRACTICE</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-[#202124] tracking-tight leading-[1.08]">
              Your Coding Journey{" "}
              <span className="relative inline-block">
                <span className="relative z-10">Starts Here.</span>
                <span className="absolute left-0 bottom-1.5 sm:bottom-2 w-full h-3 sm:h-4 bg-[#F6C900]/80 -z-0 rounded-full" />
              </span>
            </h1>

            <p className="text-base sm:text-lg text-gray-600 leading-relaxed max-w-2xl">
              Learn programming, practice real problems and build your skills through hands-on coding.
            </p>
          </div>
        </div>
      </section>

      {/* =========================================================
          THREE CORE LEARNING CARDS
          ========================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-gray-500">
              Interactive Practice Tracks
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-[#202124] mt-0.5">
              Choose What to Build Next
            </h2>
          </div>
          <Link
            href="/codelab/progress"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#202124] hover:text-amber-700 transition-colors"
          >
            <BarChart3 className="w-4 h-4 text-amber-600" />
            <span>View Full Progress Report</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {trackCards.map((card) => {
            const Icon = card.icon;
            const pct = Math.round((card.completedCount / card.totalCount) * 100);
            return (
              <div
                key={card.title}
                className="bg-white rounded-3xl border border-gray-100 p-6 sm:p-7 shadow-[0_4px_20px_rgba(0,0,0,0.04)] hover:shadow-xl hover:-translate-y-1 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <div
                      className={`w-12 h-12 rounded-2xl border flex items-center justify-center ${card.accentBg}`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                      {card.difficulty}
                    </span>
                  </div>

                  <h3 className="text-xl font-black text-[#202124] mb-2">
                    {card.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-5">
                    {card.description}
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs font-bold">
                      <span className="text-gray-500">{card.exerciseCount}</span>
                      <span className="text-[#202124]">
                        {card.completedCount} / {card.totalCount} Completed
                      </span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-gray-100 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#F6C900] transition-all duration-300"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>

                  <Link
                    href={card.href}
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#F6C900] hover:bg-[#E5BA00] text-[#202124] font-extrabold text-xs sm:text-sm shadow-xs transition-all"
                  >
                    <span>Start Practicing</span>
                    <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* =========================================================
          CONTINUE LEARNING + DAILY CODING CHALLENGE
          ========================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Continue Learning */}
          <div className="lg:col-span-6 bg-[#FAF9F5] rounded-3xl p-6 sm:p-8 border border-gray-200/70 shadow-xs flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-gray-200 text-xs font-bold text-[#202124]">
                <Play className="w-3.5 h-3.5 text-[#F6C900] fill-[#F6C900]" />
                <span>Continue Learning</span>
              </div>

              {lastActive ? (
                <>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-[11px] font-bold uppercase px-2.5 py-0.5 rounded-full bg-[#202124] text-[#F6C900]">
                      {lastActive.track.toUpperCase()}
                    </span>
                    <span className="text-xs font-semibold text-gray-500">
                      {lastActive.topic}
                    </span>
                    {lastActive.status === "Completed" ? (
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                        <CheckCircle2 className="w-3 h-3" />
                        Completed
                      </span>
                    ) : (
                      <span className="text-[11px] font-bold text-amber-800 bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-200">
                        In Progress
                      </span>
                    )}
                  </div>
                  <h3 className="text-2xl font-black text-[#202124]">
                    {lastActive.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600">
                    Your latest editor changes and custom inputs are preserved automatically so you can pick up right where you stopped.
                  </p>
                </>
              ) : (
                <>
                  <h3 className="text-2xl font-black text-[#202124]">
                    Ready to Write Your First Program?
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                    Start with <strong>Introduction to C</strong> to compile your first program, or jump into <strong>Basic HTML Document</strong> to see instant visual output.
                  </p>
                </>
              )}
            </div>

            {lastActive ? (
              <div className="flex flex-wrap gap-3">
                <Link
                  href={lastActive.href}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#202124] hover:bg-black text-white text-xs sm:text-sm font-bold shadow-xs transition-all"
                >
                  <span>Resume Exercise</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ) : (
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/codelab/c?ex=c-intro"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#202124] hover:bg-black text-white text-xs font-bold shadow-xs transition-all"
                >
                  <span>Start C Basics</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="/codelab/html?ex=html-basic-doc"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white hover:bg-gray-50 text-[#202124] text-xs font-bold border border-gray-200 transition-all"
                >
                  <span>Start HTML Basics</span>
                </Link>
              </div>
            )}
          </div>

          {/* Daily Coding Challenge */}
          <div className="lg:col-span-6 bg-[#121316] text-white rounded-3xl p-6 sm:p-8 border border-gray-800 shadow-lg flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F6C900] text-[#202124] text-xs font-black">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Daily Coding Challenge • {daily.dateKey}</span>
                </div>
                <div className="flex items-center gap-2">
                  <DifficultyBadge difficulty={daily.exercise.difficulty} />
                  {isDailySolved && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-300 bg-emerald-950/80 border border-emerald-700 px-2.5 py-0.5 rounded-full">
                      <CheckCircle2 className="w-3 h-3" />
                      Solved Today
                    </span>
                  )}
                </div>
              </div>

              <h3 className="text-2xl font-black text-white">
                {daily.exercise.title}
              </h3>

              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed line-clamp-3">
                {daily.exercise.problemDescription}
              </p>
            </div>

            <div className="flex items-center justify-between flex-wrap gap-3 pt-2 border-t border-gray-800">
              <span className="text-xs text-gray-400 font-semibold">
                Topic: {daily.exercise.topic} • {daily.exercise.testCases.length} Test Cases
              </span>
              <Link
                href={`/codelab/c?ex=${encodeURIComponent(daily.exercise.id)}`}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#F6C900] hover:bg-[#E5BA00] text-[#202124] font-extrabold text-xs sm:text-sm transition-all"
              >
                <span>{isDailySolved ? "Review Solution" : "Solve Today's Challenge"}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          YOUR LEARNING PROGRESS & RECENTLY PRACTICED QUESTIONS
          ========================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Your Learning Progress */}
          <div className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-7 border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.04)] space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-gray-400">
                  Progress Overview
                </span>
                <h2 className="text-xl font-black text-[#202124]">
                  Your Learning Progress
                </h2>
              </div>
              <Link
                href="/codelab/progress"
                className="text-xs font-bold text-[#202124] hover:underline flex items-center gap-1"
              >
                <span>Details</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="p-4 rounded-2xl bg-gray-50/80 border border-gray-100">
                <p className="text-xs text-gray-500 font-medium">Attempted</p>
                <p className="text-2xl font-black text-[#202124] mt-0.5">
                  {attemptedCount}
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200/60">
                <p className="text-xs text-amber-900 font-medium">Solved</p>
                <p className="text-2xl font-black text-[#202124] mt-0.5">
                  {totalCompleted}{" "}
                  <span className="text-xs font-semibold text-gray-500">
                    / {totalCodingExercises}
                  </span>
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-gray-50/80 border border-gray-100">
                <p className="text-xs text-gray-500 font-medium">Success Rate</p>
                <p className="text-2xl font-black text-[#202124] mt-0.5">
                  {successRate}%
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-gray-50/80 border border-gray-100">
                <p className="text-xs text-gray-500 font-medium flex items-center gap-1">
                  <Flame className="w-3.5 h-3.5 text-amber-600" />
                  Coding Streak
                </p>
                <p className="text-2xl font-black text-[#202124] mt-0.5">
                  {streak} {streak === 1 ? "day" : "days"}
                </p>
              </div>
            </div>

            {!isAuthenticated && (
              <div className="p-3.5 rounded-2xl bg-[#FFFDF2] border border-amber-200/80 flex items-center justify-between gap-3 flex-wrap">
                <p className="text-xs font-semibold text-amber-900">
                  Register or sign in to save your solved count and progress.
                </p>
                <Link
                  href="/register"
                  className="text-xs font-black text-[#202124] underline decoration-[#F6C900] decoration-2 underline-offset-2"
                >
                  Register Free →
                </Link>
              </div>
            )}
          </div>

          {/* Recently Practiced Questions */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-7 border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.04)] space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-gray-400">
                  Activity Log
                </span>
                <h2 className="text-xl font-black text-[#202124]">
                  Recently Practiced Questions
                </h2>
              </div>
              <Clock className="w-4 h-4 text-gray-400" />
            </div>

            {recentQuestions.length > 0 ? (
              <div className="space-y-2.5">
                {recentQuestions.slice(0, 5).map((item) => (
                  <div
                    key={item.id}
                    className="p-3.5 rounded-2xl bg-gray-50/70 border border-gray-100 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 mb-0.5 flex-wrap">
                        <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded bg-[#202124] text-[#F6C900]">
                          {item.track.toUpperCase()}
                        </span>
                        <span className="text-xs sm:text-sm font-bold text-[#202124] truncate">
                          {item.title}
                        </span>
                      </div>
                      <p className="text-[11px] text-gray-500">
                        {item.topic} • {new Date(item.practicedAt).toLocaleDateString()}
                      </p>
                    </div>

                    <div className="flex items-center gap-2.5 shrink-0">
                      <span
                        className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${
                          item.status === "Completed"
                            ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                            : "bg-amber-50 text-amber-800 border-amber-200"
                        }`}
                      >
                        {item.status}
                      </span>
                      <Link
                        href={item.href}
                        className="px-3.5 py-1.5 rounded-full bg-white border border-gray-200 hover:bg-gray-100 text-xs font-bold text-[#202124] transition-colors"
                      >
                        Open
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-8 text-center rounded-2xl bg-gray-50/70 border border-dashed border-gray-200 space-y-2">
                <Compass className="w-8 h-8 text-gray-400 mx-auto" />
                <p className="text-sm font-bold text-[#202124]">
                  No recently practiced questions yet
                </p>
                <p className="text-xs text-gray-500 max-w-sm mx-auto">
                  Open any C, HTML, or CSS exercise and run your code to start building your practice history.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* =========================================================
          COLLEGE PRACTICE SYLLABUS SPOTLIGHT
          ========================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#FAF9F5] rounded-3xl p-6 sm:p-10 border border-gray-200/70 shadow-xs grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 text-amber-900 border border-amber-200/60 text-xs font-bold uppercase tracking-wider">
              <BookOpen className="w-3.5 h-3.5 text-amber-600" />
              <span>University Syllabus • {collegeCourseInfo.subjectCode}</span>
            </div>

            <h2 className="text-2xl sm:text-4xl font-black text-[#202124] tracking-tight">
              College Practice
            </h2>

            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
              <strong>{collegeCourseInfo.subject}</strong> ({collegeCourseInfo.subjectCode}, {collegeCourseInfo.credits} Credits, {collegeCourseInfo.ltp}) — organized across {totalCollegeUnits} syllabus units, {totalCollegeTopics} topics, and {totalCollegeQuestions} real C coding problems inside the integrated C IDE.
            </p>

            <div className="flex flex-wrap gap-2 pt-1">
              {collegeSyllabusUnits.map((unit) => (
                <span
                  key={unit.id}
                  className="px-3 py-1.5 rounded-full bg-white border border-gray-200 text-xs font-bold text-[#202124]"
                >
                  {unit.unitCode}: {unit.title}
                </span>
              ))}
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <Link
                href="/codelab/college"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#202124] hover:bg-black text-white font-extrabold text-xs sm:text-sm shadow-xs transition-all"
              >
                <span>Open College Practice ({totalCollegeQuestions} Questions)</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <span className="text-xs font-bold text-gray-500">
                {collegeCompleted} / {totalCollegeQuestions} solved
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-3 text-xs">
            <div className="p-4 rounded-2xl bg-white border border-gray-100 shadow-xs space-y-1">
              <p className="font-black text-[#202124] text-sm">{totalCollegeUnits} Exact Units</p>
              <p className="text-gray-500">Strict university unit &amp; topic hierarchy</p>
            </div>
            <div className="p-4 rounded-2xl bg-white border border-gray-100 shadow-xs space-y-1">
              <p className="font-black text-[#202124] text-sm">5 Questions / Topic</p>
              <p className="text-gray-500">{totalCollegeQuestions} curated C problems from Beginner to Application</p>
            </div>
            <div className="p-4 rounded-2xl bg-white border border-gray-100 shadow-xs space-y-1">
              <p className="font-black text-[#202124] text-sm">Integrated C IDE</p>
              <p className="text-gray-500">Custom stdin, Judge0 test cases &amp; compiler tabs</p>
            </div>
            <div className="p-4 rounded-2xl bg-white border border-gray-100 shadow-xs space-y-1">
              <p className="font-black text-[#202124] text-sm">Progress Tracking</p>
              <p className="text-gray-500">Unit, topic, and per-question completion bars</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
