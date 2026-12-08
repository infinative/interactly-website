"use client";

import { useEffect, useState } from "react";
import { Download, Pause, Play, RotateCcw, Sparkles } from "lucide-react";
import { AgentCharacter } from "@/components/agents/agent-character";
import {
  configFor,
  agents,
  agentStates,
  stateDetails,
  type CharacterConfig,
  type AgentId,
  type AgentState,
} from "@/lib/agents/model";
import { characterSvg } from "@/lib/agents/svg";
import Link from "next/link";
import { IdentityControls } from "./identity-controls";
import { AgentSystemGuide } from "./system-guide";
import styles from "./studio.module.css";

const workflow: { state: AgentState; duration: number; text: string }[] = [
  { state: "idle", duration: 1500, text: "A new scheduling request arrives." },
  { state: "thinking", duration: 2600, text: "Finding the right next step." },
  {
    state: "working",
    duration: 3200,
    text: "Preparing a few appointment options.",
  },
  {
    state: "waiting",
    duration: 2800,
    text: "Waiting for the person to choose.",
  },
  { state: "working", duration: 1800, text: "Finishing the requested update." },
  { state: "done", duration: 2800, text: "The task is complete." },
];

export function AgentStudio({
  designSystem = false,
  initialAgent = "pip",
}: {
  designSystem?: boolean;
  initialAgent?: AgentId;
}) {
  const [agentId, setAgentId] = useState<AgentId>(initialAgent);
  const [config, setConfig] = useState<CharacterConfig>(() =>
    configFor(initialAgent),
  );
  const [state, setState] = useState<AgentState>("idle");
  const [playing, setPlaying] = useState(true);
  const [speed, setSpeed] = useState(1);
  const [reduced, setReduced] = useState(false);
  const tactile = config.material === "felt";
  const [background, setBackground] = useState("dark");
  const [step, setStep] = useState(-1);
  const [replay, setReplay] = useState(0);
  const agent = agents.find((a) => a.id === agentId)!;
  const detail = stateDetails[state];

  useEffect(() => {
    if (step < 0 || !playing) return;
    const timer = window.setTimeout(() => {
      if (step === workflow.length - 1) setStep(-1);
      else {
        setState(workflow[step + 1].state);
        setStep(step + 1);
      }
    }, workflow[step].duration / speed);
    return () => window.clearTimeout(timer);
  }, [step, playing, speed]);

  function selectState(next: AgentState) {
    setStep(-1);
    if (next === state) setReplay((value) => value + 1);
    setState(next);
  }
  function download(animated: boolean) {
    const svg = characterSvg({
      agent: agentId,
      config,
      state,
      tactile,
      animated,
      id: `interactly-${agentId}-${state}`,
    });
    const url = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" }));
    const anchor = document.createElement("a");
    anchor.href = url;
    const filename =
      config.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "") || "companion";
    anchor.download = `${filename}-${state}${animated ? "-animated" : ""}.svg`;
    anchor.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return (
    <main className={styles.studio}>
      <Link
        className={styles.backLink}
        href={designSystem ? "/design-system/" : "/design-system/agents/"}
      >
        {designSystem ? "← Design system" : "Explore the design system →"}
      </Link>
      <header className={styles.heading}>
        <div>
          <p className={styles.eyebrow}>
            {designSystem
              ? "INTERACTLY / DESIGN SYSTEM / COMPANIONS"
              : "INTERACTLY / CHARACTER STUDIO"}
          </p>
          <h1>
            A little life behind
            <br />
            every task.
          </h1>
        </div>
        <p className={styles.intro}>
          Soft, curious companions. Each with a personality.
          <br />
          Every movement with something to say.
        </p>
      </header>

      <section className={styles.workbench} aria-label="Character playground">
        <div className={`${styles.stage} ${styles[background]}`}>
          <div className={styles.stageTop}>
            <span>
              {config.name}
              <span className={styles.stageRole}> / {agent.role}</span>
            </span>
            <span className={styles.stageLabel}>Companion system · 01</span>
          </div>
          <div className={styles.heroCharacter}>
            <AgentCharacter
              key={`${agentId}-${replay}`}
              agent={agentId}
              state={state}
              config={config}
              tactile={tactile}
              playing={playing}
              speed={speed}
              reducedMotion={reduced}
              size={340}
            />
          </div>
          <div className={styles.stageBottom}>
            <div aria-live="polite">
              <p className={styles.stageState}>{detail.label}</p>
              <p>{step >= 0 ? workflow[step].text : detail.meaning}</p>
            </div>
            <div className={styles.backgrounds} aria-label="Preview background">
              {["dark", "light", "checker"].map((bg) => (
                <button
                  key={bg}
                  type="button"
                  aria-label={`${bg} background`}
                  aria-pressed={background === bg}
                  className={styles[`${bg}Swatch`]}
                  onClick={() => setBackground(bg)}
                />
              ))}
            </div>
          </div>
        </div>

        <aside className={styles.controls}>
          <div className={styles.controlTitle}>
            <h2>Give it a moment.</h2>
            <p>Choose a state and watch it respond.</p>
          </div>
          <div className={styles.states} aria-label="Character state">
            {agentStates.map((value) => (
              <button
                type="button"
                key={value}
                aria-pressed={state === value}
                onClick={() => selectState(value)}
              >
                {stateDetails[value].label}
              </button>
            ))}
          </div>
          <p className={styles.motionDescription}>{detail.motion}</p>
          <div className={styles.transport}>
            <button
              type="button"
              onClick={() => setPlaying(!playing)}
              aria-pressed={!playing}
            >
              {playing ? <Pause size={16} /> : <Play size={16} />}
              {playing ? "Pause" : "Play"}
            </button>
            <button
              type="button"
              onClick={() => {
                setReplay((v) => v + 1);
                setPlaying(true);
              }}
              aria-label="Replay current state"
            >
              <RotateCcw size={16} />
            </button>
            <label>
              Speed
              <select
                value={speed}
                onChange={(e) => setSpeed(Number(e.target.value))}
              >
                <option value={0.5}>0.5×</option>
                <option value={1}>1×</option>
                <option value={1.5}>1.5×</option>
              </select>
            </label>
          </div>
          <div className={styles.settings}>
            <label>
              <input
                type="checkbox"
                checked={tactile}
                onChange={(e) =>
                  setConfig({
                    ...config,
                    material: e.target.checked ? "felt" : "smooth",
                  })
                }
              />{" "}
              Soft fiber detail
            </label>
            <label>
              <input
                type="checkbox"
                checked={reduced}
                onChange={(e) => setReduced(e.target.checked)}
              />{" "}
              Reduced motion
            </label>
          </div>
          <button
            type="button"
            className={styles.workflowButton}
            onClick={() => {
              if (step >= 0) {
                setStep(-1);
                return;
              }
              setState("idle");
              setStep(0);
              setPlaying(true);
              setReplay((v) => v + 1);
            }}
          >
            <Sparkles size={16} />
            {step >= 0 ? "Stop workflow demo" : "Play a whole workflow"}
          </button>
          <p className={styles.demoNote}>
            An illustrated sequence. No live tasks or patient data.
          </p>
        </aside>
      </section>

      <IdentityControls
        config={config}
        onChange={setConfig}
        playing={playing}
        reduced={reduced}
      />

      <section className={styles.castSection} aria-labelledby="cast-title">
        <div className={styles.sectionHeading}>
          <div>
            <p className={styles.eyebrow}>
              ONE FAMILY, DIFFERENT PERSONALITIES
            </p>
            <h2 id="cast-title">Meet the companions.</h2>
          </div>
          <p>Six starting identities. All respond to the selected state.</p>
        </div>
        <div className={styles.cast}>
          {agents.map((a) => (
            <button
              type="button"
              key={a.id}
              className={styles.castItem}
              aria-pressed={agentId === a.id}
              onClick={() => {
                setAgentId(a.id);
                setConfig(configFor(a.id));
              }}
            >
              <AgentCharacter
                agent={a.id}
                state={state}
                size={140}
                tactile={tactile}
                playing={playing}
                reducedMotion={reduced}
                decorative
              />
              <span className={styles.castName}>{a.name}</span>
              <span className={styles.castRole}>
                {a.personality} · {a.role}
              </span>
            </button>
          ))}
        </div>
      </section>

      <section className={styles.stateSection} aria-labelledby="states-title">
        <div className={styles.sectionHeading}>
          <div>
            <p className={styles.eyebrow}>THE EXPRESSION LIBRARY</p>
            <h2 id="states-title">Same companion. Different moments.</h2>
          </div>
          <p>Compare all eight states together.</p>
        </div>
        <div className={styles.stateGrid}>
          {agentStates.map((value) => (
            <button
              type="button"
              key={value}
              className={styles.stateCard}
              aria-pressed={state === value}
              onClick={() => selectState(value)}
            >
              <AgentCharacter
                agent={agentId}
                state={value}
                config={config}
                size={180}
                tactile={tactile}
                playing={playing}
                speed={speed}
                reducedMotion={reduced}
                decorative
              />
              <span className={styles.stateName}>
                {stateDetails[value].label}
              </span>
              <span className={styles.stateMeaning}>
                {stateDetails[value].meaning}
              </span>
            </button>
          ))}
        </div>
      </section>

      <section className={styles.exportSection} aria-labelledby="export-title">
        <div>
          <p className={styles.eyebrow}>READY TO GO PLACES</p>
          <h2 id="export-title">One character. Any background.</h2>
          <p>
            Export {config.name} in the {detail.label.toLowerCase()} state, with
            your colors, shape and accessories.
            <br />
            Editable vectors, transparent edges, no baked-in scene.
          </p>
        </div>
        <div className={styles.exports}>
          <button type="button" onClick={() => download(false)}>
            <Download size={16} />
            Still SVG
          </button>
          <button type="button" onClick={() => download(true)}>
            <Download size={16} />
            Animated SVG
          </button>
          <button
            type="button"
            onClick={() => {
              const url = URL.createObjectURL(
                new Blob([JSON.stringify(config, null, 2)], {
                  type: "application/json",
                }),
              );
              const anchor = document.createElement("a");
              anchor.href = url;
              anchor.download = "interactly-character.json";
              anchor.click();
              window.setTimeout(() => URL.revokeObjectURL(url), 1000);
            }}
          >
            <Download size={16} /> Recipe JSON
          </button>
        </div>
      </section>
      <AgentSystemGuide
        config={config}
        state={state}
        playing={playing}
        reduced={reduced}
      />
    </main>
  );
}
