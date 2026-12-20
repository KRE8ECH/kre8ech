"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  BarChart3,
  CheckCircle2,
  Flame,
  Target,
  Activity,
  Terminal,
  FileCode2,
  Palette,
  BookOpen,
  ArrowRight,
  UserCheck,
  LogIn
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
  getCodeLabProgress
} from "@/lib/codelab/storage";
import {
  collegeCourseInfo,
  getTotalCollegeQuestions
} from "@/data/codelab/collegeSyllabus";
import { CodeLabProgress } from "@/types/codelab";

export default function CodeLabProgressPage() {
  const [progress, setProgress] = useState<CodeLabProgress | null>(null);
  const [profile, setProfile] = useState<{
    isAuthenticated: boolean;
    displayName: string;
    subtitle: string;
  }>({
    isAuthenticated: false,
    displayName: "Guest Builder",
    subtitle: "Progress stored cleanly on this browser session"
  });

  useEffect(() => {
    const sync = () => {
      const info = getActiveStudentProfile();
      if (info.isAuthenticated && info.student) {
        setProfile({
          isAuthenticated: true,
          displayName: info.student.fullName,
          subtitle: `${info.student.email} • ${info.student.schoolCollege}`
        });
        setProgress(getCodeLabProgress());
      } else {
        setProfile({
          isAuthenticated: false,
          displayName: "Guest Builder",
          subtitle: "Sign in or register to save your CodeLab progress and Solved count"
        });
        setProgress(null);
      }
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

  const completedMap = progress?.completedExercises || {};
  const collegeCompletedMap = progress?.collegeCompletedQuestions || {};
  const attemptedMap = progress?.attemptedExercises || {};

  const allPythonExercises = [...pythonUniversitySyllabusExercises, ...pythonExercises];
  const allCppExercises = [...cppUniversitySyllabusExercises, ...cppExercises];

  const cDone = cExercises.filter((e) => Boolean(completedMap[e.id])).length;
  const pythonDone = allPythonExercises.filter((e) => Boolean(completedMap[e.id])).length;
  const cppDone = allCppExercises.filter((e) => Boolean(completedMap[e.id])).length;
  const htmlDone = htmlExercises.filter((e) => Boolean(completedMap[e.id])).length;
  const cssDone = cssExercises.filter((e) => Boolean(completedMap[e.id])).length;

  const totalCollegeQuestions = getTotalCollegeQuestions();
  const collegeDone = Object.keys(collegeCompletedMap).length;

  const totalExercisesAvailable =
    cExercises.length +
    allPythonExercises.length +
    allCppExercises.length +
    htmlExercises.length +
    cssExercises.length +
    totalCollegeQuestions;
  const totalAttempted = Object.keys(attemptedMap).length;
  const totalCompleted = cDone + pythonDone + cppDone + htmlDone + cssDone + collegeDone;
  const successRate =
    totalAttempted > 0 ? Math.min(100, Math.round((totalCompleted / totalAttempted) * 100)) : 0;
  const streak = calculateCodingStreak(progress?.activityDates || []);

  const completedList = [
    ...Object.values(completedMap),
    ...Object.values(collegeCompletedMap)
  ].sort((a, b) => b.completedAt.localeCompare(a.completedAt));

  const trackBars = [
    {
      name: "C Programming",
      done: cDone,
      total: cExercises.length,
      icon: Terminal,
      href: "/codelab/c"
    },
    {
      name: "Python Programming",
      done: pythonDone,
      total: allPythonExercises.length,
      icon: Terminal,
      href: "/codelab/python"
    },
    {
      name: "C++ Programming",
      done: cppDone,
      total: allCppExercises.length,
      icon: Terminal,
      href: "/codelab/cpp"
    },
    {
      name: "HTML Practice",
      done: htmlDone,
      total: htmlExercises.length,
      icon: FileCode2,
      href: "/codelab/html"
    },
    {
      name: "CSS Practice",
      done: cssDone,
      total: cssExercises.length,
      icon: Palette,
      href: "/codelab/css"
    },
    {
      name: `College Practice (${collegeCourseInfo.subjectCode})`,
      done: collegeDone,
      total: totalCollegeQuestions,
      icon: BookOpen,
      href: "/codelab/college"
    }
  ];

  return (
    <div className="pb-24 space-y-10">
      <CodeLabSubnav />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 space-y-8">
        {!profile.isAuthenticated ? (
          <div className="bg-[#FAF9F5] rounded-3xl p-8 sm:p-12 border border-gray-200/80 shadow-xs text-center max-w-2xl mx-auto space-y-5">
            <div className="w-12 h-12 rounded-2xl bg-[#FFF9E8] border border-[#F6C900]/70 flex items-center justify-center mx-auto">
              <BarChart3 className="w-6 h-6 text-amber-700" />
            </div>
            <div className="space-y-2">
              <h1 className="text-2xl sm:text-4xl font-black text-[#202124]">
                Sign In to Track Your Progress
              </h1>
              <p className="text-sm text-gray-600 leading-relaxed max-w-lg mx-auto">
                Guest practice runs are not saved to My Progress. Register or sign in with your student account so every exercise you run and solve is recorded under your profile.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <Link
                href="/register"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#F6C900] hover:bg-[#E5BA00] text-[#202124] font-extrabold text-xs sm:text-sm shadow-xs"
              >
                <span>Register New Account</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/login"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white hover:bg-gray-50 border border-gray-200 text-[#202124] font-bold text-xs sm:text-sm"
              >
                <LogIn className="w-4 h-4" />
                <span>Student Login</span>
              </Link>
            </div>
          </div>
        ) : (
        <>
        {/* Account & Overview Banner */}
        <div className="bg-[#FAF9F5] rounded-3xl p-6 sm:p-8 border border-gray-200/70 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-gray-200 text-xs font-bold text-[#202124]">
              <BarChart3 className="w-3.5 h-3.5 text-amber-600" />
              <span>CodeLab Analytics</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-black text-[#202124]">
              {profile.displayName}&apos;s Coding Progress
            </h1>
            <p className="text-xs sm:text-sm text-gray-600 flex items-center gap-1.5">
              <UserCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>{profile.subtitle}</span>
            </p>
          </div>
        </div>

        {/* 4 Key Metrics Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.04)] space-y-1">
            <div className="flex items-center justify-between text-xs text-gray-500 font-semibold">
              <span>Exercises Attempted</span>
              <Activity className="w-4 h-4 text-gray-400" />
            </div>
            <p className="text-3xl font-black text-[#202124]">{totalAttempted}</p>
            <p className="text-[11px] text-gray-400">Across C, Python, C++, HTML &amp; CSS</p>
          </div>

          <div className="bg-[#FFF9E8] rounded-3xl p-6 border border-[#F6C900]/60 shadow-[0_4px_20px_rgba(246,201,0,0.08)] space-y-1">
            <div className="flex items-center justify-between text-xs text-amber-900 font-semibold">
              <span>Exercises Solved</span>
              <CheckCircle2 className="w-4 h-4 text-amber-700" />
            </div>
              <p className="text-3xl font-black text-[#202124]">
                {totalCompleted}
                <span className="text-sm font-semibold text-gray-500 ml-1">
                  / {totalExercisesAvailable}
                </span>
              </p>
            <p className="text-[11px] text-amber-800">Saved to your student account</p>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.04)] space-y-1">
            <div className="flex items-center justify-between text-xs text-gray-500 font-semibold">
              <span>Success Rate</span>
              <Target className="w-4 h-4 text-emerald-600" />
            </div>
            <p className="text-3xl font-black text-[#202124]">{successRate}%</p>
            <p className="text-[11px] text-gray-400">Completed per attempted task</p>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.04)] space-y-1">
            <div className="flex items-center justify-between text-xs text-gray-500 font-semibold">
              <span>Current Streak</span>
              <Flame className="w-4 h-4 text-amber-500" />
            </div>
            <p className="text-3xl font-black text-[#202124]">
              {streak} <span className="text-base font-bold text-gray-500">days</span>
            </p>
            <p className="text-[11px] text-gray-400">Keep coding daily to grow streak</p>
          </div>
        </div>

        {/* Language-Wise Progress + Recently Completed */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Language-Wise Progress */}
          <div className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-7 border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.04)] space-y-5">
            <h2 className="text-lg font-black text-[#202124]">
              Language-Wise Progress
            </h2>

            <div className="space-y-4">
              {trackBars.map((bar) => {
                const Icon = bar.icon;
                const pct =
                  bar.total > 0 ? Math.round((bar.done / bar.total) * 100) : 0;
                return (
                  <div
                    key={bar.name}
                    className="p-4 rounded-2xl bg-gray-50/70 border border-gray-100 space-y-2.5"
                  >
                    <div className="flex items-center justify-between">
                      <Link
                        href={bar.href}
                        className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#202124] hover:underline"
                      >
                        <Icon className="w-4 h-4 text-amber-600" />
                        <span>{bar.name}</span>
                      </Link>
                      <span className="text-xs font-black text-[#202124]">
                        {bar.done} / {bar.total} ({pct}%)
                      </span>
                    </div>
                    <div className="w-full h-2.5 rounded-full bg-gray-200/70 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#F6C900] transition-all duration-300"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Recently Completed Exercises */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-7 border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.04)] space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-black text-[#202124]">
                Solved Exercises ({completedList.length})
              </h2>
              <Link
                href="/codelab"
                className="text-xs font-bold text-[#202124] hover:underline flex items-center gap-1"
              >
                <span>Practice More</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {completedList.length > 0 ? (
              <div className="space-y-2.5">
                {completedList.map((rec) => (
                  <div
                    key={rec.id}
                    className="p-4 rounded-2xl bg-gray-50/70 border border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="space-y-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded bg-[#202124] text-[#F6C900]">
                          {rec.track.toUpperCase()}
                        </span>
                        <DifficultyBadge difficulty={rec.difficulty} />
                        <span className="text-xs sm:text-sm font-bold text-[#202124] truncate">
                          {rec.title}
                        </span>
                      </div>
                      <p className="text-[11px] text-gray-500">
                        Completed {new Date(rec.completedAt).toLocaleDateString()} •{" "}
                        {rec.attempts} {rec.attempts === 1 ? "run" : "runs"}
                      </p>
                    </div>

                    <Link
                      href={rec.href || `/codelab/${rec.track}?ex=${encodeURIComponent(rec.id)}`}
                      className="inline-flex items-center gap-1 px-4 py-1.5 rounded-full bg-white border border-gray-200 hover:bg-gray-100 text-xs font-bold text-[#202124] shrink-0 self-start sm:self-auto"
                    >
                      <span>Review</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-10 text-center rounded-2xl bg-gray-50/70 border border-dashed border-gray-200 space-y-3">
                <CheckCircle2 className="w-9 h-9 text-gray-300 mx-auto" />
                <p className="text-sm font-bold text-[#202124]">
                  No completed exercises recorded yet
                </p>
                <p className="text-xs text-gray-500 max-w-sm mx-auto">
                  Pass test cases in C Programming or verify all checkpoints in HTML / CSS Practice to unlock your first completion badge.
                </p>
                <div className="pt-1">
                  <Link
                    href="/codelab/c"
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#F6C900] hover:bg-[#E5BA00] text-[#202124] text-xs font-extrabold"
                  >
                    <span>Start First Exercise</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
        </>
        )}
      </section>
    </div>
  );
}
