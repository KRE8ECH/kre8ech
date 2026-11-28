import React from "react";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Achievements — Saksham Hackathon Overall 1st Position Winners",
  description:
    "Read how KRE8ECH engineered OutreachIQ to win Overall 1st Position at the Agentic AI Saksham Hackathon along with Ideathon and Prompthon victories.",
  path: "/achievements",
  ogImage: "/images/saksham-winners.jpg",
  keywords: ["Agentic AI Saksham Hackathon Winner", "OutreachIQ"]
});

export default function AchievementsLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
