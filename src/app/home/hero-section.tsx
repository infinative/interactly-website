import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { demoLink, referralIntake } from "@/components/site-nav/content";
import { homeCopy } from "../home-copy";
import styles from "./hero.module.css";

export function HeroSection() {
  const copy = homeCopy.hero;

  return (
    <section id="hero" aria-labelledby="home-title" className={styles.hero}>
      <div className={`site-frame ${styles.layout}`}>
        <header className={styles.intro}>
          <h1 id="home-title">Build the systems your <span>care team</span> runs on.</h1>
          <p>{copy.body}</p>
          <div className={styles.actions}>
            <Link href={demoLink.href} className={buttonVariants({ size: "lg" })}>
              {copy.primary} <ArrowRight aria-hidden="true" data-icon="inline-end" />
            </Link>
            <Link href="/platform" className={styles.secondary}>{copy.secondary}</Link>
          </div>
        </header>
        <figure className={styles.workflow}>
          <figcaption>{referralIntake.title}</figcaption>
          <ol role="list">
            {referralIntake.steps.map((step) => <li key={step}>{step}</li>)}
          </ol>
        </figure>
      </div>
    </section>
  );
}
