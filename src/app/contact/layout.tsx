import React from "react";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Contact KRE8ECH & School Hackathon Partnerships",
  description:
    "Reach out for Four-Week Builder Program admissions, school hackathon collaborations, campus workshops, and mentoring inquiries.",
  path: "/contact",
  keywords: ["Contact KRE8ECH", "School Hackathon Collaboration"]
});

export default function ContactLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
