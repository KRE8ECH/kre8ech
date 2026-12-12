import React, { Suspense } from "react";
import { TutorialWorkspaceShell } from "@/components/codelab/TutorialWorkspaceShell";

export default function CPracticePage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-7xl mx-auto px-4 py-16 text-center text-sm text-gray-500">
          Loading C Programming Tutorial &amp; IDE...
        </div>
      }
    >
      <TutorialWorkspaceShell language="c" />
    </Suspense>
  );
}
