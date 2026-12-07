import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { payerLinks } from "@/components/site-nav/content";
import { homeCopy } from "../home-copy";
import styles from "./payers.module.css";

const payerTopics = payerLinks.filter(({ href }) => href.startsWith("/health-plans#"));

export function PayersSection() {
  const copy = homeCopy.payers;

  return (
    <section id="payers" aria-labelledby="payers-title" className={styles.section}>
      <div className={`site-frame ${styles.layout}`}>
        <header className={styles.intro}>
          <p className={styles.audience}>{copy.eyebrow}</p>
          <h2 id="payers-title">
            <Link className={styles.overview} href="/health-plans#member-services">
              {copy.title} <ArrowRight aria-hidden="true" />
            </Link>
          </h2>
        </header>
        <nav className={styles.topics} aria-label="Member services topics">
          <ul>
            {payerTopics.map(({ href, title }) => (
              <li key={href}><Link href={href}>{title}</Link></li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
