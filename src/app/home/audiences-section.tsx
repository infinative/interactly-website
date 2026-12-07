import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import styles from "./audiences.module.css";

const noShowRates = [
  { period: "January 2026", rate: 15, approximate: true, visits: "About 68 of 456 visits" },
  { period: "June 8–19, 2026", rate: 6.6, approximate: false, visits: "30 of 456 visits" },
];

const axisMaximum = 20;

function numericParts(text: string) {
  return text.split(/(\d+(?:[.–]\d+)*)/).map((part, index) =>
    index % 2 === 1 ? <span className={styles.digits} key={index}>{part}</span> : part
  );
}

export function ProvidersSection() {
  return (
    <section id="providers" className={styles.providers} aria-labelledby="providers-title">
      <div className={`site-frame ${styles.providerLayout}`}>
        <div className={styles.providerIntro}>
          <p className={styles.audience}>For providers</p>
          <h2 id="providers-title">Fewer missed appointments.</h2>
          <p className={styles.body}>
            Capital Nephrology Medical Group replaced overlapping reminder tools
            with one workflow. Interactly calls to remind patients and confirm
            visits, then records the response in the scheduling system.
          </p>
          <Link href="/providers" className={styles.link}>
            Explore provider workflows <ArrowRight aria-hidden="true" />
          </Link>
        </div>
        <figure className={styles.outcome}>
          <figcaption>Appointment no-show rate</figcaption>
          <dl className={styles.measurements}>
            {noShowRates.map(({ period, rate, approximate, visits }) => (
              <div className={styles.measurement} key={period}>
                <dt>{numericParts(period)}</dt>
                <dd>
                  <div className={styles.valueLine}>
                    <data value={rate} className={styles.rate}>
                      {approximate && <><span aria-hidden="true">≈</span><span className="sr-only">About </span></>}
                      <span className={styles.digits}>{rate}</span>%
                    </data>
                    <span className={styles.sample}>{numericParts(visits)}</span>
                  </div>
                  <div className={styles.track} aria-hidden="true">
                    <span style={{ inlineSize: `${(rate / axisMaximum) * 100}%` }} />
                  </div>
                </dd>
              </div>
            ))}
          </dl>
          <div className={styles.axis} aria-hidden="true">
            {[0, axisMaximum / 2, axisMaximum].map((tick) => (
              <span key={tick}><span className={styles.digits}>{tick}</span>%</span>
            ))}
          </div>
          <a className={styles.link} href="https://www.interactly.ai/case-studies/capital-nephrology-no-show-reduction">
            Read the Capital Nephrology story <ArrowUpRight aria-hidden="true" />
          </a>
        </figure>
      </div>
    </section>
  );
}

export function PayersSection() {
  return (
    <section id="payers" className={styles.payers} aria-labelledby="payers-title">
      <div className={`site-frame ${styles.payerLayout}`}>
        <h2 id="payers-title">For payers</h2>
        <p className={styles.body}>
          A coverage question may need a member services representative or a specialist.
        </p>
        <Link className={styles.link} href="/health-plans">
          Explore member services <ArrowRight aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
