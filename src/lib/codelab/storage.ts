"use client";

import {
  AnyDifficultyLevel,
  CodeLabLanguage,
  CodeLabProgress,
  RecentPracticeItem,
  SavedWorkspaceCode
} from "@/types/codelab";
import { getStudentSession, StudentSession } from "@/lib/storage";
import { cExercises } from "@/data/codelab/cExercises";

const BASE_PROGRESS_KEY = "kre8ech_codelab_progress";

const emptyProgress = (): CodeLabProgress => ({
  completedExercises: {},
  attemptedExercises: {},
  savedCode: {},
  recentlyPracticed: [],
  lastActiveExercise: null,
  activityDates: [],
  collegeCompletedQuestions: {}
});

export const getTodayDateKey = (): string => {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
};

export const getActiveStudentProfile = (): {
  isAuthenticated: boolean;
  student: StudentSession | null;
  storageKey: string;
  displayLabel: string;
} => {
  const student = getStudentSession();
  if (student && student.email) {
    const cleanEmail = student.email.toLowerCase().trim();
    return {
      isAuthenticated: true,
      student,
      storageKey: `${BASE_PROGRESS_KEY}__${cleanEmail}`,
      displayLabel: `${student.fullName} (${student.email})`
    };
  }
  return {
    isAuthenticated: false,
    student: null,
    storageKey: "",
    displayLabel: "Guest Mode (Progress Not Saved)"
  };
};

const emitProgressChange = (): void => {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event("kre8ech-codelab-progress-change"));
  }
};

export const getCodeLabProgress = (): CodeLabProgress => {
  if (typeof window === "undefined") return emptyProgress();
  try {
    // Clean up any legacy guest progress key so unauthenticated runs never leak into My Progress
    const legacyGuestKey = `${BASE_PROGRESS_KEY}__guest`;
    if (localStorage.getItem(legacyGuestKey) !== null) {
      localStorage.removeItem(legacyGuestKey);
    }

    const { isAuthenticated, storageKey } = getActiveStudentProfile();
    if (!isAuthenticated || !storageKey) {
      return emptyProgress();
    }

    const raw = localStorage.getItem(storageKey);
    if (!raw) return emptyProgress();
    const parsed = JSON.parse(raw) as Partial<CodeLabProgress>;
    return {
      ...emptyProgress(),
      ...parsed,
      completedExercises: parsed.completedExercises || {},
      attemptedExercises: parsed.attemptedExercises || {},
      savedCode: parsed.savedCode || {},
      recentlyPracticed: Array.isArray(parsed.recentlyPracticed) ? parsed.recentlyPracticed : [],
      activityDates: Array.isArray(parsed.activityDates) ? parsed.activityDates : [],
      collegeCompletedQuestions: parsed.collegeCompletedQuestions || {}
    };
  } catch (err) {
    console.error("Failed to read CodeLab progress:", err);
    return emptyProgress();
  }
};

export const saveCodeLabProgress = (progress: CodeLabProgress): void => {
  if (typeof window === "undefined") return;
  try {
    const { isAuthenticated, storageKey } = getActiveStudentProfile();
    // Never persist progress for unauthenticated / guest sessions
    if (!isAuthenticated || !storageKey) return;
    localStorage.setItem(storageKey, JSON.stringify(progress));
    emitProgressChange();
  } catch (err) {
    console.error("Failed to save CodeLab progress:", err);
  }
};

const addActivityDate = (dates: string[]): string[] => {
  const today = getTodayDateKey();
  return dates.includes(today) ? dates : [...dates, today].sort();
};

const upsertRecentItem = (
  list: RecentPracticeItem[],
  item: RecentPracticeItem
): RecentPracticeItem[] => {
  const filtered = list.filter((entry) => entry.id !== item.id);
  return [item, ...filtered].slice(0, 12);
};

export const getExerciseHref = (
  track: CodeLabLanguage,
  id: string,
  extra?: { unitId?: string; topicId?: string }
): string => {
  if (track === "college") {
    const params = new URLSearchParams();
    if (extra?.unitId) params.set("unit", extra.unitId);
    if (extra?.topicId) params.set("topic", extra.topicId);
    params.set("q", id);
    return `/codelab/college?${params.toString()}`;
  }
  return `/codelab/${track}?ex=${encodeURIComponent(id)}`;
};

export const saveExerciseWorkspaceCode = (
  exerciseId: string,
  payload: Omit<SavedWorkspaceCode, "updatedAt">
): CodeLabProgress => {
  if (!getActiveStudentProfile().isAuthenticated) return emptyProgress();
  const progress = getCodeLabProgress();
  const updated: CodeLabProgress = {
    ...progress,
    savedCode: {
      ...progress.savedCode,
      [exerciseId]: {
        ...progress.savedCode[exerciseId],
        ...payload,
        updatedAt: new Date().toISOString()
      }
    }
  };
  saveCodeLabProgress(updated);
  return updated;
};

export const clearExerciseSavedCode = (exerciseId: string): CodeLabProgress => {
  if (!getActiveStudentProfile().isAuthenticated) return emptyProgress();
  const progress = getCodeLabProgress();
  const nextSaved = { ...progress.savedCode };
  delete nextSaved[exerciseId];
  const updated: CodeLabProgress = {
    ...progress,
    savedCode: nextSaved
  };
  saveCodeLabProgress(updated);
  return updated;
};

export const recordExerciseAttempt = (params: {
  id: string;
  track: CodeLabLanguage;
  title: string;
  topic: string;
  difficulty: AnyDifficultyLevel;
  passed: boolean;
  passedTests?: number;
  totalTests?: number;
  unitId?: string;
  topicId?: string;
}): CodeLabProgress => {
  if (!getActiveStudentProfile().isAuthenticated) return emptyProgress();
  const progress = getCodeLabProgress();
  const nowIso = new Date().toISOString();
  const prevAttempt = progress.attemptedExercises[params.id];

  const totalRuns = (prevAttempt?.totalRuns || 0) + 1;
  const successfulRuns = (prevAttempt?.successfulRuns || 0) + (params.passed ? 1 : 0);

  const nextAttempted = {
    ...progress.attemptedExercises,
    [params.id]: {
      id: params.id,
      track: params.track,
      title: params.title,
      topic: params.topic,
      difficulty: params.difficulty,
      totalRuns,
      successfulRuns,
      lastAttemptAt: nowIso
    }
  };

  const href = getExerciseHref(params.track, params.id, {
    unitId: params.unitId,
    topicId: params.topicId
  });

  const isCollege = params.track === "college";
  const nextCompleted = { ...progress.completedExercises };
  const nextCollegeCompleted = { ...progress.collegeCompletedQuestions };

  if (isCollege) {
    const prevCollege = progress.collegeCompletedQuestions[params.id];
    if (params.passed) {
      nextCollegeCompleted[params.id] = {
        id: params.id,
        track: "college",
        title: params.title,
        topic: params.topic,
        difficulty: params.difficulty,
        completedAt: prevCollege?.completedAt || nowIso,
        attempts: totalRuns,
        bestPassedTests: params.passedTests ?? prevCollege?.bestPassedTests,
        totalTests: params.totalTests ?? prevCollege?.totalTests,
        href
      };
    }
  } else {
    const prevCompleted = progress.completedExercises[params.id];
    if (params.passed) {
      nextCompleted[params.id] = {
        id: params.id,
        track: params.track,
        title: params.title,
        topic: params.topic,
        difficulty: params.difficulty,
        completedAt: prevCompleted?.completedAt || nowIso,
        attempts: totalRuns,
        bestPassedTests: params.passedTests ?? prevCompleted?.bestPassedTests,
        totalTests: params.totalTests ?? prevCompleted?.totalTests,
        href
      };
    }
  }

  const isCompletedNow = isCollege
    ? Boolean(nextCollegeCompleted[params.id])
    : Boolean(nextCompleted[params.id]);

  const recentItem: RecentPracticeItem = {
    id: params.id,
    track: params.track,
    title: params.title,
    topic: params.topic,
    status: isCompletedNow ? "Completed" : "In Progress",
    practicedAt: nowIso,
    href
  };

  const updated: CodeLabProgress = {
    ...progress,
    attemptedExercises: nextAttempted,
    completedExercises: nextCompleted,
    collegeCompletedQuestions: nextCollegeCompleted,
    activityDates: addActivityDate(progress.activityDates),
    recentlyPracticed: upsertRecentItem(progress.recentlyPracticed, recentItem),
    lastActiveExercise: recentItem
  };

  saveCodeLabProgress(updated);
  return updated;
};

export const toggleCollegeQuestionCompleted = (params: {
  id: string;
  unitId: string;
  topicId: string;
  title: string;
  topic: string;
  difficulty: AnyDifficultyLevel;
}): CodeLabProgress => {
  if (!getActiveStudentProfile().isAuthenticated) return emptyProgress();
  const progress = getCodeLabProgress();
  const exists = Boolean(progress.collegeCompletedQuestions[params.id]);
  const nextCollegeCompleted = { ...progress.collegeCompletedQuestions };
  const nowIso = new Date().toISOString();
  const href = getExerciseHref("college", params.id, {
    unitId: params.unitId,
    topicId: params.topicId
  });

  if (exists) {
    delete nextCollegeCompleted[params.id];
  } else {
    nextCollegeCompleted[params.id] = {
      id: params.id,
      track: "college",
      title: params.title,
      topic: params.topic,
      difficulty: params.difficulty,
      completedAt: nowIso,
      attempts: progress.attemptedExercises[params.id]?.totalRuns || 1,
      href
    };
  }

  const recentItem: RecentPracticeItem = {
    id: params.id,
    track: "college",
    title: params.title,
    topic: params.topic,
    status: exists ? "In Progress" : "Completed",
    practicedAt: nowIso,
    href
  };

  const updated: CodeLabProgress = {
    ...progress,
    collegeCompletedQuestions: nextCollegeCompleted,
    activityDates: exists ? progress.activityDates : addActivityDate(progress.activityDates),
    recentlyPracticed: upsertRecentItem(progress.recentlyPracticed, recentItem),
    lastActiveExercise: recentItem
  };

  saveCodeLabProgress(updated);
  return updated;
};

export const touchExerciseOpened = (params: {
  id: string;
  track: CodeLabLanguage;
  title: string;
  topic: string;
  unitId?: string;
  topicId?: string;
}): CodeLabProgress => {
  if (!getActiveStudentProfile().isAuthenticated) return emptyProgress();
  const progress = getCodeLabProgress();
  const isDone =
    params.track === "college"
      ? Boolean(progress.collegeCompletedQuestions[params.id])
      : Boolean(progress.completedExercises[params.id]);

  const recentItem: RecentPracticeItem = {
    id: params.id,
    track: params.track,
    title: params.title,
    topic: params.topic,
    status: isDone ? "Completed" : "In Progress",
    practicedAt: new Date().toISOString(),
    href: getExerciseHref(params.track, params.id, {
      unitId: params.unitId,
      topicId: params.topicId
    })
  };

  const updated: CodeLabProgress = {
    ...progress,
    lastActiveExercise: recentItem,
    recentlyPracticed: upsertRecentItem(progress.recentlyPracticed, recentItem)
  };
  saveCodeLabProgress(updated);
  return updated;
};

// Streak calculation from YYYY-MM-DD activity dates
export const calculateCodingStreak = (activityDates: string[]): number => {
  if (!activityDates || activityDates.length === 0) return 0;
  const dateSet = new Set(activityDates);

  const formatDate = (d: Date) => {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  };

  const cursor = new Date();
  cursor.setHours(0, 0, 0, 0);

  if (!dateSet.has(formatDate(cursor))) {
    cursor.setDate(cursor.getDate() - 1);
    if (!dateSet.has(formatDate(cursor))) {
      return 0;
    }
  }

  let streak = 0;
  while (dateSet.has(formatDate(cursor))) {
    streak++;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
};

// Deterministic Daily Coding Challenge selector based on calendar day
export const getDailyChallengeExercise = () => {
  const dateKey = getTodayDateKey();
  let hash = 0;
  for (let i = 0; i < dateKey.length; i++) {
    hash = (hash * 31 + dateKey.charCodeAt(i)) >>> 0;
  }
  const index = hash % cExercises.length;
  return {
    dateKey,
    exercise: cExercises[index]
  };
};
