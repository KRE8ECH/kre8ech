import React from "react";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Join KRE8ECH — Register for Student Builder Program",
  description:
    "Register your seat for the KRE8ECH Four-Week Builder Program. Open to school students Class 9 onwards — zero prior coding required.",
  path: "/register",
  keywords: ["Join KRE8ECH", "Student Coding Registration"]
});

export default function RegisterLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
