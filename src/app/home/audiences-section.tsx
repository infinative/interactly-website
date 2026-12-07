import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { homeCopy } from "../home-copy";
import styles from "../home.module.css";

export function AudiencesSection() {
  return (
    <div className={styles.band}>
      <div className={`site-frame ${styles.audiences}`}>
        {homeCopy.audiences.map(({ id, title, body, href }) => (
          <section key={id} id={id} aria-labelledby={`${id}-title`}>
            <h2 id={`${id}-title`}>
              <Link href={href} className={styles.introLink}>
                {title} <ArrowRight aria-hidden="true" />
              </Link>
            </h2>
            <p>{body}</p>
          </section>
        ))}
      </div>
    </div>
  );
}
