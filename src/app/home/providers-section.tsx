"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ChevronDown } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { providerGroups, referralIntake } from "@/components/site-nav/content";
import { cn } from "@/lib/utils";
import { homeCopy } from "../home-copy";
import styles from "./providers.module.css";

const workflows = providerGroups.flatMap((group) => group.entries);

export function ProvidersSection() {
  const [active, setActive] = useState(referralIntake);
  const copy = homeCopy.providers;

  return (
    <section id="providers" aria-labelledby="providers-title" className={styles.section}>
      <div className={cn("site-frame", styles.frame)}>
        <header className={styles.intro}>
          <div>
            <p className={styles.eyebrow}>{copy.eyebrow}</p>
            <h2 id="providers-title">{copy.title}</h2>
          </div>
          <div className={styles.summary}>
            <p>{copy.body}</p>
            <Link href="/providers" className={buttonVariants({ variant: "link", className: styles.overview })}>
              {copy.link} <ArrowRight aria-hidden="true" data-icon="inline-end" />
            </Link>
          </div>
        </header>

        <div className={styles.workspace}>
          <div className={styles.index}>
            {providerGroups.map((group) => (
              <div key={group.label} className={styles.phase}>
                <h3>{group.label}</h3>
                <ul role="list">
                  {group.entries.map((entry) => (
                    <li key={entry.href} data-active={active.href === entry.href} className={styles.item}>
                      <Link
                        href={entry.href}
                        className={styles.destination}
                        aria-describedby={`provider-steps-${entry.href.split("#")[1]}`}
                        onFocus={() => setActive(entry)}
                        onPointerEnter={(event) => {
                          if (event.pointerType !== "touch") setActive(entry);
                        }}
                      >
                        {entry.title}
                        <ArrowUpRight aria-hidden="true" />
                      </Link>
                      <details className={styles.inlinePreview}>
                        <summary aria-label={`Steps for ${entry.title.toLowerCase()}`}>
                          Steps <ChevronDown aria-hidden="true" />
                        </summary>
                        <ol className={styles.steps}>
                          {entry.steps.map((step) => <li key={step}>{step}</li>)}
                        </ol>
                      </details>
                      <span id={`provider-steps-${entry.href.split("#")[1]}`} className={styles.description}>
                        {entry.detail} {entry.steps.join(". ")}.
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className={styles.stage} aria-hidden="true">
            <div className={styles.sheet}>
              <p className={styles.sheetHeader}>Workflow steps</p>
              <div className={styles.sheets}>
                {workflows.map((entry) => (
                  <div key={entry.href} data-visible={active.href === entry.href} className={styles.sheetBody}>
                    <p className={styles.sheetTitle}>{entry.title}</p>
                    <p className={styles.sheetLead}>{entry.detail}</p>
                    <ol className={styles.steps}>
                      {entry.steps.map((step) => <li key={step}>{step}</li>)}
                    </ol>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
