export type CodeLabLanguage = "c" | "python" | "cpp" | "html" | "css" | "college";

export type DifficultyLevel = "Easy" | "Medium" | "Hard";

export type CollegeDifficultyLevel =
  | "Beginner"
  | "Easy/Intermediate"
  | "Intermediate"
  | "Application-based";

export type AnyDifficultyLevel = DifficultyLevel | CollegeDifficultyLevel;

export type CExerciseCategory = "Basics" | "Intermediate" | "Advanced";

export interface CExample {
  input: string;
  output: string;
  explanation?: string;
}

export interface CTestCase {
  id: string;
  label: string;
  stdin: string;
  expectedStdout: string;
  isHidden?: boolean;
}

export interface CExercise {
  id: string;
  order: number;
  serialNumber?: number;
  unit?: string;
  unitNumber?: number;
  conceptTested?: string;
  title: string;
  topic: string;
  category: CExerciseCategory;
  difficulty: DifficultyLevel;
  problemDescription: string;
  inputFormat: string;
  outputFormat: string;
  examples: CExample[];
  constraints: string[];
  starterCode: string;
  defaultInput: string;
  testCases: CTestCase[];
  hints: string[];
  solutionExplanation: string;
  sampleSolution: string;
  friendlyDemoCode?: string;
}

export type CollegeQuestionType =
  | "conceptual"
  | "output-prediction"
  | "error-fix"
  | "coding"
  | "application";

export interface CollegeQuestion {
  id: string;
  questionNumber: 1 | 2 | 3 | 4 | 5;
  unitId: string;
  topicId: string;
  topicTitle: string;
  title: string;
  questionType: CollegeQuestionType;
  difficulty: CollegeDifficultyLevel;
  problemDescription: string;
  inputFormat: string;
  outputFormat: string;
  examples: CExample[];
  constraints: string[];
  starterCode: string;
  defaultInput: string;
  testCases: CTestCase[];
  hints: string[];
  sampleSolution: string;
  solutionExplanation: string;
  friendlyDemoCode?: string;
}

export interface CollegeTopic {
  id: string;
  topicNumber: number;
  title: string;
  summary: string;
  questions: CollegeQuestion[];
}

export interface CollegeSyllabusUnit {
  id: string;
  unitNumber: 1 | 2 | 3 | 4;
  unitCode: "UNIT I" | "UNIT II" | "UNIT III" | "UNIT IV";
  title: string;
  topics: CollegeTopic[];
}

export interface CollegeCourseInfo {
  subject: string;
  subjectCode: string;
  credits: number;
  ltp: string;
  examination: string;
}

export interface WebCheckpoint {
  id: string;
  label: string;
  /** Pure deterministic validator check against normalized DOM/HTML/CSS */
  rule: {
    type:
      | "html-doctype"
      | "selector-exists"
      | "selector-min-count"
      | "selector-with-text"
      | "attr-nonempty"
      | "css-includes"
      | "css-pattern"
      | "html-includes";
    selector?: string;
    attr?: string;
    min?: number;
    pattern?: string;
  };
}

export interface HTMLExercise {
  id: string;
  order: number;
  title: string;
  topic: string;
  difficulty: DifficultyLevel;
  shortDescription: string;
  instructions: string[];
  starterCode: string;
  hints: string[];
  sampleSolution: string;
  checkpoints: WebCheckpoint[];
}

export interface CSSExercise {
  id: string;
  order: number;
  title: string;
  topic: string;
  difficulty: DifficultyLevel;
  shortDescription: string;
  instructions: string[];
  starterHtml: string;
  starterCss: string;
  hints: string[];
  sampleSolutionCss: string;
  checkpoints: WebCheckpoint[];
}

export interface CExecutionResult {
  success: boolean;
  statusId: number;
  statusDescription: string;
  stdout: string;
  stderr: string;
  compileOutput: string;
  time: string | null;
  memory: number | null;
  errorMessage?: string;
  provider: string;
}

export interface CTestRunResult {
  testCaseId: string;
  label: string;
  stdin: string;
  expectedStdout: string;
  actualStdout: string;
  passed: boolean;
  statusDescription: string;
  compileOutput: string;
  stderr: string;
  time: string | null;
  isHidden?: boolean;
}

export interface CompletedExerciseRecord {
  id: string;
  track: CodeLabLanguage;
  title: string;
  topic: string;
  difficulty: AnyDifficultyLevel;
  completedAt: string;
  attempts: number;
  bestPassedTests?: number;
  totalTests?: number;
  href?: string;
}

export interface AttemptedExerciseRecord {
  id: string;
  track: CodeLabLanguage;
  title: string;
  topic: string;
  difficulty: AnyDifficultyLevel;
  totalRuns: number;
  successfulRuns: number;
  lastAttemptAt: string;
}

export interface RecentPracticeItem {
  id: string;
  track: CodeLabLanguage;
  title: string;
  topic: string;
  status: "Completed" | "In Progress";
  practicedAt: string;
  href: string;
}

export interface SavedWorkspaceCode {
  code?: string;
  html?: string;
  css?: string;
  customInput?: string;
  updatedAt: string;
}

export interface CodeLabProgress {
  completedExercises: Record<string, CompletedExerciseRecord>;
  attemptedExercises: Record<string, AttemptedExerciseRecord>;
  savedCode: Record<string, SavedWorkspaceCode>;
  recentlyPracticed: RecentPracticeItem[];
  lastActiveExercise?: RecentPracticeItem | null;
  activityDates: string[];
  /** College Syllabus ESC-CSE-101G completed question IDs */
  collegeCompletedQuestions: Record<string, CompletedExerciseRecord>;
}
