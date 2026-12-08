/** Interactly companion system: identity is stable; task state is ephemeral. */
export {
  AgentCharacter,
  type AgentCharacterProps,
} from "@/components/agents/agent-character";
export {
  AgentPresence,
  type AgentPresenceProps,
} from "@/components/agents/agent-presence";
export {
  agents,
  agentStates,
  stateDetails,
  shapes,
  palettes,
  personalities,
  wardrobeOptions,
  motionTokens,
  configFor,
  parseCharacterConfig,
} from "@/lib/agents/model";
export type {
  AgentId,
  AgentState,
  CharacterConfig,
  Shape,
  Palette,
  Personality,
  Wardrobe,
} from "@/lib/agents/model";
export { characterSvg, type SvgOptions } from "@/lib/agents/svg";
export { motionProfiles } from "@/lib/agents/motion";
