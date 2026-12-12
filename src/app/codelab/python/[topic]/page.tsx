import React, { Suspense } from "react";
import { TutorialWorkspaceShell } from "@/components/codelab/TutorialWorkspaceShell";
import { getFlatTopics } from "@/data/codelab/tutorialCurriculum";

export function generateStaticParams() {
  return getFlatTopics("python").map((t) => ({ topic: t.slug }));
}

export default function PythonTopicPage({
  params
}: {
  params: { topic: string };
}) {
  return (
    <Suspense
      fallback={
        <div className="max-w-7xl mx-auto px-4 py-16 text-center text-sm text-gray-500">
          Loading Python topic...
        </div>
      }
    >
      <TutorialWorkspaceShell language="python" topicSlug={params.topic} />
    </Suspense>
  );
}
