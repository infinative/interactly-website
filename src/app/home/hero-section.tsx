import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { demoLink } from "@/components/site-nav/content";
import { homeCopy } from "../home-copy";
import { ReferralDesk } from "./referral-desk";
import styles from "./hero.module.css";

export function HeroSection() {
  const copy = homeCopy.hero;
  return (
    <section id="hero" aria-labelledby="home-title" className="site-frame">
      <div className={styles.layout}>
        <header className={styles.intro}>
          <h1 id="home-title"><span>Build the systems</span>{" "}<span>your care team</span>{" "}<span>runs on.</span></h1>
          <p>{copy.body}</p>
          <div className={styles.actions}>
            <Link href={demoLink.href} className={cn(buttonVariants({ size: "marketing" }))}>
              {copy.primary} <ArrowUpRight aria-hidden="true" />
            </Link>
            <Link href="/platform" className={cn(buttonVariants({ variant: "outline", size: "marketing" }))}>
              {copy.secondary}
            </Link>
          </div>
        </header>
        <ReferralDesk />
      </div>
    </section>
  );
}
