import React from "react";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Student Projects & AI Prototypes Showcase",
  description:
    "Browse real-world AI assistants, full-stack web applications, IoT hardware, and hackathon prototypes engineered by KRE8ECH student builders.",
  path: "/projects",
  keywords: ["Student Coding Projects", "AI Student Prototypes", "OutreachIQ"]
});

export default function ProjectsLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
