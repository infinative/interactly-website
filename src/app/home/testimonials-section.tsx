import { customerStories } from "../customer-stories";
import styles from "./testimonials.module.css";

export function TestimonialsSection() {
  return (
    <section id="testimonials" aria-labelledby="testimonials-title" className={styles.section}>
      <div className={`site-frame ${styles.layout}`}>
        <h2 id="testimonials-title" className={styles.title}>Customer stories</h2>
        <div className={styles.stories}>
          {customerStories.map(({ name, role, quote, source, link }) => (
            <figure key={name} className={styles.story}>
              <blockquote cite={source} className={styles.quote}>
                <p>“{quote}”</p>
              </blockquote>
              <figcaption className={styles.byline}>
                <strong className={styles.name}>{name}</strong>
                <span>{role}</span>
                <a href={source} className={styles.source}>{link}</a>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
