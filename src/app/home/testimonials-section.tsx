import { customerStories } from "../customer-stories";
import { homeCopy } from "../home-copy";
import styles from "./testimonials.module.css";

export function TestimonialsSection() {
  return (
    <section id="testimonials" aria-labelledby="testimonials-title" className={styles.section}>
      <div className="site-frame">
        <h2 id="testimonials-title" className={styles.title}>{homeCopy.testimonials.title}</h2>
        {customerStories.map(({ name, role, quote, source, link }) => (
          <figure key={name} className={styles.story}>
            <figcaption className={styles.byline}>
              <strong>{name}</strong>
              <span>{role}</span>
            </figcaption>
            <div className={styles.excerpt}>
              <blockquote cite={source}>“{quote}”</blockquote>
              <a href={source} className={styles.source}>{link}</a>
            </div>
          </figure>
        ))}
      </div>
    </section>
  );
}
