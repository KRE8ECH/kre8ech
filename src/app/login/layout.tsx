import React from "react";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Student Login",
  description: "Sign in to access your KRE8ECH Student Builder Dashboard.",
  path: "/login",
  noIndex: true
});

export default function LoginLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
