"use client";

import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import { Monitor, Moon, Sun } from "lucide-react";

const options = [
  { value: "system", label: "System", icon: Monitor },
  { value: "light", label: "Light", icon: Sun },
  { value: "dark", label: "Dark", icon: Moon },
] as const;

const subscribe = () => () => {};
const clientReady = () => true;
const serverReady = () => false;

export function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();
  // The stored preference is only known in the browser.
  const ready = useSyncExternalStore(subscribe, clientReady, serverReady);

  return (
    <fieldset id="appearance" className="mt-6 w-fit" disabled={!ready} style={{ visibility: ready ? "visible" : "hidden" }}>
      <legend className="mb-1 text-sm text-muted-foreground">Appearance</legend>
      <div className="inline-flex rounded-full border border-border bg-background p-0.5">
        {options.map(({ value, label, icon: Icon }) => (
          <label key={value} title={label} className="relative cursor-pointer">
            <input
              className="peer sr-only"
              type="radio"
              name="site-appearance"
              checked={ready && theme === value}
              onChange={() => setTheme(value)}
              value={value}
              aria-label={label}
            />
            <span className="grid size-11 place-items-center rounded-full text-muted-foreground hover:bg-accent peer-checked:bg-primary peer-checked:text-primary-foreground peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ring">
              <Icon size={16} aria-hidden="true" />
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
