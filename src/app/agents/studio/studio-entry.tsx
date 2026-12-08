"use client";
import { useSearchParams } from "next/navigation";
import { agents } from "@/lib/agents/model";
import { AgentStudio } from "./studio";

/** Template links open the selected companion; unknown recipes fall back to Pip. */
export function StudioEntry() {
  const query = useSearchParams();
  const agent =
    agents.find((item) => item.id === query.get("agent"))?.id ?? "pip";
  return <AgentStudio key={agent} initialAgent={agent} />;
}
