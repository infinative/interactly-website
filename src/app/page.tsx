import { HeroSection } from "./home/hero-section";
import { HomeSections } from "./home-sections";
import styles from "./home.module.css";

export default function Home() {
  return (
    <main id="preview" className={styles.home}>
      <HeroSection />
      <HomeSections />
    </main>
  );
}
