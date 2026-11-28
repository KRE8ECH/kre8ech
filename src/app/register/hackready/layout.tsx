import React from "react";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Hackready Workshop Registration — College & B.Tech Track",
  description:
    "Register for the KRE8ECH Hackready Workshop to master rapid prototype engineering, hackathon teamwork, and live jury pitching.",
  path: "/register/hackready",
  keywords: ["Hackready Workshop", "College Hackathon Workshop"]
});

export default function HackreadyLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
