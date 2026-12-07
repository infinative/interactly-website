import Link from "next/link";
import { ArrowDown, ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { demoLink } from "@/components/site-nav/content";
import { homeCopy } from "../home-copy";
import styles from "./hero.module.css";

const contents = [
  ["providers", "Provider workflows"],
  ["platform", "Workflow Builder and Pulse"],
  ["customers", "Customers and partners"],
  ["testimonials", "Customer stories"],
  ["payers", "For payers"],
  ["demo", "Demo walkthrough"],
] as const;

export function HeroSection() {
  const copy = homeCopy.hero;

  return (
    <section id="hero" aria-labelledby="home-title" className={styles.hero}>
      <div className={`site-frame ${styles.layout}`}>
        <header className={styles.intro}>
          <h1 id="home-title">Build the systems your care team runs on.</h1>
          <p>{copy.body}</p>
          <div className={styles.actions}>
            <Link href={demoLink.href} className={buttonVariants({ size: "lg" })}>
              {copy.primary} <ArrowRight aria-hidden="true" data-icon="inline-end" />
            </Link>
            <Link href="/platform" className={styles.secondary}>{copy.secondary}</Link>
          </div>
        </header>
        <nav aria-labelledby="home-contents" className={styles.contents}>
          <h2 id="home-contents">On this page</h2>
          <ul>
            {contents.map(([id, label]) => (
              <li key={id}>
                <a href={`#${id}`}>{label}<ArrowDown aria-hidden="true" /></a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
