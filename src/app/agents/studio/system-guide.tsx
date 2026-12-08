"use client";
import { useState } from "react";
import {
  AgentCharacter,
  AgentPresence,
  stateDetails,
  type AgentState,
  type CharacterConfig,
} from "@/design-system/agents";
import styles from "./studio.module.css";

type Props = {
  config: CharacterConfig;
  state: AgentState;
  playing: boolean;
  reduced: boolean;
};
export function AgentSystemGuide({ config, state, playing, reduced }: Props) {
  const [copied, setCopied] = useState("");
  const usage = `import { AgentCharacter, AgentPresence, type CharacterConfig }\n  from "@/design-system/agents";\n\nconst companion: CharacterConfig = ${JSON.stringify(config, null, 2)};\n\n<AgentCharacter config={companion} state="${state}" size={160} />\n\n<AgentPresence\n  config={companion}\n  state="${state}"\n  action="${stateDetails[state].meaning}"\n/>`;
  async function copy() {
    try {
      await navigator.clipboard.writeText(usage);
      setCopied("Copied");
    } catch {
      setCopied("Select the code below to copy it.");
    }
  }
  return (
    <>
      <section className={styles.systemSection} aria-labelledby="product-title">
        <div className={styles.sectionHeading}>
          <div>
            <p className={styles.eyebrow}>FROM THE STUDIO TO THE PRODUCT</p>
            <h2 id="product-title">A companion, at every scale.</h2>
          </div>
          <p>Motion adds expression. Text carries the status.</p>
        </div>
        <div className={styles.usageGrid}>
          <div className={styles.usagePanel}>
            <p className={styles.panelLabel}>In a task list</p>
            <div className={styles.presenceList}>
              <AgentPresence
                config={config}
                state={state}
                playing={playing}
                reducedMotion={reduced}
              />
              <AgentPresence
                agent="milo"
                state="working"
                action="Preparing the referral details"
                playing={playing}
                reducedMotion={reduced}
              />
              <AgentPresence
                agent="rue"
                state="waiting"
                action="Waiting for a response"
                playing={playing}
                reducedMotion={reduced}
              />
            </div>
          </div>
          <div className={styles.usagePanel}>
            <p className={styles.panelLabel}>
              A clear silhouette, even when small
            </p>
            <div className={styles.sizeStrip}>
              {[32, 48, 80, 128].map((size) => (
                <div key={size}>
                  <AgentCharacter
                    config={config}
                    state={state}
                    size={size}
                    playing={playing}
                    reducedMotion={reduced}
                  />
                  <span>{size} px</span>
                </div>
              ))}
            </div>
            <p className={styles.smallNote}>
              Fine fibers simplify below 80 px. Eyes and accessories remain
              vector shapes.
            </p>
          </div>
        </div>
      </section>
      <section className={styles.systemSection} aria-labelledby="motion-title">
        <div className={styles.sectionHeading}>
          <div>
            <p className={styles.eyebrow}>MOTION WITH A REASON</p>
            <h2 id="motion-title">Small gestures. Clear intentions.</h2>
          </div>
        </div>
        <div className={styles.principles}>
          <article>
            <span>01</span>
            <h3>Notice, then move.</h3>
            <p>
              Eyes lead a turn. A quick close and slower reopen make blinks feel
              natural. A brief pause gives each gesture room to read.
            </p>
          </article>
          <article>
            <span>02</span>
            <h3>Work has a rhythm.</h3>
            <p>
              Read, act, inspect, rest. Personality changes the pace and
              amplitude; the meaning of each state stays the same.
            </p>
          </article>
          <article>
            <span>03</span>
            <h3>Let things settle.</h3>
            <p>
              Headwear and neckwear follow through. Completion celebrates once.
              A blocked agent asks for attention, then stays calm.
            </p>
          </article>
          <article>
            <span>04</span>
            <h3>Respect attention.</h3>
            <p>
              Reduced motion uses expressive still poses. Animation pauses
              offscreen and in background tabs. Status always has a text
              equivalent.
            </p>
          </article>
        </div>
        <details className={styles.recipe}>
          <summary>State and integration contract</summary>
          <div className={styles.contract}>
            <p>
              <strong>Identity:</strong> persist the versioned CharacterConfig
              recipe. Shape, palette, material, personality, accessories and
              seed are independent of task state.
            </p>
            <p>
              <strong>State:</strong> the owning workflow supplies idle,
              thinking, working, waiting, confused, blocked or done. Blinking is
              an expression study; normal states blink automatically.
            </p>
            <p>
              <strong>Transitions:</strong> poses blend over 380 ms. Done
              celebrates once per entry. Blocked signals once, then holds its
              attention cue. To replay the same state deliberately, remount with
              a new React key.
            </p>
            <p>
              <strong>Accessibility:</strong> honor the operating system’s
              reduced-motion setting; the explicit prop can only reduce motion
              further. Use decorative avatars beside existing text. Use
              AgentPresence for a name, action and state label.
            </p>
            <p>
              <strong>Exports:</strong> still SVGs use an expressive resting
              pose. Animated SVGs use the same choreography, sampled into CSS
              keyframes with a loop seam; done and blocked play once. Some
              design tools import only the static pose. No raster texture,
              background or external resource is embedded.
            </p>
            <p>
              <strong>Performance:</strong> one SVG rig updates attributes
              outside React. Small avatars omit fine fibers. Each visible,
              playing character owns a frame loop; virtualize very large agent
              lists.
            </p>
          </div>
        </details>
      </section>
      <section
        className={styles.systemSection}
        aria-labelledby="implementation-title"
      >
        <div className={styles.sectionHeading}>
          <div>
            <p className={styles.eyebrow}>THE REUSABLE COMPONENT</p>
            <h2 id="implementation-title">
              Take this exact character with you.
            </h2>
          </div>
          <button type="button" className={styles.copyButton} onClick={copy}>
            {copied || "Copy React example"}
          </button>
        </div>
        <pre className={styles.code}>
          <code>{usage}</code>
        </pre>
        <p className={styles.smallNote}>
          The public module also exports palettes, shapes, wardrobeOptions,
          motionTokens, motionProfiles, configFor, parseCharacterConfig and
          characterSvg.
        </p>
      </section>
      <footer className={styles.referenceNote}>
        <p>
          Design references:{" "}
          <a
            href="https://grok.com/news/designing-grok-bot"
            target="_blank"
            rel="noreferrer"
          >
            Grok’s character and lifecycle study
          </a>
          ,{" "}
          <a
            href="https://openai.com/index/introducing-dots/"
            target="_blank"
            rel="noreferrer"
          >
            OpenAI Dots
          </a>
          , and{" "}
          <a href="https://www.gumloop.com/" target="_blank" rel="noreferrer">
            Gumloop
          </a>
          . These characters, vector artwork and choreography are original
          Interactly work.
        </p>
        <p>
          OpenAI also publishes{" "}
          <a href="https://openai.com/brand/" target="_blank" rel="noreferrer">
            brand guidelines
          </a>
          . They are not a Dots motion specification; this library does not
          claim to implement one.
        </p>
      </footer>
    </>
  );
}
