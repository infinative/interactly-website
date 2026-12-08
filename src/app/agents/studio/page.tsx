import type { Metadata } from "next";
import { Suspense } from "react";
import { AgentStudio } from "./studio";
import { StudioEntry } from "./studio-entry";

export const metadata: Metadata = {
  title: "Agent character studio · Interactly",
  description:
    "Explore the Interactly companions, their expressions, and how they move through a task.",
  robots: { index: false, follow: false },
};

export default function AgentStudioPage() {
  return (
    <Suspense fallback={<AgentStudio />}>
      <StudioEntry />
    </Suspense>
  );
}
