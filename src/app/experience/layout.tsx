import React from "react";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "The KRE8ECH Experience — 3D Forge & Interactive Builder Lab",
  description:
    "Explore our Learn • Build • Innovate methodology through hands-on coding simulations and our interactive Three.js 3D Builder Forge.",
  path: "/experience",
  keywords: ["3D Builder Lab", "Learn Build Innovate", "Interactive Student Coding"]
});

export default function ExperienceLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
