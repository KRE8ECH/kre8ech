import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "12-Day Builder Program Curriculum & Syllabus",
  description:
    "Explore the complete 4-week, 12-day KRE8ECH syllabus covering AI agents, Figma wireframing, web development, MVP deployment, and the offline hackathon finale.",
  path: "/builder-program",
  keywords: ["12-Day Coding Curriculum", "Student AI Syllabus"]
});

export { default } from "../builder-program/page";
