import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { demoLink } from "@/components/site-nav/content";
import { homeCopy } from "../home-copy";
import panorama from "./assets/care-journey.webp";
import panoramaMedium from "./assets/care-journey-medium.webp";
import mobileScene from "./assets/care-journey-mobile.webp";
import styles from "./hero.module.css";

const workflows = [
  { title: "Route a referral to intake", href: "/providers#referral-intake" },
  { title: "Prepare the clinician’s brief", href: "/providers#visit-preparation" },
  { title: "Check in after the visit", href: "/providers#follow-up" },
];

export function HeroSection() {
  const copy = homeCopy.hero;

  return (
    <section id="hero" className={styles.hero} aria-labelledby="home-title">
      <header className={`site-frame ${styles.masthead}`}>
        <h1 id="home-title">
          <span>Build the systems</span>{" "}<span>your care team{" "}<span className={styles.lastWords}>runs on.</span></span>
        </h1>
        <div className={styles.intro}>
          <p>{copy.body}</p>
          <div className={styles.actions}>
            <Link href={demoLink.href} className={buttonVariants({ size: "marketing" })}>
              {copy.primary} <ArrowRight aria-hidden="true" />
            </Link>
            <Link href="/platform" className={styles.platformLink}>{copy.secondary}</Link>
          </div>
        </div>
      </header>
      <nav className={styles.journey} aria-label="Explore provider workflows">
        <picture className={styles.illustration}>
          <source media="(max-width: 36em)" srcSet={mobileScene.src} width={mobileScene.width} height={mobileScene.height} />
          <source srcSet={`${panoramaMedium.src} ${panoramaMedium.width}w, ${panorama.src} ${panorama.width}w`} sizes="(min-width: 132rem) 132rem, 100vw" />
          <Image src={panorama} alt="" unoptimized loading="eager" fetchPriority="high" />
        </picture>
        <ul role="list">
          {workflows.map(({ title, href }) => (
            <li key={href}>
              <Link href={href} className={styles.stop}>
                <span className={styles.caption}>
                  <span>{title}</span><ArrowRight aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  );
}
