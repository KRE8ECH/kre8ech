import { CExercise } from "@/types/codelab";

export type TutorialLanguage = "c" | "python" | "cpp";

export interface TutorialExampleSnippet {
  title: string;
  description: string;
  code: string;
  input?: string;
  output?: string;
}

export interface TutorialQuestionRef {
  source: "university" | "skill" | "demo";
  id: string;
}

export interface TutorialTopicItem {
  slug: string;
  title: string;
  shortLabel: string;
  sectionTitle: string;
  heroSummary: string;
  conceptExplanation: string[];
  syntaxHeading: string;
  syntaxSnippet: string;
  example: TutorialExampleSnippet;
  importantNotes: string[];
  questionRefs: TutorialQuestionRef[];
}

export interface TutorialSectionGroup {
  id: string;
  title: string;
  topics: TutorialTopicItem[];
}

export interface ResolvedTutorialQuestion {
  source: "university" | "skill" | "demo";
  badge: string;
  exercise: CExercise;
}
