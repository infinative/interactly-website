export const agentStates = [
  "idle",
  "blinking",
  "thinking",
  "working",
  "waiting",
  "confused",
  "blocked",
  "done",
] as const;
export type AgentState = (typeof agentStates)[number];
export const accessories = [
  "none",
  "glasses",
  "headphones",
  "cap",
  "scarf",
  "bowtie",
  "round-glasses",
  "beanie",
  "beret",
] as const;
export type Accessory = (typeof accessories)[number];
export type AgentId = "pip" | "milo" | "sage" | "cleo" | "rue" | "sol";
export type AgentDefinition = {
  id: AgentId;
  name: string;
  role: string;
  color: string;
  light: string;
  dark: string;
  accent: string;
  shape: number;
  accessory: Accessory;
  seed: number;
  personality: Personality;
};
export const agents: AgentDefinition[] = [
  {
    id: "pip",
    name: "Pip",
    role: "Scheduling",
    color: "#b2a0ed",
    light: "#e7dffe",
    dark: "#7560b9",
    accent: "#514573",
    shape: 0,
    accessory: "none",
    seed: 12,
    personality: "curious",
  },
  {
    id: "milo",
    name: "Milo",
    role: "Referral intake",
    color: "#8bbbd9",
    light: "#daedf8",
    dark: "#4b85a8",
    accent: "#2d536b",
    shape: 1,
    accessory: "glasses",
    seed: 28,
    personality: "precise",
  },
  {
    id: "sage",
    name: "Sage",
    role: "Visit preparation",
    color: "#9dbfa8",
    light: "#e0eee2",
    dark: "#5c8f73",
    accent: "#385c49",
    shape: 2,
    accessory: "cap",
    seed: 46,
    personality: "gentle",
  },
  {
    id: "cleo",
    name: "Cleo",
    role: "Patient follow-up",
    color: "#efa78d",
    light: "#ffe6d7",
    dark: "#bb705d",
    accent: "#774b40",
    shape: 3,
    accessory: "headphones",
    seed: 62,
    personality: "lively",
  },
  {
    id: "rue",
    name: "Rue",
    role: "Member services",
    color: "#d8a2ba",
    light: "#f7e0ec",
    dark: "#a06687",
    accent: "#71445d",
    shape: 4,
    accessory: "scarf",
    seed: 79,
    personality: "gentle",
  },
  {
    id: "sol",
    name: "Sol",
    role: "Care coordination",
    color: "#dcc17e",
    light: "#faf0cd",
    dark: "#ad8a49",
    accent: "#786039",
    shape: 5,
    accessory: "bowtie",
    seed: 91,
    personality: "lively",
  },
];
export const stateDetails: Record<
  AgentState,
  { label: string; meaning: string; motion: string }
> = {
  idle: {
    label: "Idle",
    meaning: "Here when you need me.",
    motion: "A slow breath, a small glance, an occasional blink.",
  },
  blinking: {
    label: "Blinking",
    meaning: "A little moment of life.",
    motion: "Quick close, softer open. The rest of the character stays calm.",
  },
  thinking: {
    label: "Thinking",
    meaning: "Let me work that out.",
    motion: "An upward glance, a curious tilt, three gentle thought beats.",
  },
  working: {
    label: "Working",
    meaning: "On it.",
    motion: "Focused eyes and a purposeful rhythm, with a little forward lean.",
  },
  waiting: {
    label: "Waiting",
    meaning: "Your turn. Take your time.",
    motion: "A quiet posture and patient eye contact. No urgent pulsing.",
  },
  confused: {
    label: "Confused",
    meaning: "Could you help me understand?",
    motion: "An uneven gaze and a questioning tilt, followed by a pause.",
  },
  blocked: {
    label: "Blocked",
    meaning: "I need your help to continue.",
    motion: "One small head shake, then a clear, steady attention cue.",
  },
  done: {
    label: "Done",
    meaning: "All taken care of.",
    motion:
      "Anticipation, one happy lift, a soft landing, then a contented rest.",
  },
};

export const shapes = [
  "pebble",
  "bean",
  "cushion",
  "pear",
  "cloud",
  "bloom",
] as const;
export type Shape = (typeof shapes)[number];
export const personalities = [
  "curious",
  "precise",
  "gentle",
  "lively",
] as const;
export type Personality = (typeof personalities)[number];
export const palettes = {
  lavender: {
    color: "#b2a0ed",
    light: "#e7dffe",
    dark: "#7560b9",
    accent: "#514573",
  },
  sky: {
    color: "#8bbbd9",
    light: "#daedf8",
    dark: "#4b85a8",
    accent: "#2d536b",
  },
  sage: {
    color: "#9dbfa8",
    light: "#e0eee2",
    dark: "#5c8f73",
    accent: "#385c49",
  },
  peach: {
    color: "#efa78d",
    light: "#ffe6d7",
    dark: "#bb705d",
    accent: "#774b40",
  },
  rose: {
    color: "#d8a2ba",
    light: "#f7e0ec",
    dark: "#a06687",
    accent: "#71445d",
  },
  honey: {
    color: "#dcc17e",
    light: "#faf0cd",
    dark: "#ad8a49",
    accent: "#786039",
  },
  mint: {
    color: "#8cc9ba",
    light: "#dcf4e9",
    dark: "#4a9789",
    accent: "#285e56",
  },
  oat: {
    color: "#d4c5ac",
    light: "#f7efdf",
    dark: "#9f896b",
    accent: "#635440",
  },
} as const;
export type Palette = keyof typeof palettes;
export const wardrobeOptions = {
  head: ["none", "cap", "beanie", "beret", "headphones"],
  face: ["none", "glasses", "round-glasses"],
  neck: ["none", "bowtie", "scarf"],
} as const;
export type Wardrobe = {
  [Slot in keyof typeof wardrobeOptions]: (typeof wardrobeOptions)[Slot][number];
};
export type CharacterConfig = {
  version: 1;
  name: string;
  shape: Shape;
  palette: Palette;
  material: "felt" | "smooth";
  personality: Personality;
  wardrobe: Wardrobe;
  seed: number;
};
export const motionTokens = {
  transition: 0.38,
  blinkClose: 0.065,
  blinkOpen: 0.13,
  pointerEase: 0.14,
  maxSpeed: 2,
  minSpeed: 0.25,
} as const;

export function wardrobeFor(accessory: Accessory): Wardrobe {
  return {
    head: wardrobeOptions.head.includes(accessory as Wardrobe["head"])
      ? (accessory as Wardrobe["head"])
      : "none",
    face: wardrobeOptions.face.includes(accessory as Wardrobe["face"])
      ? (accessory as Wardrobe["face"])
      : "none",
    neck: wardrobeOptions.neck.includes(accessory as Wardrobe["neck"])
      ? (accessory as Wardrobe["neck"])
      : "none",
  };
}
export function configFor(agent: AgentId): CharacterConfig {
  const item = agents.find((a) => a.id === agent) ?? agents[0];
  return {
    version: 1,
    name: item.name,
    shape: shapes[item.shape],
    palette: (Object.keys(palettes) as Palette[])[agents.indexOf(item)],
    material: "felt",
    personality: item.personality,
    wardrobe: wardrobeFor(item.accessory),
    seed: item.seed,
  };
}

/** Validate persisted/imported recipes at the boundary, never trust arbitrary SVG. */
export function parseCharacterConfig(value: unknown): CharacterConfig {
  if (!value || typeof value !== "object")
    throw new Error("Expected a character recipe.");
  const c = value as Record<string, unknown>;
  const member = (list: readonly string[], v: unknown) =>
    typeof v === "string" && list.includes(v);
  if (
    c.version !== 1 ||
    typeof c.name !== "string" ||
    !c.name.trim() ||
    c.name.length > 48 ||
    !member(shapes, c.shape) ||
    !member(Object.keys(palettes), c.palette) ||
    !member(personalities, c.personality) ||
    !member(["felt", "smooth"], c.material) ||
    typeof c.seed !== "number" ||
    !Number.isInteger(c.seed) ||
    c.seed < 0 ||
    c.seed > 999999
  )
    throw new Error("This character recipe has invalid identity settings.");
  const w = c.wardrobe as Record<string, unknown> | undefined;
  if (
    !w ||
    !Object.entries(wardrobeOptions).every(([slot, options]) =>
      member(options, w[slot]),
    )
  )
    throw new Error("This character recipe has invalid accessories.");
  return {
    version: 1,
    name: c.name.trim(),
    shape: c.shape as Shape,
    palette: c.palette as Palette,
    material: c.material as CharacterConfig["material"],
    personality: c.personality as Personality,
    seed: c.seed,
    wardrobe: {
      head: w.head as Wardrobe["head"],
      face: w.face as Wardrobe["face"],
      neck: w.neck as Wardrobe["neck"],
    },
  };
}

export function resolveCharacter(
  agent: AgentId = "pip",
  config?: CharacterConfig,
): AgentDefinition {
  const base = agents.find((a) => a.id === agent) ?? agents[0];
  if (!config) return base;
  const c = parseCharacterConfig(config);
  return {
    ...base,
    name: c.name,
    shape: shapes.indexOf(c.shape),
    ...palettes[c.palette],
    seed: c.seed,
    personality: c.personality,
  };
}
