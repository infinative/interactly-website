"use client";

import { Tabs } from "@base-ui/react/tabs";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { platformFeature, platformProducts } from "@/components/site-nav/content";
import { homeCopy } from "../home-copy";
import styles from "./platform.module.css";

const [builder, pulse] = platformProducts;

function AppointmentMap() {
  return (
    <figure className={styles.canvas} aria-label="An appointment change branches into scheduling or clinical review">
      <div className={styles.diagram}>
        <div className={styles.inputNode}>
          Appointment change
        </div>
        <div className={styles.decision}>
          What does the patient need?
        </div>
        <ul className={styles.branches} role="list">
          <li>
            <span>Scheduling request</span>
            <strong>Update the visit time</strong>
          </li>
          <li>
            <span>Clinical question</span>
            <strong>Hand off to a clinician</strong>
          </li>
        </ul>
      </div>
    </figure>
  );
}

const visitSteps = [
  { time: "Before", title: "Patient history", detail: "Review recent conversations." },
  { time: "During", title: "Team guidance", detail: "Look up a question in the field." },
  { time: "After", title: "Visit notes", detail: "Review the record of the visit." },
];

function VisitBrief() {
  return (
    <div className={styles.paperStage}>
      <figure className={styles.brief}>
        <figcaption>Home visit brief</figcaption>
        <ol role="list">
          {visitSteps.map(({ time, title, detail }) => (
            <li key={time}>
              <span>{time}</span>
              <div>
                <strong>{title}</strong>
                <p>{detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </figure>
    </div>
  );
}

export function PlatformSection() {
  const copy = homeCopy.platform;

  return (
    <section id="platform" aria-labelledby="platform-title" className={styles.section}>
      <div className={`site-frame ${styles.frame}`}>
        <header className={styles.heading}>
          <div>
            <p className={styles.eyebrow}>{copy.eyebrow}</p>
            <h2 id="platform-title">{copy.title}</h2>
          </div>
          <p className={styles.deck}>{copy.body}</p>
        </header>

        <Tabs.Root defaultValue="builder" className={styles.workbench}>
          <Tabs.List className={styles.tabList} aria-label="Explore the platform products" activateOnFocus>
            <Tabs.Tab value="builder" className={styles.tab}>{builder.title}</Tabs.Tab>
            <Tabs.Tab value="pulse" className={styles.tab}>{pulse.title}</Tabs.Tab>
          </Tabs.List>
          {/* Both scenes size the same grid cell. Base UI makes the inactive scene inert. */}
          <div className={styles.sceneStack}>
            <Tabs.Panel value="builder" className={styles.scene} keepMounted hidden={false}>
              <div className={styles.description}>
                <h3>Route an appointment change.</h3>
                <p>{copy.builderBody}</p>
                <Link className={buttonVariants({variant: "outline", className: styles.productLink})} href={builder.href}>
                  Explore {builder.title}<ArrowRight data-icon="inline-end" aria-hidden="true" />
                </Link>
              </div>
              <AppointmentMap />
            </Tabs.Panel>
            <Tabs.Panel value="pulse" className={styles.scene} keepMounted hidden={false}>
              <div className={styles.description}>
                <h3>Prepare for a home visit.</h3>
                <p>{copy.pulseBody}</p>
                <Link className={buttonVariants({variant: "outline", className: styles.productLink})} href={pulse.href}>
                  Explore {pulse.title}<ArrowRight data-icon="inline-end" aria-hidden="true" />
                </Link>
              </div>
              <VisitBrief />
            </Tabs.Panel>
          </div>
        </Tabs.Root>

        <Link className={styles.exampleLink} href={platformFeature.href}>
          {copy.exampleLink}<ArrowRight aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
