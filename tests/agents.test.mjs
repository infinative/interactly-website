import { test, after } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { execFileSync } from "node:child_process";
import { createRequire } from "node:module";

const output = mkdtempSync(join(tmpdir(), "interactly-agents-"));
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
      "src/lib/agents/model.ts",
      "src/lib/agents/motion.ts",
      "src/lib/agents/svg.ts",
    ],
    { cwd: resolve("."), stdio: "pipe" },
  );
} catch (error) {
  rmSync(output, { recursive: true, force: true });
  throw error;
}
after(() => rmSync(output, { recursive: true, force: true }));
const require = createRequire(import.meta.url);
const {
  agents,
  agentStates,
  shapes,
  palettes,
  personalities,
  wardrobeOptions,
  configFor,
  parseCharacterConfig,
} = require(join(output, "model.js"));
const { getPose, blendPose } = require(join(output, "motion.js"));
const { characterSvg, poseAttributes } = require(join(output, "svg.js"));

test("named companions use distinct Studio recipes and framing preserves the original artwork", () => {
  assert.equal(agents.length, 16);
  assert.equal(new Set(agents.map(({id}) => id)).size, agents.length);
  const identities = new Set();
  const silhouettesAndColors = new Set();
  for (const agent of agents) {
    const recipe = configFor(agent.id);
    const options = { id: "identity", detail: "compact" };
    const byName = characterSvg({ agent: agent.id, ...options });
    const imported = parseCharacterConfig(JSON.parse(JSON.stringify(recipe)));
    assert.equal(byName, characterSvg({ config: imported, ...options }));
    identities.add(JSON.stringify([recipe.shape, recipe.palette, recipe.wardrobe]));
    silhouettesAndColors.add(JSON.stringify([recipe.shape, recipe.palette]));
    for (const fitPortrait of ["card", "circle", "square"]) {
      const portrait = characterSvg({ agent: agent.id, ...options, fitPortrait });
      // Only the root viewport may change between a portrait and a Studio export.
      assert.equal(portrait.slice(portrait.indexOf(">")), byName.slice(byName.indexOf(">")));
    }
  }
  assert.equal(identities.size, agents.length);
  assert.equal(silhouettesAndColors.size, agents.length);
  assert.deepEqual(agents.slice(0, 6).map(({id}) => {
    const {shape, palette, seed} = configFor(id);
    return [id, shape, palette, seed];
  }), [
    ["pip", "pebble", "lavender", 12], ["milo", "bean", "sky", 28],
    ["sage", "cushion", "sage", 46], ["cleo", "pear", "peach", 62],
    ["rue", "cloud", "rose", 79], ["sol", "bloom", "honey", 91],
  ]);
});

test("portrait crops balance short bodies and protect the outer edges of accessories", () => {
  function frame(agent, fitPortrait) {
    const svg = characterSvg({ agent, fitPortrait, detail: "compact" });
    const [x, y, width, height] = svg.match(/viewBox="([^"]+)"/)[1].split(" ").map(Number);
    const scale = Math.max(width / (fitPortrait === "card" ? 0.83 : 1), height);
    return (px, py) => [(px - x - width / 2) / scale, (py - y - height / 2) / scale];
  }
  for (const id of ["milo", "fern", "remy"]) {
    // These short silhouettes used to sit at the bottom of taller cards.
    const [, center] = frame(id, "card")(100, 111);
    assert.ok(Math.abs(center) < 0.04, id);
  }
  // Sample the pompom, scarf fringe, bow tie, and headset in artwork space.
  for (const [id, x, y] of [
    ["kit", 101, 13], ["lux", 101, 13], ["rue", 141, 186],
    ["wren", 141, 186], ["otto", 141, 186], ["remy", 76, 166],
    ["cleo", 159, 109], ["arlo", 41, 109],
  ]) {
    const distance = Math.hypot(...frame(id, "circle")(x, y));
    assert.ok(distance < 0.48, `${id} reaches the circular mask`);
    assert.ok(distance > 0.34, `${id} lost too much size`);
  }
});

test("recipes round-trip; unsupported and malformed imports are rejected", () => {
  for (const agent of agents) {
    const c = configFor(agent.id);
    assert.deepEqual(parseCharacterConfig(JSON.parse(JSON.stringify(c))), c);
  }
  for (const value of [
    null,
    {},
    { ...configFor("pip"), version: 2 },
    { ...configFor("pip"), palette: "url(https://example.com)" },
    { ...configFor("pip"), seed: NaN },
    { ...configFor("pip"), name: "" },
    {
      ...configFor("pip"),
      wardrobe: { head: "scarf", face: "none", neck: "none" },
    },
  ])
    assert.throws(() => parseCharacterConfig(value));
});

test("accessory slots compose across every silhouette without invalid SVG references", () => {
  for (const shape of shapes)
    for (const head of wardrobeOptions.head)
      for (const face of wardrobeOptions.face)
        for (const neck of wardrobeOptions.neck) {
          const c = {
            ...configFor("pip"),
            shape,
            wardrobe: { head, face, neck },
          };
          const svg = characterSvg({
            config: c,
            detail: "compact",
            id: "test",
          });
          const ids = [...svg.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]);
          assert.equal(new Set(ids).size, ids.length);
          for (const [, ref] of svg.matchAll(/url\(#([^)]+)\)/g))
            assert.ok(ids.includes(ref));
          assert.ok(
            !/NaN|Infinity|undefined|<image|<script|foreignObject/.test(svg),
          );
          assert.match(svg, /data-part="headwear"/);
          assert.match(svg, /data-part="neckwear"/);
        }
});

test("all states and personalities stay finite and bounded over long sessions", () => {
  for (const personality of personalities)
    for (const state of agentStates)
      for (let i = 0; i <= 1200; i++) {
        const p = getPose(state, i / 30, 79, false, personality);
        assert.ok(Object.values(p).every(Number.isFinite));
        assert.ok(
          Math.abs(p.y) < 18 &&
            Math.abs(p.rotate) < 15 &&
            p.sx > 0.9 &&
            p.sx < 1.1 &&
            p.sy > 0.9 &&
            p.sy < 1.1,
        );
        assert.ok(
          p.leftOpen >= 0 &&
            p.rightOpen >= 0 &&
            p.leftOpen <= 1.1 &&
            p.rightOpen <= 1.1,
        );
      }
});

test("reduced motion is time invariant and preserves meaningful expressions", () => {
  for (const personality of personalities)
    for (const state of agentStates)
      assert.deepEqual(
        getPose(state, 0, 12, true, personality),
        getPose(state, 100, 12, true, personality),
      );
  assert.equal(getPose("blocked", 5, 0, true).attention, 1);
  assert.equal(getPose("done", 5, 0, true).happy, 1);
  assert.equal(getPose("confused", 5, 0, true).question, 1);
});

test("personalities have distinct trajectories; completion settles once", () => {
  const tracks = personalities.map((p) =>
    JSON.stringify(
      Array.from({ length: 120 }, (_, i) =>
        getPose("working", i / 30, 12, false, p),
      ),
    ),
  );
  assert.equal(new Set(tracks).size, personalities.length);
  for (const p of personalities) {
    const late = getPose("done", 40, 12, false, p);
    assert.ok(Math.abs(late.y) < 1e-9);
    assert.equal(late.sx, 1);
    assert.equal(late.sy, 1);
    assert.ok(Math.abs(late.rotate) < 1e-9);
    assert.equal(getPose("blocked", 40, 12, false, p).x, 0);
  }
  const a = getPose("working", 1),
    b = getPose("waiting", 1);
  assert.deepEqual(blendPose(a, b, 0), a);
  assert.deepEqual(blendPose(a, b, 1), b);
});

test("exports are transparent vectors with scoped animation, escaped names and static fallback", () => {
  for (const palette of Object.keys(palettes)) {
    const c = {
      ...configFor("sol"),
      palette,
      name: 'A < B & "C"',
      wardrobe: { head: "beanie", face: "glasses", neck: "bowtie" },
    };
    const svg = characterSvg({
      config: c,
      state: "working",
      animated: true,
      id: "unique-id",
    });
    assert.match(svg, /A &lt; B &amp; &quot;C&quot;/);
    assert.match(svg, /@media\(prefers-reduced-motion:reduce\)/);
    assert.match(svg, /\[id="unique-id"\] \[data-part="headwear"\]/);
    assert.match(svg, /translate\(100px, 65px\) rotate/);
    assert.ok(
      !/<image|<script|<foreignObject|data:image|<rect[^>]*width="(?:200|220|100%)"/.test(
        svg,
      ),
    );
    assert.ok(
      characterSvg({ config: c, detail: "compact" }).length <
        characterSvg({ config: c }).length / 2,
    );
  }
  const svg = characterSvg({ state: "done", animated: true, id: "once" });
  assert.match(svg, /linear 1 both/);
  assert.ok(!svg.includes("infinite"));
  for (const attrs of Object.values(poseAttributes(getPose("working", 1))))
    assert.ok(Object.values(attrs).every((v) => !v.includes("NaN")));
});
