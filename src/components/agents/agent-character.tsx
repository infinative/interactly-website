"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import {
  resolveCharacter,
  type Accessory,
  type AgentId,
  type AgentState,
  type CharacterConfig,
} from "@/lib/agents/model";
import { characterSvg, type SvgOptions } from "@/lib/agents/svg";
import { mountAgentRig } from "@/lib/agents/rig";

export type AgentCharacterProps = {
  agent?: AgentId;
  config?: CharacterConfig;
  state?: AgentState;
  accessory?: Accessory;
  tactile?: boolean;
  playing?: boolean;
  speed?: number;
  reducedMotion?: boolean;
  size?: number;
  className?: string;
  decorative?: boolean;
  fitPortrait?: SvgOptions["fitPortrait"];
};

export function AgentCharacter({
  agent = "pip",
  state = "idle",
  config,
  accessory,
  tactile,
  playing = true,
  speed = 1,
  reducedMotion = false,
  size = 220,
  className,
  decorative = false,
  fitPortrait = false,
}: AgentCharacterProps) {
  const id = useId();
  const [initialState] = useState(state);
  const element = useRef<HTMLSpanElement>(null);
  const rig = useRef<ReturnType<typeof mountAgentRig> | null>(null);
  const definition = useMemo(
    () => resolveCharacter(agent, config),
    [agent, config],
  );
  const detail = size < 80 ? "compact" : "full";
  const markup = useMemo(
    () =>
      characterSvg({
        agent,
        config,
        accessory,
        tactile,
        id,
        state: initialState,
        detail,
        fitPortrait,
      }),
    [agent, config, accessory, tactile, id, initialState, detail, fitPortrait],
  );
  useEffect(() => {
    if (!element.current) return;
    const mounted = mountAgentRig(
      element.current,
      definition.seed,
      definition.name,
      definition.personality,
    );
    rig.current = mounted;
    return () => {
      mounted.destroy();
      rig.current = null;
    };
  }, [markup, definition]);
  useEffect(() => {
    rig.current?.update({ state, playing, speed, reducedMotion });
  }, [markup, state, playing, speed, reducedMotion]);
  return (
    <span
      ref={element}
      className={className}
      aria-hidden={decorative || undefined}
      data-agent={agent}
      data-state={state}
      style={{
        display: "inline-block",
        width: size,
        maxWidth: "100%",
        aspectRatio: "1",
        lineHeight: 0,
        flexShrink: 0,
      }}
      dangerouslySetInnerHTML={{
        __html: markup.replace(
          'width="220" height="220"',
          'width="100%" height="100%"',
        ),
      }}
    />
  );
}
