"use client";

import React from "react";
import { AnyDifficultyLevel } from "@/types/codelab";

export function DifficultyBadge({
  difficulty,
  className = ""
}: {
  difficulty: AnyDifficultyLevel;
  className?: string;
}) {
  let styles = "bg-amber-50 text-amber-800 border-amber-200";

  if (difficulty === "Easy" || difficulty === "Beginner") {
    styles = "bg-emerald-50 text-emerald-700 border-emerald-200";
  } else if (
    difficulty === "Medium" ||
    difficulty === "Easy/Intermediate" ||
    difficulty === "Intermediate"
  ) {
    styles = "bg-amber-50 text-amber-800 border-amber-200";
  } else if (difficulty === "Hard" || difficulty === "Application-based") {
    styles = "bg-rose-50 text-rose-700 border-rose-200";
  }

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full border text-[11px] font-bold ${styles} ${className}`}
    >
      {difficulty}
    </span>
  );
}
