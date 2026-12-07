"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Plus, X } from "lucide-react";
import { gsap } from "gsap";
import { Button } from "@/components/ui/button";
import milo from "./milo.svg";
import styles from "./referral-desk.module.css";

export function ReferralDesk() {
  const [included, setIncluded] = useState(false);
  const sheet = useRef<HTMLDivElement>(null);
  const companion = useRef<HTMLDivElement>(null);
  const movement = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => () => { movement.current?.kill(); }, []);

  function changeReferral() {
    setIncluded(value => !value);
    movement.current?.kill();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    movement.current = gsap.timeline({ defaults: { ease: "power2.out" } })
      .fromTo(sheet.current, { y: 12 }, { y: 0, duration: .38, clearProps: "transform" })
      .fromTo(companion.current, { y: 0, rotate: 0 }, { y: -5, rotate: -3, duration: .16, yoyo: true, repeat: 1, clearProps: "transform" }, .04);
  }

  return (
    <div className={styles.example}>
      <figure className={styles.desk} data-included={included} aria-labelledby="referral-desk-title">
        <figcaption className={styles.deskTitle} id="referral-desk-title">Referral intake example</figcaption>
        <div className={styles.worktop}>
          <div className={styles.folder}>
            <div className={styles.folderBack} aria-hidden="true" />
            <div className={styles.paperPile} aria-hidden="true" />
            <div className={styles.paperSlide} ref={sheet}>
              <div className={styles.paper}>
                <span className={styles.clip} aria-hidden="true" />
                <div className={styles.paperTitle}>Referral</div>
                <dl className={styles.fields}>
                  <div><dt>Visit type</dt><dd>Follow-up</dd></div>
                  <div><dt>Reason for visit</dt><dd>
                    <Button className={styles.editField} type="button" variant="ghost" onClick={changeReferral}
                      aria-label={included ? "Remove visit reason" : "Add visit reason"}>
                      {included ? <>Review lab results <X aria-hidden="true" /></> : <>Add visit reason <Plus aria-hidden="true" /></>}
                    </Button>
                    <noscript>Missing<style>{`.${styles.desk} .${styles.editField}{display:none}`}</style></noscript>
                  </dd></div>
                </dl>
              </div>
            </div>
            <div className={styles.folderFront} aria-hidden="true" />
          </div>
          <div className={styles.milo}>
            <div ref={companion} className={styles.character}><Image src={milo} alt="" unoptimized /></div>
            <span>Milo <span>Intake agent</span></span>
          </div>
        </div>
        <div className={styles.controlRail}>
          <div className={styles.destination} role="status" aria-live="polite" aria-atomic="true">
            <span className={styles.destinationLabel}>{included ? "Referral complete" : "Visit reason missing"}</span>
            <ArrowRight aria-hidden="true" /><span className="sr-only">Routed to </span>
            <strong>{included ? "Scheduling queue" : "Intake coordinator"}</strong>
          </div>
        </div>
      </figure>
    </div>
  );
}
