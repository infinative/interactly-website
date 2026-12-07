import { customerStories } from "../customer-stories";
import { homeCopy } from "../home-copy";
import styles from "./testimonials.module.css";

export function TestimonialsSection() {
  return (
    <section id="testimonials" aria-labelledby="testimonials-title" className={styles.section}>
      <div className="site-frame">
        <h2 id="testimonials-title" className={styles.title}>{homeCopy.testimonials.title}</h2>
        <div className={styles.stories}>
          {customerStories.map(({ name, role, quote, source, link }) => (
            <figure key={name} className={styles.story}>
              <blockquote cite={source}>“{quote}”</blockquote>
              <figcaption className={styles.byline}>
                <strong>{name}</strong>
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
