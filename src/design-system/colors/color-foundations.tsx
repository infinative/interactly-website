"use client";

import { useState } from "react";
import { colorAt, palettes } from "./scales.mjs";
import styles from "./color-foundations.module.css";

const families = [
  { name: "Primary", key: "primary" },
  { name: "Secondary", key: "secondary" },
  { name: "Neutral", key: "neutral" },
] as const;

const groups = [
  { label: "Surfaces", states: "Default, hover, active", roles: ["surface", "surface-hover", "surface-active"] },
  { label: "Borders", states: "Default, hover, active", roles: ["border", "border-hover", "border-active"] },
  { label: "Solid fills", states: "Default, hover", roles: ["fill", "fill-hover"] },
  { label: "Text and icons", states: "Secondary, primary", roles: ["text-muted", "text"] },
] as const;

function ToneScale({ family }: { family: (typeof families)[number] }) {
  const [tone, setTone] = useState<number>(palettes[family.key].keyTone);
  const token = `--${family.key}-${tone}`;
  const id = `tone-${family.key}`;
  const colors = Array.from({ length: 101 }, (_, i) => `var(--${family.key}-${i})`);

  return (
    <div className={styles.scale}>
      <label htmlFor={id}>{family.name}<small id={`${id}-name`} aria-hidden="true">{palettes[family.key].name}</small></label>
      <input
        type="range" min={0} max={100} step={1} id={id}
        value={tone} onChange={(event) => setTone(event.currentTarget.valueAsNumber)}
        aria-describedby={`${id}-name`} aria-valuetext={`${family.name} ${tone}`}
        style={{ backgroundImage: `linear-gradient(to right, ${colors.join(", ")})` }}
      />
      <output htmlFor={id}>
        <i aria-hidden="true" style={{ background: `var(${token})` }} />
        <span>{token}<small>{colorAt(family.key, tone)}</small></span>
      </output>
    </div>
  );
}

export function ColorFoundations() {
  return (
    <section className={styles.section} id="colors" aria-labelledby="colors-title">
      <h2 id="colors-title">Color</h2>
      <p>Inspect a tone from 0 (black) to 100 (white).</p>
      <div className={styles.scales}>{families.map((family) => <ToneScale family={family} key={family.key} />)}</div>
      <table className={styles.roles}>
        <caption>Interface roles in the current theme</caption>
        <thead><tr><th scope="col">Role</th>{families.map(({ name }) => <th key={name} scope="col">{name}</th>)}</tr></thead>
        <tbody>
          {groups.map(({ label, states, roles }) => (
            <tr key={label}>
              <th scope="row">{label}<small>{states}</small></th>
              {families.map(({ key, name }) => (
                <td key={key} data-family={name}>
                  <div>{roles.map((role) => {
                    const token = `--${key}-${role}`;
                    return <i key={role} title={token} aria-label={token} role="img" style={{ background: `var(${token})` }} />;
                  })}</div>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
