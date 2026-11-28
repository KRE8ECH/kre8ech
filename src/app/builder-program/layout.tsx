import React from "react";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Four-Week Builder Program (12-Day Coding & AI Cohort)",
  description:
    "Structured 4-week cohort (11 online live sessions + 1 offline hackathon day) for Class 9+ students to learn AI, Figma, and coding and build a live software MVP.",
  path: "/builder-program",
  keywords: ["Builder Program", "Class 9 Coding Cohort", "Offline Hackathon"]
});

export default function BuilderProgramLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
