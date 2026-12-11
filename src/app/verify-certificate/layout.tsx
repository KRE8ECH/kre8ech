import React from "react";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Verify Certificate",
  description:
    "Verify official KRE8ECH student certificates using a permanent Student ID or QR code.",
  path: "/verify-certificate"
});

export default function VerifyCertificateLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
