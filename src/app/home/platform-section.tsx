import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { platformProducts } from "@/components/site-nav/content";
import { homeCopy } from "../home-copy";
import styles from "../home.module.css";

export function PlatformSection() {
  return (
    <section id="platform" aria-labelledby="platform-title" className={styles.band}>
      <div className={`site-frame ${styles.platform}`}>
        <h2 id="platform-title" className={styles.sectionTitle}>{homeCopy.platform.title}</h2>
        <ul role="list" className={styles.products}>
          {platformProducts.map(({ title, href, detail }) => (
            <li key={href}>
              <h3>
                <Link href={href} className={styles.introLink}>
                  {title} <ArrowRight aria-hidden="true" />
                </Link>
              </h3>
              <p>{detail}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
