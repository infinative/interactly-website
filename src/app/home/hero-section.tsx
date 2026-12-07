import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, FileInput, Flag, UserRound } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { demoLink } from "@/components/site-nav/content";
import { homeCopy } from "../home-copy";
import clinic from "./assets/clinic-handoff.webp";
import styles from "./hero.module.css";

export function HeroSection() {
  const copy = homeCopy.hero;
  return (
    <section id="hero" aria-labelledby="home-title" className={styles.hero}>
      <div className="site-frame">
        <header className={styles.intro}>
          <h1 id="home-title">Build the systems your <em>care team</em> runs on.</h1>
          <div className={styles.summary}>
            <p>{copy.body}</p>
            <div className={styles.actions}>
              <Link href={demoLink.href} className={buttonVariants({ size: "lg", className: styles.primary })}>
                {copy.primary} <ArrowRight aria-hidden="true" size={17} />
              </Link>
              <Link href="/platform" className={styles.secondary}>{copy.secondary}</Link>
            </div>
          </div>
        </header>
        <div className={styles.scene}>
          <div className={styles.picture}>
            <Image src={clinic} alt="Two members of a clinic team reviewing a referral together." fill preload unoptimized />
          </div>
          <figure className={styles.record}>
            <figcaption><FileInput size={18} aria-hidden="true" /> Referral intake <small>Example</small></figcaption>
            <ol role="list">
              <li><Check size={16} aria-hidden="true" /><div><span>Received</span><strong>Follow-up referral</strong></div></li>
              <li><Flag size={16} aria-hidden="true" /><div><span>Flagged by agent</span><strong>Reason for visit missing</strong></div></li>
              <li><UserRound size={16} aria-hidden="true" /><div><span>Next step</span><strong>Intake coordinator reviews</strong></div></li>
            </ol>
          </figure>
        </div>
      </div>
    </section>
  );
}
