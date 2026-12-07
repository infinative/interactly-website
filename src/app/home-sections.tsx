import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import {
  demoLink,
  platformFeature,
  platformProducts,
  providerGroups,
} from "@/components/site-nav/content";
import { buttonVariants } from "@/components/ui/button";
import { customerLogos, customerStories } from "./customer-stories";
import styles from "./home.module.css";

export function HomeSections() {
  return (
    <>
      <section id="providers" aria-labelledby="providers-title" className={styles.band}>
        <div className={`site-frame ${styles.providerLayout}`}>
          <header className={styles.intro}>
            <p className={styles.label}>For providers</p>
            <h2 id="providers-title">From referral to follow-up.</h2>
            <p>Start with the work your team shares before, during, and after a patient visit.</p>
            <Link href="/providers" className={styles.textLink}>
              Explore provider workflows <ArrowRight aria-hidden="true" />
            </Link>
          </header>
          <div className={styles.pair}>
            {providerGroups.map((group) => (
              <div key={group.label} className={styles.workflowGroup}>
                <h3>{group.label}</h3>
                <ul>
                  {group.entries.map(({ title, href }) => (
                    <li key={href}>
                      <Link href={href}>
                        {title} <ArrowRight aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="platform" aria-labelledby="platform-title" className={styles.band}>
        <div className={`site-frame ${styles.sectionBody}`}>
          <header className={styles.intro}>
            <p className={styles.label}>Platform</p>
            <h2 id="platform-title">How the work gets done.</h2>
          </header>
          <div className={styles.pair}>
            {platformProducts.map(({ title, href, icon: Icon, detail, example }) => (
              <article key={href} className={styles.product}>
                <header>
                  <Icon aria-hidden="true" />
                  <h3>{title}</h3>
                </header>
                <p className={styles.productRole}>{detail}</p>
                <p>{example}</p>
                <Link href={href} className={styles.textLink}>
                  Explore {title} <ArrowRight aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
          <Link href={platformFeature.href} className={styles.textLink}>
            Follow an appointment request <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section id="customers" aria-labelledby="customers-title" className={styles.band}>
        <div className={`site-frame ${styles.sectionBody}`}>
          <h2 className={styles.sectionTitle} id="customers-title">Who works with Interactly</h2>
          <ul className={styles.logoGrid} role="list">
            {customerLogos.map(({ name, image }) => (
              <li key={name}>
                <Image src={image} alt={name} unoptimized className={styles.customerLogo} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="testimonials" aria-labelledby="testimonials-title" className={styles.band}>
        <div className={`site-frame ${styles.sectionBody}`}>
          <h2 className={styles.sectionTitle} id="testimonials-title">What customers say</h2>
          <div className={styles.pair}>
            {customerStories.map(({ name, role, quote, link, source }) => (
              <figure key={name} className={styles.testimonial}>
                <blockquote cite={source}>“{quote}”</blockquote>
                <figcaption>
                  <strong>{name}</strong>
                  <span>{role}</span>
                  <a href={source} className={styles.textLink}>
                    {link} <ArrowUpRight aria-hidden="true" />
                  </a>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section id="payers" aria-labelledby="payers-title" className={styles.band}>
        <div className={`site-frame ${styles.closingRow}`}>
          <header className={styles.intro}>
            <p className={styles.label}>For payers</p>
            <h2 id="payers-title">Member services for health plans.</h2>
            <p>From a member’s first benefits question to a handoff to a specialist, explore the work your health plan coordinates.</p>
          </header>
          <Link href="/health-plans" className={styles.textLink}>
            Explore Interactly for payers <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section id="demo" aria-labelledby="demo-title" className={styles.band}>
        <div className={`site-frame ${styles.closingRow}`}>
          <header className={styles.intro}>
            <h2 id="demo-title">Which workflow would you like to see?</h2>
            <p>Bring a referral, a visit, or a handoff your team handles every day.</p>
          </header>
          <Link href={demoLink.href} className={buttonVariants({ size: "lg", className: "min-h-11" })}>
            {demoLink.title} <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
