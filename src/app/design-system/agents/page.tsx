import type { Metadata } from "next";
import { AgentStudio } from "@/app/agents/studio/studio";
export const metadata: Metadata = {
  title: "Companions · Interactly design system",
  description:
    "Character identities, motion, accessories and reusable agent components.",
  robots: { index: false, follow: false },
};
export default function AgentSystemPage() {
  return <AgentStudio designSystem />;
}
