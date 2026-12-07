import Image, { type StaticImageData } from "next/image";
import { customerStories } from "../customer-stories";
import adityaBansod from "./assets/aditya-bansod.webp";
import benPhillips from "./assets/ben-phillips.webp";
import styles from "./testimonials.module.css";

// Portraits published alongside these testimonials on https://www.interactly.ai/.
const portraits: Readonly<Partial<Record<string, StaticImageData>>> = {
  "Aditya Bansod": adityaBansod,
  "Ben Phillips": benPhillips,
};

export function TestimonialsSection() {
  return (
    <section id="testimonials" aria-labelledby="testimonials-title" className={styles.section}>
      <div className="site-frame">
        <h2 id="testimonials-title" className={styles.title}>Customer stories</h2>
        <div className={styles.stories}>
          {customerStories.map(({ name, role, quote, source, link }) => {
            const portrait = portraits[name];

            return (
              <figure key={name} className={styles.story}>
                <blockquote cite={source} className={styles.quote}>
                  <p>“{quote}”</p>
                </blockquote>
                <figcaption className={styles.byline}>
                  <div className={styles.speaker}>
                    {portrait && (
                      <Image src={portrait} alt="" width={72} height={72} className={styles.portrait} />
                    )}
                    <div>
                      <strong className={styles.name}>{name}</strong>
                      <span>{role}</span>
                    </div>
                  </div>
                  <a href={source} className={styles.source}>{link}</a>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}
