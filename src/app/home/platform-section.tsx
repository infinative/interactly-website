import Link from "next/link";
import { ArrowRight } from "lucide-react";
import styles from "./products.module.css";

export function PlatformSection() {
  return (
    <section id="platform" aria-labelledby="platform-title" className={styles.section}>
      <div className="site-frame">
        <header className={styles.heading}>
          <p className={styles.eyebrow}>The platform</p>
          <h2 id="platform-title">Tools for the work around a visit.</h2>
        </header>
        <div className={styles.products}>
          <article className={styles.product}>
            <div className={styles.intro}>
              <h3>Workflow Builder</h3>
              <p>Choose which requests an agent can handle and when a staff member takes over.</p>
              <Link href="/platform/workflow-builder">Explore Workflow Builder <ArrowRight aria-hidden="true" /></Link>
            </div>
            <div className={styles.artifact}>
              <p className={styles.exampleLabel}>Example rule</p>
              <p className={styles.trigger}>Appointment change request</p>
              <div className={styles.rules}>
                <div><span>Routine change</span><strong>Scheduling agent</strong></div>
                <div><span>Clinical question</span><strong>Care team</strong></div>
              </div>
            </div>
          </article>
          <article className={styles.product}>
            <div className={styles.intro}>
              <h3>Pulse</h3>
              <p>Give field staff the patient history, guidance, and notes they need for a visit.</p>
              <Link href="/platform/pulse">Explore Pulse <ArrowRight aria-hidden="true" /></Link>
            </div>
            <div className={styles.artifact}>
              <p className={styles.exampleLabel}>Example brief <span>Home visit</span></p>
              <dl className={styles.brief}>
                <div><dt>Visit purpose</dt><dd>Follow-up after discharge</dd></div>
                <div><dt>Bring forward</dt><dd>Questions from the last call</dd></div>
                <div><dt>For the coordinator</dt><dd>Confirm the next visit</dd></div>
              </dl>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
