import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { demoLink } from "@/components/site-nav/content";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { homeCopy } from "../home-copy";
import styles from "./demo.module.css";

export function DemoSection() {
  return (
    <section id="demo" aria-labelledby="demo-title" className={styles.section}>
      <div className={`site-frame ${styles.layout}`}>
        <h2 id="demo-title" className={styles.title}>{homeCopy.demo.title}</h2>
        <Link href={demoLink.href} className={cn(buttonVariants({ size: "marketing", variant: "outline" }))}>
          {homeCopy.demo.link} <ArrowUpRight aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
