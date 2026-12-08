import { motionTokens, type AgentState, type Personality } from "./model";

export type Pose = {
  x: number;
  y: number;
  rotate: number;
  sx: number;
  sy: number;
  gazeX: number;
  gazeY: number;
  faceRotate: number;
  eyeWidth: number;
  leftOpen: number;
  rightOpen: number;
  leftTilt: number;
  rightTilt: number;
  headRotate: number;
  headY: number;
  neckRotate: number;
  happy: number;
  mouth: number;
  thought: number;
  dot0: number;
  dot1: number;
  dot2: number;
  question: number;
  attention: number;
};
const tau = Math.PI * 2;
const clamp = (n: number, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, n));
const smooth = (n: number) => {
  const x = clamp(n);
  return x * x * (3 - 2 * x);
};
const wave = (t: number, period: number, phase = 0) =>
  Math.sin((t * tau) / period + phase);
const random = (n: number) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};
const gesture = (t: number, keys: readonly (readonly [number, number])[]) => {
  for (let i = 1; i < keys.length; i++) {
    if (t <= keys[i][0]) {
      const [a, av] = keys[i - 1],
        [b, bv] = keys[i];
      return av + (bv - av) * smooth((t - a) / (b - a));
    }
  }
  return keys[keys.length - 1][1];
};
export const motionProfiles = {
  curious: {
    tempo: 1,
    breath: 4.8,
    energy: 0.85,
    tilt: -1,
    gaze: 1.1,
    lag: 1,
    description: "Eyes first. A questioning lean, then a small, decisive nod.",
  },
  precise: {
    tempo: 1.12,
    breath: 5.4,
    energy: 0.55,
    tilt: 1,
    gaze: 0.85,
    lag: 0.65,
    description: "Neat glances and compact, deliberate double nods.",
  },
  gentle: {
    tempo: 0.78,
    breath: 6.4,
    energy: 0.55,
    tilt: -1,
    gaze: 0.7,
    lag: 1.15,
    description:
      "Unhurried turns, longer holds and a quiet, reassuring settle.",
  },
  lively: {
    tempo: 1.1,
    breath: 4.4,
    energy: 1.15,
    tilt: 1,
    gaze: 1.1,
    lag: 1.3,
    description: "A buoyant lift, a quick follow-through, then a proper rest.",
  },
} as const;

// Close quickly, reopen softly. Blink width expands slightly as the lid closes.
function closure(t: number, start: number) {
  const p = t - start;
  const close = motionTokens.blinkClose,
    open = motionTokens.blinkOpen;
  if (p < 0 || p > close + open) return 0;
  return p < close ? smooth(p / close) : 1 - smooth((p - close) / open);
}
function blink(t: number, seed: number, period = 4.7) {
  const cycle = Math.floor(t / period);
  let value = 0;
  for (let c = cycle - 1; c <= cycle; c++) {
    const start = c * period + 1.2 + random(seed + c) * (period - 1.9);
    value = Math.max(value, closure(t, start));
    if (random(seed + c + 50) > 0.78)
      value = Math.max(value, closure(t, start + 0.29));
  }
  return 1 - 0.95 * value;
}

/** Pure shared choreography for the live component, stills and animated exports. */
export function getPose(
  state: AgentState,
  time: number,
  seed = 0,
  reduced = false,
  personality: Personality = "curious",
): Pose {
  const profile = motionProfiles[personality];
  const t = reduced ? 0 : Math.max(0, Number.isFinite(time) ? time : 0);
  const q = t * profile.tempo;
  const e = profile.energy,
    direction = profile.tilt;
  const p: Pose = {
    x: 0,
    y: 0,
    rotate: 0,
    sx: 1,
    sy: 1,
    gazeX: 0,
    gazeY: 0,
    faceRotate: 0,
    eyeWidth: 1,
    leftOpen: 1,
    rightOpen: 1,
    leftTilt: 0,
    rightTilt: 0,
    headRotate: 0,
    headY: 0,
    neckRotate: 0,
    happy: 0,
    mouth: 1,
    thought: 0,
    dot0: 0,
    dot1: 0,
    dot2: 0,
    question: 0,
    attention: 0,
  };
  if (!reduced) {
    const breath = wave(t, profile.breath, seed * 0.1);
    p.sy = 1 + 0.009 * breath;
    p.sx = 1 - 0.006 * breath;
    p.y = -0.45 * breath;
    const cycle = q % 8.2;
    const look = gesture(cycle, [
      [0, 0],
      [2.1, 0],
      [2.3, 1],
      [3.7, 1],
      [4, 0],
      [8.2, 0],
    ]);
    const turn = gesture(cycle, [
      [0, 0],
      [2.3, 0],
      [2.9, 1],
      [3.7, 1],
      [4.5, 0],
      [8.2, 0],
    ]);
    p.gazeX = look * direction * 2.4 * profile.gaze;
    p.gazeY = -look * 0.7;
    p.rotate = turn * direction * 2.8 * e;
    p.headRotate = -1.3 * wave(q - 0.12, 8.2) * turn;
    p.leftOpen = p.rightOpen = blink(t, seed);
  }
  switch (state) {
    case "blinking": {
      const shut = reduced
        ? 0.6
        : Math.max(closure(t % 3.8, 0.7), closure(t % 3.8, 1.04) * 0.88);
      p.leftOpen = 1 - 0.95 * shut;
      p.rightOpen = 1 - 0.93 * shut;
      p.eyeWidth = 1 + 0.1 * shut;
      p.gazeX = p.gazeY = 0;
      p.sy -= 0.006 * shut;
      break;
    }
    case "thinking": {
      const cycle = q % 6.4;
      const ponder = reduced
        ? 1
        : gesture(cycle, [
            [0, 0],
            [0.2, 0],
            [0.75, 1],
            [3.4, 1],
            [3.85, 0.2],
            [4.4, 0.45],
            [5.8, 0.45],
            [6.4, 0],
          ]);
      const look = reduced
        ? 1
        : gesture(cycle, [
            [0, 0],
            [0.16, 1],
            [3.2, 1],
            [3.48, 0.1],
            [4.2, 0.6],
            [5.9, 0.6],
            [6.4, 0],
          ]);
      p.rotate = direction * (3 + 5 * ponder) * e;
      p.gazeX = direction * 3 * look;
      p.gazeY = -3.5 * look;
      p.faceRotate = direction * -1.6 * ponder;
      p.leftOpen *= personality === "precise" ? 0.74 : 0.87;
      p.rightOpen *= 0.94;
      p.y -= ponder * 1.8 * e;
      p.thought = 1;
      p.mouth = 0.45;
      if (!reduced) {
        [p.dot0, p.dot1, p.dot2] = [0, 1, 2].map(
          (i) => -2 * Math.max(0, wave(t, 2, -i * 0.85)) ** 3,
        );
        p.headRotate =
          -direction *
          2.2 *
          gesture((cycle + 0.12) % 6.4, [
            [0, 0],
            [0.4, 0],
            [0.9, 1],
            [1.5, 0],
            [6.4, 0],
          ]) *
          profile.lag;
      }
      break;
    }
    case "working": {
      const cycle = q % 4.8;
      // Read, act, act, inspect, rest. Eyes lead each movement by ~160ms.
      const look = reduced
        ? 0.3
        : gesture(cycle, [
            [0, 0],
            [0.16, -1],
            [0.85, -1],
            [1.02, 1],
            [1.75, 1],
            [1.95, -0.5],
            [2.5, -0.5],
            [2.75, 0],
            [4.8, 0],
          ]);
      const turn = reduced
        ? 0.3
        : gesture(cycle, [
            [0, 0],
            [0.32, -1],
            [0.9, -1],
            [1.28, 1],
            [1.85, 1],
            [2.15, -0.5],
            [2.6, -0.5],
            [3.1, 0],
            [4.8, 0],
          ]);
      const nod = reduced
        ? 0
        : gesture(cycle, [
            [0, 0],
            [0.42, 0],
            [0.56, 1],
            [0.82, -0.3],
            [1.04, 0],
            [1.38, 0],
            [1.52, 0.75],
            [1.8, -0.2],
            [2.05, 0],
            [4.8, 0],
          ]);
      p.rotate = (2 + turn * 3.5) * direction * e;
      p.gazeX = look * 3.2 * profile.gaze;
      p.gazeY = 2.5 + nod * 0.6;
      p.y = nod * 2.1 * e;
      if (personality === "lively") p.y -= 2 * Math.max(0, -turn);
      p.sy = 1 - nod * 0.026 * e;
      p.sx = 1 + nod * 0.018 * e;
      p.leftOpen *= 0.79;
      p.rightOpen *= 0.79;
      p.leftTilt = -5;
      p.rightTilt = 5;
      p.mouth = 0.55;
      p.headY = -nod * 1.1 * profile.lag;
      p.headRotate = -turn * 2 * profile.lag;
      p.neckRotate = turn * 3 * profile.lag;
      break;
    }
    case "waiting": {
      const checkIn = reduced
        ? 0
        : gesture(q % 9, [
            [0, 0],
            [4.5, 0],
            [4.85, 1],
            [5.8, 1],
            [6.6, 0],
            [9, 0],
          ]);
      p.rotate = direction * (2.5 + 2 * checkIn) * e;
      p.gazeX = 0.2;
      p.gazeY = -checkIn;
      p.y = reduced ? 0 : -0.3 * wave(t, 7);
      p.sy = reduced ? 1 : 1 + 0.006 * wave(t, 7);
      p.sx = 1;
      p.leftOpen = p.rightOpen = reduced
        ? 0.94
        : 0.94 * blink(t, seed + 8, 7.3);
      p.mouth = 1.2;
      break;
    }
    case "confused": {
      const tilt = reduced
        ? 1
        : gesture(q % 7.2, [
            [0, 0],
            [0.45, 1],
            [2.3, 1],
            [2.9, -0.6],
            [4.2, -0.6],
            [4.9, 0.8],
            [6.6, 0.8],
            [7.2, 0],
          ]);
      p.rotate = 9 * tilt * direction;
      p.gazeX = -direction * 1.7;
      p.gazeY = -1;
      p.leftOpen *= 0.52;
      p.rightOpen *= 1.06;
      p.leftTilt = -12;
      p.rightTilt = 5;
      p.headRotate = -tilt * direction * 2.4;
      p.question = 1;
      p.mouth = 0.1;
      break;
    }
    case "blocked": {
      const shake =
        !reduced && t < 0.85
          ? Math.sin(t * 24) * Math.sin((Math.PI * t) / 0.85)
          : 0;
      p.x = shake * 1.8;
      p.rotate = shake * 3;
      p.gazeX = p.gazeY = 0;
      p.leftOpen *= 0.87;
      p.rightOpen *= 0.87;
      p.leftTilt = 9;
      p.rightTilt = -9;
      p.attention = 1;
      p.mouth = -0.4;
      p.headRotate = -2 * shake;
      break;
    }
    case "done": {
      const lift = reduced
        ? 0
        : gesture(q, [
            [0, 0],
            [0.18, -0.2],
            [0.5, 1],
            [0.78, 0],
            [0.9, -0.13],
            [1.15, 0.08],
            [1.5, 0],
          ]);
      const squash = reduced
        ? 0
        : gesture(q, [
            [0, 0],
            [0.18, 1],
            [0.4, -0.7],
            [0.66, -0.2],
            [0.82, 0.7],
            [1.1, -0.16],
            [1.5, 0],
          ]);
      p.y = -lift * 9 * e;
      p.rotate = lift * 4 * direction;
      p.sx = 1 + squash * 0.045 * e;
      p.sy = 1 - squash * 0.055 * e;
      p.headY = -Math.max(0, lift) * 1.8 * profile.lag;
      p.neckRotate = lift * -5 * direction;
      p.happy = reduced ? 1 : smooth((q - 0.15) / 0.2);
      p.mouth = 1.7;
      p.gazeX = p.gazeY = 0;
      break;
    }
  }
  p.eyeWidth += (1 - Math.min(p.leftOpen, p.rightOpen)) * 0.06;
  return p;
}

export function blendPose(from: Pose, to: Pose, progress: number): Pose {
  if (progress <= 0) return { ...from };
  if (progress >= 1) return { ...to };
  const blend = smooth(progress);
  const result = { ...to };
  for (const key of Object.keys(to) as (keyof Pose)[])
    result[key] = from[key] + (to[key] - from[key]) * blend;
  return result;
}
