import React from "react";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Student Dashboard",
  description: "View your KRE8ECH enrollment status, announcements, and cohort schedule.",
  path: "/dashboard",
  noIndex: true
});

export default function DashboardLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
