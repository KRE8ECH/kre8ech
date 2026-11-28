import React from "react";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Hackathons & Student Innovation Challenges",
  description:
    "Join upcoming KRE8ECH offline hackathons, sprint challenges, team pitch showcases, and browse real-world problem statements.",
  path: "/hackathons",
  keywords: ["School Hackathons India", "Student Sprint Challenge"]
});

export default function HackathonsLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
