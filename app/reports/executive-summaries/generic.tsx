import Link from 'next/link';
import styles from './executive-summary.module.css';
import type { ExecData } from './generic-data';

const SITE = 'https://labs.techadyant.com';

function inr(n: number) {
  return '₹' + n.toLocaleString('en-IN');
}

function jsonLd(d: ExecData) {
  const reportUrl = `/reports/${d.slug}/`;
  const summaryUrl = `${reportUrl}executive-summary/`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        name: 'Techadyant Labs',
        url: SITE,
        logo: `${SITE}/assets/logo.png`,
      },
      {
        '@type': 'Report',
        headline: d.title,
        author: { '@type': 'Organization', name: 'Techadyant Labs' },
        publisher: { '@type': 'Organization', name: 'Techadyant Labs' },
        datePublished: d.publishedISO,
        dateModified: d.publishedISO,
        description: d.subtitle,
        url: SITE + summaryUrl,
        image: d.cover,
      },
      {
        '@type': 'FAQPage',
        mainEntity: d.faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
          { '@type': 'ListItem', position: 2, name: 'Reports', item: `${SITE}/reports/` },
          { '@type': 'ListItem', position: 3, name: d.title, item: SITE + reportUrl },
          { '@type': 'ListItem', position: 4, name: 'Executive Summary', item: SITE + summaryUrl },
        ],
      },
    ],
  };
}

export function GenericSummary({ d }: { d: ExecData }) {
  const reportUrl = `/reports/${d.slug}/`;
  let n = 0;
  const num = () => String(++n).padStart(2, '0');

  return (
    <div className={styles.sumWrap}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(d)) }} />
      <Link href={reportUrl} className={styles.backLink}>
        ← Back to the full report
      </Link>

      <header className={styles.hero}>
        <div className={styles.heroGrid}>
          <div>
            <div className={styles.kicker}>{d.kicker}</div>
            <h1 className={styles.h1}>{d.title}</h1>
            <p className={styles.subtitle}>{d.subtitle}</p>
            <div className={styles.metaRow}>
              <span>Published <b>{d.publishedLabel}</b></span>
              <span>Domain <b>{d.domain}</b></span>
              <span>Reading time <b>{d.readingTime}</b></span>
              <span>Full report <b>{d.pages} pages</b></span>
              <span>Author <b>Techadyant Labs · Research</b></span>
            </div>
          </div>
          <figure className={styles.coverCard}>
            <img src={d.cover} alt={`${d.title} report cover`} loading="eager" />
            <figcaption className={styles.coverCap}>Full report · {d.pages} pages</figcaption>
          </figure>
        </div>
      </header>

      <section className={styles.section} id="thesis">
        <div className={styles.secTitleRow}>
          <span className={styles.secNum}>{num()}</span>
          <h2>The Thesis</h2>
          <span className={styles.secRule} aria-hidden="true" />
        </div>
        <p className={styles.lead}><strong>{d.headline}</strong></p>
        {d.thesis.map((p) => (
          <p key={p} className={styles.lead}>{p}</p>
        ))}
      </section>

      <section className={styles.section} id="key-numbers">
        <div className={styles.secTitleRow}>
          <span className={styles.secNum}>{num()}</span>
          <h2>Key Numbers</h2>
          <span className={styles.secRule} aria-hidden="true" />
        </div>
        <div className={styles.statsGrid}>
          {d.keyNumbers.map((s) => (
            <div className={styles.statCard} key={s.label}>
              <div className={styles.statVal}>{s.val}</div>
              <div className={styles.statLabel}>{s.label}</div>
              <div className={styles.statSrc}>{s.src}</div>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.section} id="findings">
        <div className={styles.secTitleRow}>
          <span className={styles.secNum}>{num()}</span>
          <h2>Key Findings</h2>
          <span className={styles.secRule} aria-hidden="true" />
        </div>
        <div className={styles.findingsGrid}>
          {d.findings.map((f) => (
            <div className={styles.findingCard} key={f.h}>
              <h3>{f.h}</h3>
              <p className={styles.findingClaim}>{f.claim}</p>
              <span className={styles.findingSrc}>[{f.src}]</span>
            </div>
          ))}
        </div>
      </section>

      {d.table ? (
        <section className={styles.section} id="evidence">
          <div className={styles.secTitleRow}>
            <span className={styles.secNum}>{num()}</span>
            <h2>{d.table.title}</h2>
            <span className={styles.secRule} aria-hidden="true" />
          </div>
          {d.table.intro ? <p>{d.table.intro}</p> : null}
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <caption className="sr-only">{d.table.title}</caption>
              <thead>
                <tr>{d.table.head.map((h) => <th key={h}>{h}</th>)}</tr>
              </thead>
              <tbody>
                {d.table.rows.map((r) => (
                  <tr key={r[0]}>{r.map((c, i) => <td key={i}>{c}</td>)}</tr>
                ))}
              </tbody>
            </table>
          </div>
          {d.table.note ? <p className={styles.figcaption}>{d.table.note}</p> : null}
        </section>
      ) : null}

      {d.implications ? (
        <section className={`${styles.section} ${styles.impl}`} id="implications">
          <div className={styles.secTitleRow}>
            <span className={styles.secNum}>{num()}</span>
            <h2>What It Means</h2>
            <span className={styles.secRule} aria-hidden="true" />
          </div>
          {d.implications.map((i) => (
            <p key={i.who}><strong>{i.who}:</strong> {i.text}</p>
          ))}
        </section>
      ) : null}

      {d.watch ? (
        <section className={styles.section} id="watch">
          <div className={styles.secTitleRow}>
            <span className={styles.secNum}>{num()}</span>
            <h2>What to Watch</h2>
            <span className={styles.secRule} aria-hidden="true" />
          </div>
          <ul className={styles.watchList}>
            {d.watch.map((w) => (
              <li key={w.date}>
                <span className={styles.watchDate}>{w.date}</span>
                <div className={styles.watchText}>{w.text}</div>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <section className={`${styles.section} ${styles.faq}`} id="faq">
        <div className={styles.secTitleRow}>
          <span className={styles.secNum}>{num()}</span>
          <h2>Frequently Asked Questions</h2>
          <span className={styles.secRule} aria-hidden="true" />
        </div>
        {d.faqs.map((f) => (
          <details key={f.q}>
            <summary>{f.q}</summary>
            <div className={styles.faqAnswer}><p>{f.a}</p></div>
          </details>
        ))}
      </section>

      <section className={`${styles.section} ${styles.sources}`} id="sources">
        <div className={styles.secTitleRow}>
          <span className={styles.secNum}>{num()}</span>
          <h2>Sources &amp; Methodology</h2>
          <span className={styles.secRule} aria-hidden="true" />
        </div>
        <p style={{ color: 'var(--text-muted)', fontSize: 14.5, lineHeight: 1.7, marginBottom: 14 }}>{d.basis}</p>
        <p style={{ marginTop: 18 }}>
          <Link href="/research/methodology/" style={{ color: 'var(--brass)' }}>
            Read the full methodology and scoring rubrics →
          </Link>
        </p>
      </section>

      <div className={styles.conversionGrid}>
        <div className={styles.buyCard}>
          <h3>{d.title}</h3>
          <div className={styles.price}>
            {inr(d.price)} · {d.pages} pages
          </div>
          <p>
            The full report, with the evidence register, the working verdicts and the sourcing detail behind every figure on this page.
            {d.priceWithData ? ` Report plus data workbook: ${inr(d.priceWithData)}.` : ''}
          </p>
          <Link href={`${reportUrl}#get-report-access`} className={styles.btnPrimary}>
            Get the full report
          </Link>
          <a href={d.previewPdf} className={styles.btnSecondary} download>
            Download the free preview (PDF)
          </a>
        </div>
        <div className={styles.emailGate}>
          <h3>Continue reading</h3>
          <p>
            <Link href={reportUrl} style={{ color: 'var(--brass)' }}>Open the report page</Link>
            {d.related.map((r) => (
              <span key={r.href}>
                {' · '}
                <Link href={r.href} style={{ color: 'var(--brass)' }}>{r.label}</Link>
              </span>
            ))}
          </p>
        </div>
      </div>

      <div className={styles.related}>
        <Link href="/reports/">All reports</Link>
        <Link href="/signals/">Related signals</Link>
        <Link href="/newsletter/">Briefings</Link>
        <Link href="/research/">Research</Link>
      </div>
    </div>
  );
}
