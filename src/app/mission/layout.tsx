import React from "react";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Our Mission — From Tech Consumers to Creators",
  description:
    "See how KRE8ECH guides students through four practical milestones: Technology User, Explorer, Builder, and Hackathon Innovator.",
  path: "/mission",
  keywords: ["Tech Consumers to Creators", "Student Innovation India"]
});

export default function MissionLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
