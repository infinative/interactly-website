import Image from "next/image";
import { customerLogos } from "../customer-stories";
import { homeCopy } from "../home-copy";
import styles from "./customers.module.css";

export function CustomersSection() {
  return (
    <section id="customers" aria-labelledby="customers-title" className={styles.section}>
      <div className="site-frame">
        <h2 id="customers-title">{homeCopy.customers.title}</h2>
        <ul className={styles.logos} role="list">
          {customerLogos.map(({ name, image }) => (
            <li key={name}>
              <Image src={image} alt={name} unoptimized />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
