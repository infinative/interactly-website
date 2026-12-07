import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import styles from "../home.module.css";

export function ProvidersSection() {
  return (
    <section id="providers" className={styles.providers} aria-labelledby="providers-title">
      <div className={`site-frame ${styles.providerLayout}`}>
        <div>
          <p className={styles.kicker}>For providers</p>
          <h2 id="providers-title">Give every handoff a clear next step.</h2>
          <p className={styles.body}>Bring referral details and visit notes together so the next coordinator or clinician can pick up where their teammate left off.</p>
          <Link href="/providers" className={styles.link}>Explore provider workflows <ArrowRight aria-hidden="true" /></Link>
        </div>
        <figure className={styles.outcome}>
          <figcaption>Capital Nephrology Medical Group</figcaption>
          <p className={styles.measure}>Appointment no-show rate</p>
          <dl className={styles.numbers}>
            <div><dt>Before · January 2026</dt><dd>~15<span>%</span></dd></div>
            <div><dt>After · June 8–19, 2026</dt><dd>6.6<span>%</span></dd></div>
          </dl>
          <p className={styles.detail}>The practice switched to Interactly for appointment reminders and confirmations.</p>
          <a className={styles.link} href="https://www.interactly.ai/case-studies/capital-nephrology-no-show-reduction">
            Read the Capital Nephrology story <ArrowUpRight aria-hidden="true" />
          </a>
        </figure>
      </div>
    </section>
  );
}

export function PayersSection() {
  return (
    <section id="payers" className={styles.payers} aria-labelledby="payers-title">
      <div className={`site-frame ${styles.payerLayout}`}>
        <p className={styles.kicker}>For payers</p>
        <div>
          <h2 id="payers-title">Support for health plan members.</h2>
          <p className={styles.body}>When a member has a coverage question, help them reach the person who can answer it.</p>
        </div>
        <Link className={styles.link} href="/health-plans">Explore member services <ArrowRight aria-hidden="true" /></Link>
      </div>
    </section>
  );
}
