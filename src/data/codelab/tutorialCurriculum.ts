import { CExercise } from "@/types/codelab";
import { cExercises } from "@/data/codelab/cExercises";
import { cUniversitySyllabusExercises } from "@/data/codelab/cUniversitySyllabus";
import { cBeginnerDemos } from "@/data/codelab/cBeginnerDemos";
import { pythonExercises } from "@/data/codelab/pythonExercises";
import { pythonUniversitySyllabusExercises } from "@/data/codelab/pythonUniversitySyllabus";
import {
  LanguageBeginnerDemo,
  pythonBeginnerDemos
} from "@/data/codelab/pythonBeginnerDemos";
import { cppExercises } from "@/data/codelab/cppExercises";
import { cppUniversitySyllabusExercises } from "@/data/codelab/cppUniversitySyllabus";
import { cppBeginnerDemos } from "@/data/codelab/cppBeginnerDemos";
import {
  ResolvedTutorialQuestion,
  TutorialLanguage,
  TutorialQuestionRef,
  TutorialSectionGroup,
  TutorialTopicItem
} from "@/data/codelab/tutorialTypes";
import { cTutorialSections } from "@/data/codelab/cTutorialTopics";
import { pythonTutorialSections } from "@/data/codelab/pythonTutorialTopics";
import { cppTutorialSections } from "@/data/codelab/cppTutorialTopics";

export type {
  TutorialLanguage,
  TutorialSectionGroup,
  TutorialTopicItem,
  ResolvedTutorialQuestion
};

export const LANGUAGE_META: Record<
  TutorialLanguage,
  {
    name: string;
    shortName: string;
    compilerBadge: string;
    baseHref: string;
    defaultSlug: string;
  }
> = {
  c: {
    name: "C Programming",
    shortName: "C",
    compilerBadge: "C (WASM Interactive + GCC 14.1)",
    baseHref: "/codelab/c",
    defaultSlug: "introduction"
  },
  python: {
    name: "Python Programming",
    shortName: "PYTHON",
    compilerBadge: "Python 3.12 Sandbox",
    baseHref: "/codelab/python",
    defaultSlug: "introduction"
  },
  cpp: {
    name: "C++ Programming",
    shortName: "C++",
    compilerBadge: "C++17 (GCC 14.1)",
    baseHref: "/codelab/cpp",
    defaultSlug: "introduction"
  }
};

export function getTutorialSections(language: TutorialLanguage): TutorialSectionGroup[] {
  if (language === "python") return pythonTutorialSections;
  if (language === "cpp") return cppTutorialSections;
  return cTutorialSections;
}

export function getFlatTopics(language: TutorialLanguage): TutorialTopicItem[] {
  return getTutorialSections(language).flatMap((sec) => sec.topics);
}

export function getTopicBySlug(
  language: TutorialLanguage,
  slug?: string | null
): TutorialTopicItem {
  const flat = getFlatTopics(language);
  if (!slug) return flat[0];
  return flat.find((t) => t.slug === slug) || flat[0];
}

export function findTopicSlugForQuestionId(
  language: TutorialLanguage,
  questionId?: string | null,
  setHint?: string | null
): string | null {
  const flat = getFlatTopics(language);
  if (questionId) {
    // Prefer specific lesson topic over catch-all practice set pages first
    const specific = flat.find(
      (t) =>
        t.slug !== "university-syllabus" &&
        t.slug !== "skill-builder" &&
        t.questionRefs.some((r) => r.id === questionId)
    );
    if (specific) return specific.slug;

    const anyMatch = flat.find((t) => t.questionRefs.some((r) => r.id === questionId));
    if (anyMatch) return anyMatch.slug;
  }

  if (setHint === "university") return "university-syllabus";
  if (setHint === "challenges") return "skill-builder";
  return null;
}

function demoToExercise(demo: LanguageBeginnerDemo, index: number): CExercise {
  return {
    id: demo.id,
    order: index + 1,
    title: demo.title,
    topic: demo.topic,
    category: "Basics",
    difficulty: "Easy",
    problemDescription: demo.description,
    inputFormat: demo.defaultInput
      ? "Interactive input entered directly in the Terminal."
      : "No input required.",
    outputFormat: "Beginner-friendly descriptive output.",
    examples: demo.defaultInput
      ? [{ input: demo.defaultInput, output: "Run the program below to see live output." }]
      : [],
    constraints: ["Beginner interactive sandbox demo — edit and experiment freely."],
    starterCode: demo.code,
    defaultInput: demo.defaultInput,
    testCases: [],
    hints: [demo.explanation],
    solutionExplanation: demo.explanation,
    sampleSolution: demo.code
  };
}

export function resolveQuestionRefs(
  language: TutorialLanguage,
  refs: TutorialQuestionRef[]
): ResolvedTutorialQuestion[] {
  const result: ResolvedTutorialQuestion[] = [];
  const seen = new Set<string>();

  for (const ref of refs) {
    if (seen.has(ref.id)) continue;
    let resolved: ResolvedTutorialQuestion | null = null;

    if (language === "c") {
      if (ref.source === "university") {
        const found = cUniversitySyllabusExercises.find((e) => e.id === ref.id);
        if (found) resolved = { source: "university", badge: `University #${found.serialNumber || found.order}`, exercise: found };
      } else if (ref.source === "skill") {
        const found = cExercises.find((e) => e.id === ref.id);
        if (found) resolved = { source: "skill", badge: `Skill Builder • ${found.difficulty}`, exercise: found };
      } else {
        const found = cBeginnerDemos.find((d) => d.id === ref.id);
        if (found) {
          resolved = {
            source: "demo",
            badge: "Beginner Demo",
            exercise: {
              id: found.id,
              order: 1,
              title: found.title,
              topic: found.topic,
              category: "Basics",
              difficulty: "Easy",
              problemDescription: found.problemDescription,
              inputFormat: found.inputFormat,
              outputFormat: found.outputFormat,
              examples: found.examples,
              constraints: found.constraints,
              starterCode: found.starterCode,
              defaultInput: found.defaultInput,
              testCases: [],
              hints: found.hints,
              solutionExplanation: found.solutionExplanation,
              sampleSolution: found.sampleSolution
            }
          };
        }
      }
    } else if (language === "python") {
      if (ref.source === "university") {
        const found = pythonUniversitySyllabusExercises.find((e) => e.id === ref.id);
        if (found) resolved = { source: "university", badge: `University #${found.serialNumber || found.order}`, exercise: found };
      } else if (ref.source === "skill") {
        const found = pythonExercises.find((e) => e.id === ref.id);
        if (found) resolved = { source: "skill", badge: `Skill Builder • ${found.difficulty}`, exercise: found };
      } else {
        const idx = pythonBeginnerDemos.findIndex((d) => d.id === ref.id);
        if (idx >= 0) {
          resolved = {
            source: "demo",
            badge: "Beginner Demo",
            exercise: demoToExercise(pythonBeginnerDemos[idx], idx)
          };
        }
      }
    } else if (language === "cpp") {
      if (ref.source === "university") {
        const found = cppUniversitySyllabusExercises.find((e) => e.id === ref.id);
        if (found) resolved = { source: "university", badge: `University #${found.serialNumber || found.order}`, exercise: found };
      } else if (ref.source === "skill") {
        const found = cppExercises.find((e) => e.id === ref.id);
        if (found) resolved = { source: "skill", badge: `Skill Builder • ${found.difficulty}`, exercise: found };
      } else {
        const idx = cppBeginnerDemos.findIndex((d) => d.id === ref.id);
        if (idx >= 0) {
          resolved = {
            source: "demo",
            badge: "Beginner Demo",
            exercise: demoToExercise(cppBeginnerDemos[idx], idx)
          };
        }
      }
    }

    if (resolved) {
      seen.add(ref.id);
      result.push(resolved);
    }
  }

  return result;
}
