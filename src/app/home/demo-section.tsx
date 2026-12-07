import Link from "next/link";
import { demoLink } from "@/components/site-nav/content";
import { buttonVariants } from "@/components/ui/button";
import { homeCopy } from "../home-copy";
import styles from "./demo.module.css";

export function DemoSection() {
  return (
    <section id="demo" aria-labelledby="demo-title" className={styles.section}>
      <div className={`site-frame ${styles.layout}`}>
        <h2 id="demo-title" className={styles.title}>{homeCopy.demo.title}</h2>
        <Link href={demoLink.href} className={buttonVariants({ size: "lg", className: styles.action })}>
          {homeCopy.demo.link}
        </Link>
      </div>
    </section>
  );
}
