import React from "react";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Hackathon Problem Statements Bank",
  description:
    "Searchable challenge prompts across Agentic AI, Smart Campus, EdTech, and Sustainability for student teams and hackathon builders.",
  path: "/problem-statements",
  keywords: ["Hackathon Problem Statements", "Student AI Challenges"]
});

export default function ProblemStatementsLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
