import {
  motionTokens,
  stateDetails,
  type AgentState,
  type Personality,
} from "./model";
import { blendPose, getPose } from "./motion";
import { poseAttributes } from "./svg";

export type RigOptions = {
  state: AgentState;
  playing: boolean;
  speed: number;
  reducedMotion: boolean;
};

/** One SVG rig. Animation pauses offscreen/in background and cleans up on unmount. */
export function mountAgentRig(
  element: HTMLElement,
  seed: number,
  name: string,
  personality: Personality = "curious",
) {
  const parts = new Map(
    Array.from(element.querySelectorAll<SVGGElement>("[data-part]")).map(
      (node) => [node.dataset.part!, node],
    ),
  );
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  let options: RigOptions = {
    state: "idle",
    playing: true,
    speed: 1,
    reducedMotion: false,
  };
  let visible = true,
    frame = 0,
    elapsed = 0,
    previous = 0,
    transition = 1;
  let pose = getPose("idle", 0, seed, true, personality),
    from = pose;
  let heldPose: typeof pose | null = null;
  let pointer: { x: number; y: number } | null = null;
  const reduced = () => media.matches || options.reducedMotion;
  const moving = () =>
    options.playing && visible && !document.hidden && !reduced();

  const gaze = { x: 0, y: 0 };
  function paint(dt = 1 / 60) {
    const target = getPose(
      options.state,
      elapsed,
      seed,
      reduced(),
      personality,
    );
    if (
      options.playing &&
      !reduced() &&
      (options.state === "idle" || options.state === "waiting")
    ) {
      const blend = 1 - Math.exp(-dt / motionTokens.pointerEase);
      gaze.x += ((pointer?.x ?? target.gazeX) - gaze.x) * blend;
      gaze.y += ((pointer?.y ?? target.gazeY) - gaze.y) * blend;
      target.gazeX = gaze.x;
      target.gazeY = gaze.y;
    }
    pose = reduced()
      ? target
      : !options.playing && heldPose
        ? heldPose
        : blendPose(from, target, transition);
    for (const [part, attrs] of Object.entries(poseAttributes(pose))) {
      const node = parts.get(part);
      if (node)
        for (const [key, value] of Object.entries(attrs))
          node.setAttribute(key, value);
    }
  }
  function tick(now: number) {
    frame = 0;
    if (!moving()) {
      previous = 0;
      return;
    }
    const dt = previous ? Math.min((now - previous) / 1000, 0.06) : 0;
    previous = now;
    elapsed += dt * options.speed;
    transition = Math.min(1, transition + dt / motionTokens.transition);
    paint(dt);
    frame = requestAnimationFrame(tick);
  }
  function schedule() {
    cancelAnimationFrame(frame);
    frame = 0;
    previous = 0;
    paint();
    if (moving()) frame = requestAnimationFrame(tick);
  }
  const observer = new IntersectionObserver(
    (entries) => {
      visible = entries[0].isIntersecting;
      schedule();
    },
    { rootMargin: "60px" },
  );
  observer.observe(element);
  const onPointer = (event: PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    const bounds = element.getBoundingClientRect();
    pointer = {
      x: Math.max(
        -3,
        Math.min(3, ((event.clientX - bounds.left) / bounds.width - 0.5) * 6),
      ),
      y: Math.max(
        -2,
        Math.min(2, ((event.clientY - bounds.top) / bounds.height - 0.5) * 4),
      ),
    };
  };
  const onLeave = () => {
    pointer = null;
  };
  media.addEventListener("change", schedule);
  document.addEventListener("visibilitychange", schedule);
  element.addEventListener("pointermove", onPointer);
  element.addEventListener("pointerleave", onLeave);
  schedule();
  return {
    update(next: RigOptions) {
      const stateChanged = next.state !== options.state;
      if (!next.playing && options.playing) heldPose = { ...pose };
      if (next.playing || stateChanged) heldPose = null;
      if (stateChanged) {
        from = { ...pose };
        elapsed = 0;
        transition = 0;
      }
      options = {
        ...next,
        speed: Math.max(
          motionTokens.minSpeed,
          Math.min(
            motionTokens.maxSpeed,
            Number.isFinite(next.speed) ? next.speed : 1,
          ),
        ),
      };
      if (!options.playing && stateChanged) transition = 1;
      const title = element.querySelector("title");
      if (title)
        title.textContent = `${name} — ${stateDetails[options.state].label}`;
      schedule();
    },
    destroy() {
      cancelAnimationFrame(frame);
      observer.disconnect();
      media.removeEventListener("change", schedule);
      document.removeEventListener("visibilitychange", schedule);
      element.removeEventListener("pointermove", onPointer);
      element.removeEventListener("pointerleave", onLeave);
    },
  };
}
