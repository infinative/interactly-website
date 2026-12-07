import Link from "next/link";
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
          <p className={styles.audience}>{copy.eyebrow} (health plans and insurers)</p>
          <h2 id="payers-title">{copy.title}</h2>
          <p className={styles.body}>{copy.body}</p>
        </header>
        <nav className={styles.topics} aria-label="Member services topics">
          <Link className={styles.overview} href="/health-plans#member-services">
            {copy.link}
          </Link>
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
