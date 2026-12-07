import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { demoLink } from "@/components/site-nav/content";
import { buttonVariants } from "@/components/ui/button";
import { homeCopy } from "../home-copy";
import styles from "./demo.module.css";

export function DemoSection() {
  return (
    <section id="demo" aria-labelledby="demo-title" className={styles.section}>
      <div className={`site-frame ${styles.layout}`}>
        <h2 id="demo-title" className={styles.title}>{homeCopy.demo.title}</h2>
        <div className={styles.actionLane}>
          <span className={styles.thread} aria-hidden="true" />
          <Link
            href={demoLink.href}
            className={buttonVariants({ size: "marketing", variant: "outline", className: styles.action })}
          >
            {homeCopy.demo.link} <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
