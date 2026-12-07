import Link from "next/link";
import { ArrowRight } from "lucide-react";
import styles from "./products.module.css";

export function PlatformSection() {
  return (
    <section id="platform" aria-labelledby="platform-title" className={styles.section}>
      <div className="site-frame">
        <header className={styles.heading}>
          <p className={styles.eyebrow}>Platform</p>
          <h2 id="platform-title">Tools for the office and the field.</h2>
        </header>
        <div className={styles.products}>
          <article className={styles.product}>
            <div className={styles.productIntro}>
              <h3>Workflow Builder</h3>
              <p>Choose which requests an agent can handle and when a staff member takes over.</p>
              <Link href="/platform/workflow-builder">Explore Workflow Builder <ArrowRight aria-hidden="true" /></Link>
            </div>
            <div className={styles.example}>
              <p className={styles.exampleLabel}>Workflow example</p>
              <div className={styles.flow}>
                <p className={styles.trigger}>Appointment change request</p>
                <div className={styles.branches}>
                  <div><span>Routine change</span><strong>Scheduling agent</strong></div>
                  <div><span>Clinical question</span><strong>Care team</strong></div>
                </div>
              </div>
            </div>
          </article>
          <article className={styles.product}>
            <div className={styles.productIntro}>
              <h3>Pulse</h3>
              <p>Give field staff the patient history, guidance, and notes they need for a visit.</p>
              <Link href="/platform/pulse">Explore Pulse <ArrowRight aria-hidden="true" /></Link>
            </div>
            <div className={styles.example}>
              <p className={styles.exampleLabel}>Home visit example</p>
              <div className={styles.brief}>
                <p className={styles.briefTitle}>Pre-visit brief</p>
                <ul>
                  <li><span>Visit purpose</span><strong>Follow-up after discharge</strong></li>
                  <li><span>Bring forward</span><strong>Questions from the last call</strong></li>
                  <li><span>For the coordinator</span><strong>Confirm the next visit</strong></li>
                </ul>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
