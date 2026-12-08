import type { Metadata } from "next";
import Link from "next/link";
import { ColorFoundations } from "@/design-system/colors/color-foundations";
import { AgentCharacter } from "@/design-system/agents";
import styles from "@/app/agents/studio/studio.module.css";
export const metadata: Metadata = {
  title: "Design system · Interactly",
  robots: { index: false, follow: false },
};
export default function DesignSystemPage() {
  return (
    <main className={styles.studio}>
      <header className={styles.heading}>
        <div>
          <p className={styles.eyebrow}>INTERACTLY / DESIGN SYSTEM</p>
          <h1>
            Made to feel
            <br />
            like Interactly.
          </h1>
        </div>
        <p className={styles.intro}>
          Reusable foundations for the product
          <br />
          and the people behind every task.
        </p>
      </header>
      <ColorFoundations />
      <Link href="/design-system/agents/" className={styles.libraryCard}>
        <div>
          <p className={styles.eyebrow}>COMPANIONS</p>
          <h2>A family with personality.</h2>
          <p>
            Shape, color, expression and motion.
            <br />
            Explore, customize and export an agent.
          </p>
          <span>Open the companion system →</span>
        </div>
        <div className={styles.libraryCast}>
          <AgentCharacter agent="milo" size={160} decorative />
          <AgentCharacter agent="sol" state="thinking" size={160} decorative />
          <AgentCharacter agent="rue" size={160} decorative />
        </div>
      </Link>
      <p className={styles.foundationNote}>
        Interactly uses Geist typography and shadcn/ui components. The companion
        library adds character identities and motion. Color roles follow the{" "}
        <a className="underline underline-offset-4" href="https://vercel.com/geist/colors">Geist color system</a>.
      </p>
    </main>
  );
}
