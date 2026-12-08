import {
  CollegeCourseInfo,
  CollegeQuestion,
  CollegeSyllabusUnit
} from "@/types/codelab";
import { unit1Data } from "./college/unit1";
import { unit2Data } from "./college/unit2";
import { unit3Data } from "./college/unit3";
import { unit4Data } from "./college/unit4";

export const collegeCourseInfo: CollegeCourseInfo = {
  subject: "Programming for Problem Solving",
  subjectCode: "ESC-CSE-101G",
  credits: 3,
  ltp: "L: 3, T: 0, P: 0",
  examination: "3 Hours"
};

export const collegeSyllabusUnits: CollegeSyllabusUnit[] = [
  unit1Data,
  unit2Data,
  unit3Data,
  unit4Data
];

export const getTotalCollegeTopics = (): number =>
  collegeSyllabusUnits.reduce((sum, u) => sum + u.topics.length, 0);

export const getTotalCollegeQuestions = (): number =>
  collegeSyllabusUnits.reduce(
    (sum, u) => sum + u.topics.reduce((tSum, t) => tSum + t.questions.length, 0),
    0
  );

export const getAllCollegeQuestions = (): CollegeQuestion[] =>
  collegeSyllabusUnits.flatMap((u) => u.topics.flatMap((t) => t.questions));
