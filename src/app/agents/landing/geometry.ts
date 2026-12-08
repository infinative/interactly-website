/** Measured from the reference's public landing-page bundle, December 2026. */
export const clamp = (n: number) => Math.min(1, Math.max(0, n));
export const smooth = (n: number) => {
  const p = clamp(n);
  return p * p * (3 - 2 * p);
};
export const smoother = (n: number) => {
  const p = clamp(n);
  return p * p * p * (p * (p * 6 - 15) + 10);
};
const random = (n: number) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};
const wide = [
  [0.0717, 0.1257, 0.1426, 1],
  [0.8211, 0.167, 0.1296, 0.95],
  [0.6424, 0.2278, 0.0942, 0.8],
  [0.3283, 0.2346, 0.0824, 0.8],
  [0.484, 0.2828, 0.0589, 0.4],
  [0.9347, 0.4411, 0.1296, 1],
  [0.1235, 0.4997, 0.1154, 0.8],
  [0.2215, 0.7133, 0.0933, 0.8],
  [0.7097, 0.6811, 0.0942, 0.8],
  [0.434, 0.725, 0.0589, 0.4],
  [0.8343, 0.7614, 0.1296, 0.95],
  [0.5672, 0.7779, 0.0824, 0.6],
  [0.3503, 0.827, 0.0896, 0.6],
  [0.0503, 0.8981, 0.1296, 1],
  [0.6815, 0.9414, 0.1296, 1],
  [0.3017, 0.6741, 0.0589, 0.4],
];
const narrow = [
  [0.1103, 0.1256, 0.0829, 1],
  [0.85, 0.1552, 0.0758, 0.95],
  [0.6423, 0.2186, 0.0557, 0.8],
  [0.3282, 0.2352, 0.0486, 0.8],
  [1.02, 0.4194, 0.0758, 1],
  [-0.02, 0.5006, 0.0675, 0.8],
  [0.2205, 0.7239, 0.0545, 0.8],
  [0.9372, 0.7506, 0.0841, 0.95],
  [0.35, 0.8299, 0.0533, 0.6],
  [0.641, 0.817, 0.0509, 0.6],
  [0.0654, 0.8749, 0.0818, 1],
  [0.8051, 0.9188, 0.0794, 1],
  [0.4833, 0.2938, 0.0355, 0.3],
  [0.8731, 0.282, 0.0427, 0.4],
  [0.6038, 0.7103, 0.0344, 0.4],
  [0.4372, 0.731, 0.0355, 0.4],
];
export function heroMetrics(width: number, height: number) {
  const compact = Math.min(width, height) < 560 || width < 640;
  const count = width < 1280 || compact ? 14 : 16;
  const gutter = width >= 1280 ? 64 : width >= 600 ? 24 : 16;
  const size = (radius: number) =>
    Math.max(44, Math.min(compact ? 66 : 82, radius * 0.27));
  const fit = (radius: number) =>
    (width / 2 - gutter - (size(radius) * 0.83) / 2) / 1.045;
  const radius = Math.min(
    compact ? fit(fit(width / 2)) : Math.min(width, height) * 0.345,
    Math.max(height / 2 - 120, 150),
  );
  const cardSize = size(radius);
  // The short landscape stage is wider than it is tall. Keep the top and
  // bottom cards inside it through breathing and pointer magnification.
  const verticalRadius = Math.min(radius, Math.max(0, height / 2 - cardSize * 0.6 - 4) / 1.045);
  return { compact, count, radius, verticalRadius, size: cardSize };
}
export function heroCard(
  index: number,
  width: number,
  height: number,
  seconds: number,
  progress: number,
) {
  const { compact, count, radius, verticalRadius, size } = heroMetrics(width, height);
  const a = (index / count) * Math.PI * 2 - Math.PI / 2 + seconds * 0.085;
  const breath =
    1 + 0.035 * Math.sin(seconds * 1.35) + 0.01 * Math.sin(seconds * 0.45);
  const rx = width / 2 + Math.cos(a) * radius * breath,
    ry = height / 2 + Math.sin(a) * verticalRadius * breath;
  const target = (compact ? narrow : wide)[index];
  const seed = random(index + 100),
    targetSize = Math.round(
      target[2] * (compact ? height : Math.min(height, width / 1.6)),
    );
  const start = (0.03 + 0.3 * seed) * 0.35;
  const melt = smooth(
    (Math.min(1, progress / (compact ? 0.28 : 0.4)) - start) / (1 - start),
  );
  const fly = smoother((progress - 0.42) / 0.3),
    spread = (1 + 2.6 * fly * fly) * (0.92 + 0.08 * fly);
  const tx = width / 2 + (target[0] * width - width / 2) * spread;
  const ty =
    height / 2 +
    (Math.max((compact ? 56 : 100) + targetSize / 2, target[1] * height) -
      height / 2) *
      spread;
  const x = rx + (tx - rx) * melt,
    y =
      ry +
      (ty - ry) * melt +
      Math.sin(seconds * 0.6 + seed * Math.PI * 2) * 4 * melt * (1 - fly);
  let opacity = 1 + (target[3] - 1) * melt;
  if (compact) {
    const copy =
      smooth((progress - 0.26) / 0.08) * (1 - smooth((progress - 0.57) / 0.09));
    opacity *=
      1 -
      0.72 *
        clamp(1 - Math.hypot((x - width / 2) / 190, (y - height / 2) / 175)) *
        copy;
  }
  return {
    x,
    y,
    size: Math.max(18, size + (targetSize * (1 + fly * 1.2) - size) * melt),
    opacity,
    count,
  };
}
export function phoneState(progress: number) {
  if (progress >= 0.6)
    return {
      app: 3,
      revealed: 4,
      notifications: Math.min(
        4,
        Math.floor(clamp((progress - 0.64) / 0.31) * 5),
      ),
    };
  const p = clamp(progress / 0.6) * 3,
    app = Math.min(2, Math.floor(p));
  return {
    app,
    revealed: Math.max(1, Math.min(4, Math.floor((p - app - 0.1) / 0.16) + 1)),
    notifications: 0,
  };
}
export function computerState(progress: number, compact: boolean) {
  const memory = progress >= 0.5,
    p = memory ? (progress - 0.5) * 2 : progress * 2;
  return {
    memory,
    files: !memory && p >= (compact ? 0.52 : 0.35),
    browser: !memory && p >= 0.7,
    terminal: memory && p >= (compact ? 0.37 : 0.2),
    notes: memory && p >= 0.56,
    replied: progress > 0.175,
    replied2: progress > 0.6,
  };
}
export const orbitNodes = [
  { tool: "pulse", agent: "tess", seq: 5, x: -150, y: -8 },
  { tool: "twilio", agent: "arlo", seq: 4, x: -102, y: -112 },
  { tool: "eclinicalworks", agent: "nell", seq: 3, x: 0, y: -150 },
  { tool: "athena", agent: "juno", seq: 2, x: 102, y: -112 },
  { tool: "epic", agent: "remy", seq: 1, x: 150, y: -8 },
  { tool: "salesforce", agent: "otto", seq: 0, x: 105, y: 95 },
  { tool: "availity", agent: "lux", seq: 6, x: -102, y: 95 },
  { tool: "more", agent: "fern", seq: 7, x: 0, y: 142 },
] as const;
export const toolOrder = [
  "salesforce",
  "epic",
  "athena",
  "eclinicalworks",
  "twilio",
  "pulse",
  "availity",
];
export const teamRequests = [
  { dot: 3, text: "check tomorrow’s visits", at: "9:41" },
  { dot: 5, text: "prepare the handoff", at: "9:44" },
  { dot: 6, text: "request the missing form", at: "9:48" },
  { dot: 1, text: "send the follow-up", at: "9:53" },
] as const;
const polarNodes = orbitNodes.map(({ x, y }) => ({
  radius: Math.hypot(x, y),
  angle: Math.atan2(y, x),
}));
export const teamPositions = (rotation: number) =>
  polarNodes.map(({ radius, angle }) => ({
    x: radius * Math.cos(angle + rotation),
    y: radius * Math.sin(angle + rotation),
  }));
/** A full, reversible handoff follows the angular order of the agents. */
export function teamHandoff(progress: number) {
  const sweep = clamp((progress - 0.06) / 0.9);
  if (sweep <= 0.02) return { receiving: -1, request: -1, linked: false };
  const angle = polarNodes[2].angle + sweep * Math.PI * 2;
  let receiving = -1,
    request = -1;
  polarNodes.forEach((node, i) => {
    const delta = Math.abs(
      Math.atan2(Math.sin(node.angle - angle), Math.cos(node.angle - angle)),
    );
    if (delta < 0.15) receiving = i;
    if (request < 0 && delta <= 0.68)
      request = teamRequests.findIndex((item) => item.dot === i);
  });
  return { receiving, request, linked: sweep > 0.99 };
}
/** Find the nearest clear space on the request's radial line, outside all characters. */
export function teamRequestPosition(
  dot: number,
  rotation: number,
  halfWidth: number,
  halfHeight: number,
  positions = teamPositions(rotation),
) {
  const angle = polarNodes[dot].angle + rotation;
  const dx = Math.cos(angle),
    dy = Math.sin(angle);
  const collides = (radius: number) =>
    positions.some((position) => {
      const x = Math.max(Math.abs(position.x - radius * dx) - halfWidth, 0);
      const y = Math.max(Math.abs(position.y - radius * dy) - halfHeight, 0);
      return x * x + y * y < 43 * 43;
    });
  let radius = 130;
  const limit = Math.max(320, Math.hypot(halfWidth, halfHeight) + 195);
  while (radius < limit && collides(radius)) radius += 1;
  while (radius > 131 && !collides(radius - 0.25)) radius -= 0.25;
  return { x: radius * dx, y: radius * dy };
}
export function orbitState(progress: number) {
  const sequence = (progress - 0.025) / 0.435;
  const revealed = sequence < 0 ? -1 : Math.min(Math.floor(sequence * 8), 8);
  return {
    revealed,
    team: progress > 0.46,
    tool:
      progress <= 0.46 && revealed >= 0 && revealed < 7
        ? toolOrder[revealed]
        : null,
  };
}
