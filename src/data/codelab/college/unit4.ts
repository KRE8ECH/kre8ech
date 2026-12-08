import { CollegeSyllabusUnit } from "@/types/codelab";
import { unit4TopicsPartA } from "./unit4PartA";
import { unit4TopicsPartB } from "./unit4PartB";

export const unit4Data: CollegeSyllabusUnit = {
  id: "unit-4",
  unitNumber: 4,
  unitCode: "UNIT IV",
  title: "Pointers, Structures and File Handling",
  topics: [...unit4TopicsPartA, ...unit4TopicsPartB]
};
