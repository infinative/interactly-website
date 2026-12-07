import Image from "next/image";
import { customerLogos } from "../customer-stories";
import { homeCopy } from "../home-copy";
import styles from "./customers.module.css";

const caseStudy = "https://www.interactly.ai/case-studies/capital-nephrology-no-show-reduction";
const featuredName = "Capital Nephrology Medical Group";

export function CustomersSection() {
  const featured = customerLogos.find((logo) => logo.name === featuredName);
  const otherLogos = customerLogos.filter((logo) => logo.name !== featuredName);

  return (
    <section id="customers" aria-labelledby="customers-title" className={styles.section}>
      <div className="site-frame">
        <h2 id="customers-title" className={styles.title}>{homeCopy.customers.title}</h2>
        <div className={styles.spread}>
          <article className={styles.study} aria-label="Capital Nephrology appointment reminders">
            {featured && (
              <h3 className={styles.stamp}>
                <Image src={featured.image} alt={featured.name} unoptimized />
              </h3>
            )}
            <p className={styles.result}>
              <strong>56%</strong>
              <span>lower appointment no-show rate after reminder and confirmation calls.</span>
            </p>
            <dl className={styles.comparison} aria-label="Appointment no-show rate">
              <div>
                <dt>Jan 2026</dt>
                <dd>About 15%</dd>
              </div>
              <div>
                <dt>Jun 2026</dt>
                <dd>6.6%</dd>
              </div>
            </dl>
            <a href={caseStudy} className={styles.storyLink}>
              Read the Capital Nephrology story
            </a>
          </article>
          <ul className={styles.wall} aria-label="More healthcare organizations" role="list">
            {otherLogos.map(({ name, image }) => (
              <li key={name}>
                <Image src={image} alt={name} unoptimized />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
