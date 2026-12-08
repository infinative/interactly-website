"use client";
import { useState } from "react";
import {
  palettes,
  shapes,
  personalities,
  wardrobeOptions,
  parseCharacterConfig,
  type CharacterConfig,
  type Wardrobe,
} from "@/lib/agents/model";
import { motionProfiles } from "@/lib/agents/motion";
import { AgentCharacter } from "@/components/agents/agent-character";
import styles from "./studio.module.css";

type Props = {
  config: CharacterConfig;
  onChange: (config: CharacterConfig) => void;
  playing: boolean;
  reduced: boolean;
};
const label = (value: string) =>
  value.replaceAll("-", " ").replace(/^./, (s) => s.toUpperCase());
export function IdentityControls({
  config,
  onChange,
  playing,
  reduced,
}: Props) {
  const [recipe, setRecipe] = useState("");
  const [message, setMessage] = useState("");
  function importRecipe() {
    try {
      onChange(parseCharacterConfig(JSON.parse(recipe)));
      setMessage("Recipe loaded.");
    } catch (error) {
      setMessage(
        error instanceof SyntaxError
          ? "Enter valid JSON to load a recipe."
          : (error as Error).message,
      );
    }
  }
  return (
    <section
      className={styles.identitySection}
      aria-labelledby="identity-title"
    >
      <div className={styles.sectionHeading}>
        <div>
          <p className={styles.eyebrow}>THE SAME FAMILY. YOUR OWN CHARACTER.</p>
          <h2 id="identity-title">Make it someone.</h2>
        </div>
        <p>Identity stays consistent as the task changes.</p>
      </div>
      <div className={styles.identityGrid}>
        <div className={styles.identityPanel}>
          <label className={styles.field}>
            Name
            <input
              value={config.name}
              maxLength={48}
              onChange={(e) =>
                onChange({ ...config, name: e.target.value || "Companion" })
              }
            />
          </label>
          <fieldset>
            <legend>Color</legend>
            <div className={styles.paletteGrid}>
              {Object.entries(palettes).map(([key, palette]) => (
                <button
                  type="button"
                  key={key}
                  title={label(key)}
                  aria-label={`${label(key)} color`}
                  aria-pressed={config.palette === key}
                  onClick={() =>
                    onChange({
                      ...config,
                      palette: key as CharacterConfig["palette"],
                    })
                  }
                >
                  <span style={{ background: palette.color }} />
                  <small>{label(key)}</small>
                </button>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend>Silhouette</legend>
            <div className={styles.shapeGrid}>
              {shapes.map((shape) => (
                <button
                  type="button"
                  key={shape}
                  aria-pressed={config.shape === shape}
                  onClick={() => onChange({ ...config, shape })}
                >
                  <AgentCharacter
                    config={{
                      ...config,
                      shape,
                      wardrobe: { head: "none", face: "none", neck: "none" },
                    }}
                    size={64}
                    playing={false}
                    reducedMotion
                    decorative
                  />
                  <span>{label(shape)}</span>
                </button>
              ))}
            </div>
          </fieldset>
        </div>
        <div className={styles.identityPanel}>
          <p className={styles.panelLabel}>A little personal style</p>
          <div className={styles.wardrobeGrid}>
            {(Object.keys(wardrobeOptions) as (keyof Wardrobe)[]).map(
              (slot) => (
                <label className={styles.field} key={slot}>
                  {label(slot)}wear
                  <select
                    value={config.wardrobe[slot]}
                    onChange={(e) =>
                      onChange({
                        ...config,
                        wardrobe: {
                          ...config.wardrobe,
                          [slot]: e.target.value,
                        },
                      })
                    }
                  >
                    {wardrobeOptions[slot].map((item) => (
                      <option value={item} key={item}>
                        {label(item)}
                      </option>
                    ))}
                  </select>
                </label>
              ),
            )}
          </div>
          <p className={styles.smallNote}>
            One accessory per slot. Mix glasses with a bowtie, a scarf with a
            beret, or keep things simple.
          </p>
          <label className={styles.field}>
            Motion personality
            <select
              value={config.personality}
              onChange={(e) =>
                onChange({
                  ...config,
                  personality: e.target.value as CharacterConfig["personality"],
                })
              }
            >
              {personalities.map((p) => (
                <option key={p}>{p}</option>
              ))}
            </select>
          </label>
          <p className={styles.personalityNote}>
            {motionProfiles[config.personality].description}
          </p>
          <div className={styles.personalityStrip}>
            {personalities.map((personality) => (
              <button
                type="button"
                key={personality}
                aria-label={`${personality} motion personality`}
                aria-pressed={personality === config.personality}
                onClick={() => onChange({ ...config, personality })}
              >
                <AgentCharacter
                  config={{ ...config, personality }}
                  state="working"
                  size={90}
                  playing={playing}
                  reducedMotion={reduced}
                  decorative
                />
                <small>{label(personality)}</small>
              </button>
            ))}
          </div>
        </div>
      </div>
      <details className={styles.recipe}>
        <summary>Bring back a saved recipe</summary>
        <p>Paste a version 1 character recipe exported from this studio.</p>
        <label className={styles.field}>
          Recipe JSON
          <textarea
            rows={6}
            value={recipe}
            onChange={(e) => setRecipe(e.target.value)}
            spellCheck={false}
          />
        </label>
        <button type="button" onClick={importRecipe}>
          Load recipe
        </button>
        <span role="status">{message}</span>
      </details>
    </section>
  );
}
