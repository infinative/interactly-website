import {
  configFor,
  resolveCharacter,
  shapes,
  wardrobeFor,
  stateDetails,
  type Accessory,
  type AgentDefinition,
  type AgentId,
  type AgentState,
  type CharacterConfig,
  type Personality,
  type Shape,
} from "./model";
import { blendPose, getPose, type Pose } from "./motion";

const n = (value: number) => Number(value.toFixed(3));
const escape = (value: string) =>
  value.replace(
    /[&<>"']/g,
    (c) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&apos;",
      })[c]!,
  );
const noise = (i: number, seed: number) => {
  const x = Math.sin(i * 78.233 + seed * 13.71) * 43758.5453;
  return x - Math.floor(x);
};

// Six original silhouettes. Cubic interpolation keeps contours soft at every size.
function point(angle: number, shape: number, fraction = 1) {
  const x = Math.cos(angle),
    y = Math.sin(angle);
  const radii = [
    [54, 59],
    [62, 51],
    [55, 54],
    [53, 61],
    [57, 52],
    [54, 54],
  ][shape];
  const exponent = shape === 2 ? 0.66 : 1;
  const contour =
    shape === 4
      ? 1 + 0.095 * Math.cos(4 * angle + 0.35)
      : shape === 5
        ? 1 + 0.12 * Math.cos(5 * angle - Math.PI / 2)
        : 1 + 0.025 * Math.sin(3 * angle + shape);
  const pear = shape === 3 ? 1 + y * 0.16 : shape === 0 ? 1 + y * 0.035 : 1;
  return [
    100 +
      Math.sign(x) *
        Math.abs(x) ** exponent *
        radii[0] *
        contour *
        fraction *
        pear,
    111 +
      Math.sign(y) * Math.abs(y) ** exponent * radii[1] * contour * fraction,
  ];
}
const contours = shapes.map((_, shape) =>
  Array.from({ length: 80 }, (_, i) =>
    point((i * Math.PI * 2) / 80, shape),
  ),
);
function bodyPath(shape: number) {
  const points = contours[shape];
  return (
    points
      .map(([x, y], i) => {
        const prev = points[(i + 79) % 80],
          next = points[(i + 1) % 80],
          after = points[(i + 2) % 80];
        return `${i ? "" : `M${n(x)} ${n(y)}`}C${n(x + (next[0] - prev[0]) / 6)} ${n(y + (next[1] - prev[1]) / 6)} ${n(next[0] - (after[0] - x) / 6)} ${n(next[1] - (after[1] - y) / 6)} ${n(next[0])} ${n(next[1])}`;
      })
      .join("") + "Z"
  );
}
function fibers(agent: AgentDefinition) {
  let edge = "",
    light = "",
    dark = "";
  for (let i = 0; i < 340; i++) {
    const a = ((i + noise(i + 18, agent.seed) * 0.85) * Math.PI * 2) / 340;
    const len = 0.45 + noise(i, agent.seed) * 1.5;
    const [x, y] = point(a, agent.shape, 0.992);
    const [u, v] = point(
      a + (noise(i + 3, agent.seed) - 0.5) * 0.035,
      agent.shape,
      1 + len / 60,
    );
    edge += `M${n(x)} ${n(y)}Q${n((x + u) / 2 + Math.sin(a) * 0.4)} ${n((y + v) / 2)} ${n(u)} ${n(v)}`;
  }
  // Short, low-contrast curls in a flowing nap; avoid a uniform hatch or spiky outline.
  for (let i = 0; i < 780; i++) {
    const a = noise(i + 7, agent.seed) * Math.PI * 2;
    const r = Math.sqrt(noise(i + 59, agent.seed)) * 0.995;
    const [x, y] = point(a, agent.shape, r);
    const len = 0.35 + noise(i + 13, agent.seed) * 1.05;
    const flow = a * 0.55 - 0.9 + noise(i + 36, agent.seed) * 1.5;
    const dx = Math.cos(flow) * len,
      dy = Math.sin(flow) * len;
    const d = `M${n(x)} ${n(y)}q${n(dx * 0.3 - dy * 0.3)} ${n(dy * 0.3 + dx * 0.3)} ${n(dx)} ${n(dy)}`;
    if (i % 3) light += d;
    else dark += d;
  }
  return { edge, light, dark };
}
function accessoryMarkup(type: Accessory, color: string) {
  const stitch = `fill="none" stroke="#fff7e8" stroke-opacity=".32" stroke-linecap="round"`;
  switch (type) {
    case "glasses":
    case "round-glasses": {
      const round = type === "round-glasses";
      return `<g fill="${color}" fill-opacity=".035" stroke="${color}" stroke-width="2.2"><rect x="72" y="94" width="25" height="25" rx="${round ? 12.5 : 8}"/><rect x="103" y="94" width="25" height="25" rx="${round ? 12.5 : 8}"/><path d="M97 102Q100 100 103 102M72 102L63 99M128 102L137 99" fill="none"/><path d="M77 99L81 97M108 99L112 97" stroke="#fff" stroke-opacity=".58" stroke-width="1.5" stroke-linecap="round"/></g>`;
    }
    case "headphones":
      return `<path d="M47 105V91C47 25 153 25 153 91V105" fill="none" stroke="${color}" stroke-width="6.5"/><path d="M48 83C51 32 149 32 152 83" ${stitch} stroke-width="1.5"/><rect x="41" y="92" width="15" height="34" rx="7.5" fill="${color}"/><rect x="144" y="92" width="15" height="34" rx="7.5" fill="${color}"/><path d="M46 99V119M149 99V119" ${stitch} stroke-width="2"/><path d="M151 121Q150 138 126 137" fill="none" stroke="${color}" stroke-width="2.5"/><rect x="119" y="134" width="11" height="6" rx="3" fill="${color}"/>`;
    case "cap":
      return `<g transform="rotate(-9 100 60)"><path d="M61 66C58 29 131 24 139 62Q109 74 61 66" fill="${color}"/><path d="M62 63Q104 55 142 62Q158 65 145 71Q105 76 62 69Z" fill="${color}"/><path d="M99 32Q117 39 117 59M70 65Q104 61 140 65" ${stitch} stroke-width="1.2"/><ellipse cx="99" cy="32" rx="4" ry="2.5" fill="${color}"/><path d="M83 47l5 6 7-9" ${stitch} stroke-width="2"/></g>`;
    case "beanie":
      return `<path d="M61 62C58 13 137 13 139 62Z" fill="${color}"/><path d="M74 54Q69 26 87 25M89 54Q85 23 98 23M105 54Q107 23 114 28M122 55Q129 36 123 32" ${stitch} stroke-width="1.6"/><rect x="58" y="54" width="84" height="17" rx="7" fill="${color}"/><path d="M64 59V66M71 58V67M78 58V67M85 58V67M92 58V67M99 58V67M106 58V67M113 58V67M120 58V67M127 58V67M134 59V66" ${stitch} stroke-width="1.3"/><circle cx="101" cy="22" r="9" fill="${color}"/><rect x="117" y="58" width="12" height="10" rx="2" fill="#f2e8d7"/><path d="M120 63h6" stroke="${color}"/>`;
    case "beret":
      return `<g transform="rotate(-11 100 57)"><path d="M55 54C42 31 107 17 136 36Q163 54 136 62L67 65Z" fill="${color}"/><path d="M66 61Q103 67 137 58" ${stitch} stroke-width="2"/><path d="M102 30l2-8" stroke="${color}" stroke-width="4" stroke-linecap="round"/><path d="M61 48Q72 32 99 31" ${stitch} stroke-width="1.2"/></g>`;
    case "bowtie":
      return `<path d="M95 152L79 144Q74 143 75 150L76 163Q77 167 82 164L96 157M104 152L120 144Q126 142 125 150L124 163Q123 167 118 164L104 157" fill="${color}"/><path d="M81 150l13 4-12 6M119 150l-13 4 12 6" ${stitch} stroke-width="1.2"/><rect x="95" y="149" width="10" height="12" rx="4" fill="${color}"/><path d="M98 152v6" ${stitch} stroke-width="1.2"/>`;
    case "scarf":
      return `<path d="M64 150Q102 165 139 148L137 160Q102 177 64 162Z" fill="${color}"/><path d="M122 160Q130 175 126 187L141 184Q142 173 134 157Z" fill="${color}"/><path d="M70 156Q101 169 130 156M130 173l8-2M129 179l11-2M129 184l1 4M134 183v4M139 182v4" ${stitch} stroke-width="1.4"/>`;
    default:
      return "";
  }
}

export function poseAttributes(
  p: Pose,
): Record<string, Record<string, string>> {
  return {
    lift: { transform: `translate(${n(p.x)} ${n(p.y)})` },
    turn: { transform: `rotate(${n(p.rotate)} 100 150)` },
    squash: {
      transform: `translate(100 150) scale(${n(p.sx)} ${n(p.sy)}) translate(-100 -150)`,
    },
    face: {
      transform: `translate(${n(p.gazeX)} ${n(p.gazeY)}) rotate(${n(p.faceRotate)} 100 110)`,
    },
    headwear: {
      transform: `translate(0 ${n(p.headY)}) rotate(${n(p.headRotate)} 100 65)`,
    },
    neckwear: { transform: `rotate(${n(p.neckRotate)} 100 153)` },
    mouth: {
      transform: `translate(100 125) scale(1 ${n(p.mouth)}) translate(-100 -125)`,
    },
    "left-eye": {
      transform: `translate(87 106) rotate(${n(p.leftTilt)}) scale(${n(p.eyeWidth)} ${n(p.leftOpen)})`,
      opacity: String(n(1 - p.happy)),
    },
    "right-eye": {
      transform: `translate(113 106) rotate(${n(p.rightTilt)}) scale(${n(p.eyeWidth)} ${n(p.rightOpen)})`,
      opacity: String(n(1 - p.happy)),
    },
    happy: { opacity: String(n(p.happy)) },
    thoughts: { opacity: String(n(p.thought)) },
    dot0: { transform: `translate(0 ${n(p.dot0)})` },
    dot1: { transform: `translate(0 ${n(p.dot1)})` },
    dot2: { transform: `translate(0 ${n(p.dot2)})` },
    question: { opacity: String(n(p.question)) },
    attention: { opacity: String(n(p.attention)) },
  };
}

// Optical centers and crop widths in the original SVG coordinates. A full
// cushion needs more side space than a bloom with its scalloped edges.
const portraitBodies = {
  pebble:  { x: 100, y: 110, width: 121 },
  bean:    { x: 101, y: 110, width: 140 },
  cushion: { x: 101, y: 111, width: 129 },
  pear:    { x: 100, y: 112, width: 122 },
  cloud:   { x: 100, y: 111, width: 140 },
  bloom:   { x: 100, y: 112, width: 128 },
} satisfies Record<Shape, { x: number; y: number; width: number }>;

// Include the edges that can reach a circular mask, e.g. the tip of a
// tilted brim and the lower outside corner of a scarf.
const headwearBounds = {
  none: { minWidth: 0, edges: [] },
  cap: { minWidth: 132, edges: [[95, 29], [149, 55], [63, 51]] },
  beanie: { minWidth: 0, edges: [[101, 13], [58, 55], [142, 55], [75, 32], [125, 32]] },
  beret: { minWidth: 140, edges: [[97, 19], [57, 48], [136, 29], [148, 46]] },
  headphones: { minWidth: 134, edges: [[100, 38], [41, 97], [159, 97], [45, 81], [155, 81]] },
};
const neckwearBounds = {
  none: [],
  bowtie: [[76, 166], [124, 166]],
  scarf: [[64, 162], [129, 189], [141, 186]],
};
type PortraitFrame = "card" | "circle" | "square";

function portraitViewBox(
  agent: AgentDefinition,
  { head, face, neck }: AgentDefinition["wardrobe"],
  frame: PortraitFrame,
  state: AgentState,
) {
  const body = portraitBodies[shapes[agent.shape]];
  const hat = headwearBounds[head];
  const outline = [...contours[agent.shape], ...hat.edges, ...neckwearBounds[neck]];
  const top = Math.min(...outline.map(([, y]) => y));
  const bottom = Math.max(...outline.map(([, y]) => y));
  // Balance the visible body with the full outfit. Glasses sit inside the
  // silhouette, while a scarf needs room below and to the right.
  const focus = body.y - (face === "none" ? 0 : 1);
  const middle = (top + bottom) / 2;
  const opticalY =
    head === "none" && neck === "none" ? focus : middle * 0.8 + focus * 0.2;

  if (frame === "circle") {
    let cx = body.x;
    let cy = opticalY;
    if (neck === "scarf") {
      cx += 2;
      cy = middle + (head === "none" ? 1 : 3);
    } else if (head === "beanie") {
      cy = middle + 1;
    }
    if (state === "thinking") {
      // Leave room for the moving thought dots above the face.
      cx += 5;
      cy -= 7;
      outline.push([158, 34]);
    }
    const radius =
      Math.max(...outline.map(([x, y]) => Math.hypot(x - cx, y - cy))) + 7;
    return [cx - radius, cy - radius, 2 * radius, 2 * radius].map(n).join(" ");
  }

  // Keep clearance through a nod or tilt, even for a tall hat plus scarf.
  const padding = 8;
  const width = Math.max(body.width, hat.minWidth);
  const height = Math.max(
    bottom - top + 2 * padding,
    width / (frame === "card" ? 0.83 : 1),
  );
  const cy = Math.max(
    bottom + padding - height / 2,
    Math.min(top - padding + height / 2, opticalY),
  );
  return [body.x - width / 2, cy - height / 2, width, height].map(n).join(" ");
}

export type SvgOptions = {
  agent?: AgentId;
  accessory?: Accessory;
  state?: AgentState;
  id?: string;
  tactile?: boolean;
  animated?: boolean;
  config?: CharacterConfig;
  detail?: "full" | "compact";
  /** True retains the default card crop. Omit for the full Studio canvas. */
  fitPortrait?: boolean | PortraitFrame;
};
export function characterSvg({
  agent: id = "pip",
  accessory,
  state = "idle",
  id: rawId = "interactly-agent",
  tactile,
  animated = false,
  config,
  detail = "full",
  fitPortrait = false,
}: SvgOptions = {}) {
  const agent = resolveCharacter(id, config);
  const textured =
    (tactile ?? agent.material === "felt") && detail === "full";
  const uid = rawId.replace(/[^a-zA-Z0-9_-]/g, "") || "interactly-agent";
  const shape = bodyPath(agent.shape);
  const fur = textured ? fibers(agent) : { edge: "", light: "", dark: "" };
  const wardrobe = accessory
    ? wardrobeFor(accessory)
    : (config ?? configFor(id)).wardrobe;
  const attrs = poseAttributes(
    getPose(state, 0, agent.seed, true, agent.personality),
  );
  const group = (part: string, content: string) =>
    `<g data-part="${part}" id="${uid}-${part}" ${Object.entries(
      attrs[part] ?? {},
    )
      .map(([key, value]) => `${key}="${value}"`)
      .join(" ")}>${content}</g>`;
  const eyes = (part: string) =>
    group(
      part,
      `<rect x="-5.6" y="-10.4" width="11.2" height="20.8" rx="5.6" fill="url(#${uid}-eye)"/>${detail === "full" ? '<ellipse cx="-1.5" cy="-5" rx="1.3" ry="1.9" fill="#fff" opacity=".68"/>' : ""}`,
    );
  const face = group(
    "face",
    eyes("left-eye") +
      eyes("right-eye") +
      group(
        "happy",
        '<path d="M80 106Q87 95 94 106M106 106Q113 95 120 106" fill="none" stroke="#262534" stroke-width="4" stroke-linecap="round"/>',
      ) +
      group(
        "mouth",
        '<path d="M97 124Q100 127 103 124" fill="none" stroke="#262534" stroke-opacity=".6" stroke-width="1.5" stroke-linecap="round"/>',
      ),
  );
  const body = `<g data-part="body">${textured ? `<path d="${fur.edge}" fill="none" stroke="${agent.color}" stroke-opacity=".72" stroke-width=".75" stroke-linecap="round"/>` : ""}<path data-silhouette="" color="${agent.dark}" d="${shape}" fill="url(#${uid}-felt)"/><path d="${shape}" fill="url(#${uid}-shade)"/>${textured ? `<g clip-path="url(#${uid}-clip)" fill="none" stroke-linecap="round"><path d="${fur.dark}" stroke="${agent.dark}" stroke-opacity=".15" stroke-width=".45"/><path d="${fur.light}" stroke="${agent.light}" stroke-opacity=".38" stroke-width=".5"/></g>` : ""}</g>`;
  const cues =
    group(
      "thoughts",
      [0, 1, 2]
        .map((i) =>
          group(
            `dot${i}`,
            `<circle cx="${132 + i * 11}" cy="39" r="${2.8 + i * 0.35}" fill="${agent.accent}"/>`,
          ),
        )
        .join(""),
    ) +
    group(
      "question",
      `<path d="M153 47C151 36 167 34 168 43C168 49 160 49 160 55M160 62h.01" fill="none" stroke="${agent.accent}" stroke-width="3" stroke-linecap="round"/>`,
    ) +
    group(
      "attention",
      `<circle cx="156" cy="48" r="10" fill="${agent.accent}"/><path d="M156 43V49M156 53h.01" fill="none" stroke="${agent.light}" stroke-width="2.5" stroke-linecap="round"/>`,
    );
  const frame = fitPortrait
    ? `viewBox="${portraitViewBox(agent, wardrobe, fitPortrait === true ? "card" : fitPortrait, state)}" preserveAspectRatio="xMidYMid meet"`
    : 'viewBox="0 0 200 210"';
  let svg = `<svg xmlns="http://www.w3.org/2000/svg" width="220" height="220" ${frame} id="${uid}" fill="none" role="img" aria-labelledby="${uid}-title"><title id="${uid}-title">${escape(agent.name)} — ${escape(stateDetails[state].label)}</title><defs><radialGradient data-felt="" color="${agent.color}" id="${uid}-felt" cx="31%" cy="22%" r="88%"><stop stop-color="${agent.light}"/><stop offset=".6" stop-color="${agent.color}"/><stop offset="1" stop-color="${agent.dark}"/></radialGradient><radialGradient id="${uid}-shade" cx="38%" cy="30%" r="74%"><stop offset=".63" stop-color="${agent.dark}" stop-opacity="0"/><stop offset="1" stop-color="${agent.dark}" stop-opacity=".16"/></radialGradient><linearGradient id="${uid}-eye" x2="0" y2="1"><stop stop-color="#3b3545"/><stop offset="1" stop-color="#242130"/></linearGradient><clipPath id="${uid}-clip"><path d="${shape}"/></clipPath></defs>${group("lift", group("turn", group("squash", body + face + group("facewear", accessoryMarkup(wardrobe.face, agent.accent)) + group("headwear", accessoryMarkup(wardrobe.head, agent.accent)) + group("neckwear", accessoryMarkup(wardrobe.neck, agent.accent)) + cues)))}</svg>`;
  if (animated)
    svg = addAnimation(svg, state, agent.seed, uid, agent.personality);
  return svg;
}

// CSS transforms support compound translate/rotate/scale consistently in standalone
// SVG images. Sampling the live rig also avoids a separate export-only motion system.
function addAnimation(
  svg: string,
  state: AgentState,
  seed: number,
  uid: string,
  personality: Personality,
) {
  const duration =
    state === "done"
      ? 3.8
      : state === "blinking"
        ? 3.8
        : state === "waiting"
          ? 7.3
          : 8.2;
  const count = Math.ceil(duration * 24);
  const once = state === "done" || state === "blocked";
  const start = getPose(state, 0, seed, false, personality);
  const frames = Array.from({ length: count + 1 }, (_, i) => {
    const time = (i * duration) / count;
    const pose = getPose(state, time, seed, false, personality);
    return poseAttributes(
      once ? pose : blendPose(pose, start, (time - duration + 0.35) / 0.35),
    );
  });
  const transforms = (value: string) =>
    value
      .replace(/translate\(([-\d.]+) ([-\d.]+)\)/g, "translate($1px, $2px)")
      .replace(
        /rotate\(([-\d.]+) ([-\d.]+) ([-\d.]+)\)/g,
        (_, angle, x, y) =>
          `translate(${x}px, ${y}px) rotate(${angle}deg) translate(${-Number(x)}px, ${-Number(y)}px)`,
      )
      .replace(/rotate\(([-\d.]+)\)/g, "rotate($1deg)")
      .replace(/scale\(([-\d.]+) ([-\d.]+)\)/g, "scale($1, $2)");
  let css = "";
  for (const part of Object.keys(frames[0])) {
    const selector = `[id="${uid}"] [data-part="${part}"]`;
    const name = `agent-${uid}-motion-${part}`;
    css += `${selector}{transform-origin:0 0;animation:${name} ${duration}s linear ${once ? "1" : "infinite"} both}`;
    css += `@keyframes ${name}{${frames
      .map(
        (frame, i) =>
          `${n((i * 100) / count)}%{${Object.entries(frame[part])
            .map(
              ([attr, value]) =>
                `${attr}:${attr === "transform" ? transforms(value) : value}`,
            )
            .join(";")}}`,
      )
      .join("")}}`;
  }
  css += `@media(prefers-reduced-motion:reduce){[id="${uid}"] [data-part]{animation:none!important}}`;
  return svg.replace("</defs>", `</defs><style>${css}</style>`);
}
