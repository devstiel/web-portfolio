import Link from "next/link";
import { works } from "@/data/portfolioData";
import { projectMedia } from "@/data/portfolioMedia";
import Image from "next/image";
import CheckoutLab from "./CheckoutLab";
import styles from "./WorkGrid.module.css";

export default function WorkGrid() {
  const byTheme = Object.fromEntries(works.map((work) => [work.theme, work]));
  const {
    qa,
    analytics: pln,
    creative: its,
    illustration: commission,
  } = byTheme;
  const report = projectMedia[pln.slug].gallery[1];
  const art = projectMedia[its.slug].gallery.slice(0, 4);
  return (
    <div className={styles.grid}>
      <article className={styles.feature} data-work={qa.slug}>
        <div>
          <p className="eyebrow">01 / {qa.company} · Product QA</p>
          <h3>{qa.title}</h3>
          <p>{qa.summary}</p>
          <Link href={`/work/${qa.slug}`} className="text-link">
            See my testing approach ↗
          </Link>
        </div>
        <CheckoutLab />
      </article>
      <article data-work={pln.slug}>
        <Link className={styles.card} href={`/work/${pln.slug}`}>
          <div className={styles.report}>
            <div>
              <p className="eyebrow">December 2025</p>
              <strong>39,349</strong>
              EV charging transactions
            </div>
            <Image
              src={report.src}
              alt={report.alt}
              width={report.width}
              height={report.height}
              sizes="(max-width:760px) 40vw, 240px"
            />
          </div>
          <p className="eyebrow">02 / {pln.company} · Business analysis</p>
          <h3>{pln.title}</h3>
          <p>{pln.summary}</p>
          <span className="text-link">Explore the reports ↗</span>
        </Link>
      </article>
      <article data-work={its.slug}>
        <div className={styles.art}>
          {art.map((asset) => (
            <a
              href={asset.src}
              key={asset.src}
              target="_blank"
              rel="noreferrer"
              aria-label={`View full illustration in new tab. ${asset.alt}`}
            >
              <Image
                src={asset.src}
                alt={asset.alt}
                width={asset.width}
                height={asset.height}
                sizes="(max-width:760px) 24vw, 150px"
              />
            </a>
          ))}
        </div>
        <Link className={styles.card} href={`/work/${its.slug}`}>
          <p className="eyebrow">03 / ITS · Creative leadership</p>
          <h3>{its.title}</h3>
          <p>{its.summary}</p>
          <span className="text-link">
            Meet the team &amp; see illustrations ↗
          </span>
        </Link>
      </article>
      <article className={styles.credit} data-work={commission.slug}>
        <p className="eyebrow">Commission · {commission.year}</p>
        <Link href={`/work/${commission.slug}`}>
          {commission.title} — project brief ↗
        </Link>
      </article>
    </div>
  );
}
