import localFont from "next/font/local";
import { HeroSection } from "./home/hero-section";
import { HomeSections } from "./home-sections";
import styles from "./home.module.css";

const editorial = localFont({
  src: [
    { path: "./home/fonts/instrument-regular.ttf", weight: "400", style: "normal" },
    { path: "./home/fonts/instrument-italic.ttf", weight: "400", style: "italic" },
  ],
  variable: "--font-instrument",
  display: "swap",
});

export default function Home() {
  return (
    <main id="preview" className={`${styles.home} ${editorial.variable}`}>
      <HeroSection />
      <HomeSections />
    </main>
  );
}
