import Link from "next/link";
import { ArrowRight, Workflow } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { demoLink, referralIntake } from "@/components/site-nav/content";
import { HomeSections } from "./home-sections";
import styles from "./home.module.css";

export default function Home() {
  return (
    <main id="preview" className="flex-1">
      <section aria-labelledby="home-title" className={styles.hero}>
        <div className={`site-frame ${styles.layout}`}>
          <div className={styles.copy}>
            <h1 id="home-title">
              <span>Build the systems</span>{" "}
              <span>your care team</span>{" "}
              <span>runs on.</span>
            </h1>
            <p>
              With Interactly, your team builds workflows for referral intake,
              visit preparation, and follow-up. You decide which steps an AI agent
              handles and when a coordinator or clinician takes over.
            </p>
            <div className={styles.actions}>
              <Link
                href={demoLink.href}
                className={buttonVariants({ size: "lg" })}
              >
                {demoLink.title}
              </Link>
              <Link
                href="/platform"
                className={buttonVariants({ variant: "ghost", size: "lg" })}
              >
                See how it works <ArrowRight aria-hidden="true" />
              </Link>
            </div>
          </div>

          <figure className={styles.diagram}>
            <figcaption>
              <Workflow aria-hidden="true" />
              {referralIntake.title}
            </figcaption>
            <ol role="list">
              {referralIntake.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </figure>
        </div>
      </section>
      <HomeSections />
    </main>
  );
}
