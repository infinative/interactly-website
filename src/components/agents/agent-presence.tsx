import { AgentCharacter, type AgentCharacterProps } from "./agent-character";
import { agents, stateDetails } from "@/lib/agents/model";
import styles from "./agent-presence.module.css";

export type AgentPresenceProps = Pick<
  AgentCharacterProps,
  "agent" | "config" | "state" | "playing" | "reducedMotion"
> & {
  /** A real action description, supplied by the owning workflow. */
  action?: string;
  size?: 32 | 40 | 48;
  className?: string;
};

/** Pair motion with readable status; never make color or animation the only cue. */
export function AgentPresence({
  agent = "pip",
  config,
  state = "idle",
  action,
  size = 48,
  className,
  ...motion
}: AgentPresenceProps) {
  const name =
    config?.name ?? agents.find((a) => a.id === agent)?.name ?? "Pip";
  return (
    <div className={`${styles.presence} ${className ?? ""}`} data-state={state}>
      <AgentCharacter
        agent={agent}
        config={config}
        state={state}
        size={size}
        decorative
        {...motion}
      />
      <div className={styles.text}>
        <strong>{name}</strong>
        <span>{action ?? stateDetails[state].meaning}</span>
      </div>
      <span className={styles.status}>{stateDetails[state].label}</span>
    </div>
  );
}
