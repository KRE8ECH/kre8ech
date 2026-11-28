import React from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Operations Workspace",
  robots: {
    index: false,
    follow: false,
    nocache: true
  }
};

export default function PrivateWorkspaceLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
