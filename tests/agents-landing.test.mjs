import { test, after } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { execFileSync } from "node:child_process";
import { createRequire } from "node:module";
const output = mkdtempSync(join(tmpdir(), "interactly-scroll-"));
try {
  execFileSync(
    process.execPath,
    [
      "node_modules/typescript/bin/tsc",
      "--target",
      "es2020",
      "--module",
      "commonjs",
      "--skipLibCheck",
      "--outDir",
      output,
      "src/app/agents/landing/geometry.ts",
    ],
    { stdio: "pipe" },
  );
} catch (error) {
  rmSync(output, { recursive: true, force: true });
  throw error;
}
after(() => rmSync(output, { recursive: true, force: true }));
const require = createRequire(import.meta.url);
const {
  heroMetrics,
  heroCard,
  phoneState,
  computerState,
  orbitState,
  orbitNodes,
  toolOrder,
  teamRequests,
  teamPositions,
  teamHandoff,
  teamRequestPosition,
} = require(join(output, "geometry.js"));
test("opening ring fits narrow screens through a complete rotation", () => {
  for (const [width, height] of [
    [320, 568],
    [390, 844],
    [320, 164],
    [667, 259],
    [812, 259],
    [600, 800],
    [768, 1024],
    [1280, 720],
    [1440, 900],
  ]) {
    const { count } = heroMetrics(width, height);
    assert.equal(count, width < 1280 ? 14 : 16);
    for (let t = 0; t < 80; t += 0.25)
      for (let i = 0; i < count; i++) {
        const p = heroCard(i, width, height, t, 0);
        assert.ok(p.x - (p.size * 0.83) / 2 >= 0, `${width}px left edge`);
        assert.ok(p.x + (p.size * 0.83) / 2 <= width, `${width}px right edge`);
        assert.ok(p.y - p.size / 2 >= 0, `${height}px top edge`);
        assert.ok(p.y + p.size / 2 <= height, `${height}px bottom edge`);
      }
  }
});
test("scatter remains finite and continuous while scrolling in either direction", () => {
  for (const [w, h] of [
    [320, 568],
    [390, 844],
    [1280, 720],
    [1920, 1080],
  ])
    for (let i = 0; i < heroMetrics(w, h).count; i++) {
      for (let p = 0; p <= 1; p += 0.005) {
        const a = heroCard(i, w, h, 5, p),
          b = heroCard(i, w, h, 5, p + 0.00001);
        for (const n of [a.x, a.y, a.size, a.opacity])
          assert.ok(Number.isFinite(n));
        assert.ok(a.size > 0 && a.opacity >= 0 && a.opacity <= 1);
        assert.ok(
          Math.hypot(a.x - b.x, a.y - b.y) < 2,
          "No discontinuity at scene boundaries",
        );
        assert.deepEqual(
          heroCard(i, w, h, 5, p),
          a,
          "No scroll-direction history",
        );
      }
    }
});
test("phone reveals a whole conversation before moving to the next channel, then stacks notifications", () => {
  assert.equal(phoneState(0).app, 0);
  for (const [start, app] of [
    [0, 0],
    [0.2, 1],
    [0.4, 2],
  ]) {
    assert.equal(phoneState(start + 0.001).app, app);
    assert.equal(phoneState(start + 0.001).revealed, 1);
    assert.equal(phoneState(start + 0.19).revealed, 4);
  }
  assert.equal(phoneState(0.6).app, 3);
  assert.equal(phoneState(0.6).notifications, 0);
  assert.equal(phoneState(1).notifications, 4);
});
test("mobile workspace defers overlays and memory replaces the file phase", () => {
  assert.equal(computerState(0.2, false).files, true);
  assert.equal(computerState(0.2, true).files, false);
  assert.equal(computerState(0.3, true).files, true);
  assert.equal(computerState(0.65, false).terminal, true);
  assert.equal(computerState(0.65, true).terminal, false);
  for (const compact of [false, true]) {
    const end = computerState(1, compact);
    assert.ok(end.memory && end.notes && end.replied2);
    assert.ok(!end.files && !end.browser);
  }
});
test("every integration gets its own interval before morphing into the team", () => {
  assert.equal(orbitState(0).revealed, -1);
  assert.equal(new Set(orbitNodes.map((n) => n.seq)).size, 8);
  for (let i = 0; i < 7; i++)
    assert.equal(
      orbitState(0.025 + ((i + 0.5) / 8) * 0.435).tool,
      toolOrder[i],
    );
  assert.equal(orbitState(0.46).team, false);
  assert.equal(orbitState(0.461).team, true);
  assert.equal(orbitState(1).tool, null);
});
test("handoffs reach every agent and all four requests in either scroll direction", () => {
  const received = new Set(),
    requests = new Set();
  const forward = [];
  for (let step = 0; step <= 1000; step++) {
    const state = teamHandoff(step / 1000);
    forward.push(state);
    if (state.receiving >= 0) received.add(state.receiving);
    if (state.request >= 0) requests.add(state.request);
  }
  assert.equal(received.size, orbitNodes.length);
  assert.equal(requests.size, teamRequests.length);
  assert.equal(forward[0].linked, false);
  assert.equal(forward[1000].linked, true);
  for (let step = 1000; step >= 0; step--)
    assert.deepEqual(teamHandoff(step / 1000), forward[step]);
});
test("compact handoff bubbles stay outside the characters through a full orbit", () => {
  for (let rotation = 0; rotation < Math.PI * 2; rotation += 0.025) {
    const positions = teamPositions(rotation);
    for (const request of teamRequests) {
      const halfWidth = 125,
        halfHeight = 18;
      const bubble = teamRequestPosition(
        request.dot,
        rotation,
        halfWidth,
        halfHeight,
        positions,
      );
      for (const position of positions) {
        const dx = Math.max(Math.abs(position.x - bubble.x) - halfWidth, 0);
        const dy = Math.max(Math.abs(position.y - bubble.y) - halfHeight, 0);
        assert.ok(
          dx * dx + dy * dy >= 43 * 43 - 0.001,
          "Bubble overlaps a character",
        );
      }
    }
  }
});
