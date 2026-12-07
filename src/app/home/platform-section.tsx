import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays } from "lucide-react";
import homeVisit from "./assets/home-visit.webp";
import styles from "./products.module.css";

export function PlatformSection() {
  return (
    <section id="platform" aria-labelledby="platform-title" className={styles.section}>
      <div className="site-frame">
        <div className={styles.heading}>
          <p className={styles.eyebrow}>The Interactly platform</p>
          <h2 id="platform-title">Build the workflow.<br />Support the visit.</h2>
        </div>
        <div className={styles.products}>
          <article className={styles.product}>
            <h3 className={styles.productTitle}>Workflow Builder</h3>
            <div className={styles.canvas}>
              <p className={styles.canvasLabel}>Example workflow</p>
              <div className={styles.flow}>
                <div className={styles.trigger}>
                  <CalendarDays aria-hidden="true" />
                  <strong>Appointment change</strong>
                </div>
                <div className={styles.branches}>
                  <div className={styles.branch}><span>Routine change</span><strong>Scheduling agent</strong></div>
                  <div className={styles.branch}><span>Clinical question</span><strong>Care team</strong></div>
                </div>
              </div>
            </div>
            <div className={styles.copy}>
              <p>Choose which requests an agent can handle and when a staff member takes over.</p>
              <Link href="/platform/workflow-builder">Explore Workflow Builder <ArrowRight aria-hidden="true" /></Link>
            </div>
          </article>
          <article className={styles.product}>
            <h3 className={styles.productTitle}>Pulse</h3>
            <div className={styles.photo}>
              <Image src={homeVisit} alt="" fill sizes="(max-width: 700px) 100vw, 50vw" />
            </div>
            <div className={styles.copy}>
              <p>Give field staff the patient history, guidance, and notes they need for a visit.</p>
              <Link href="/platform/pulse">Explore Pulse <ArrowRight aria-hidden="true" /></Link>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
