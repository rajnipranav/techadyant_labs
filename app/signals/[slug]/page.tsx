import type { Metadata } from 'next';
import { clampMeta } from '../../lib/seoText';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { inlineLinks } from '../../lib/inlineLinks';
import { signals as staticSignals, getSignal as staticGetSignal } from '../data';
import { getSignals, getSignalBySlug } from '../../lib/cms';
import { SignalReader } from '../../components/SignalReader';
import { ShareBar } from '../../components/ShareBar';
import { RelatedContent } from '../../components/RelatedContent';
import { MicroFeedback } from '../../components/MicroFeedback';
import { Comments } from '../../components/Comments';
import { getReport } from '../../reports/data';
import { SIGNAL_TO_REPORTS } from '../report-links';
import { SignalAtlasLinks } from '../../research/industrial/Backlinks';
import { liveSignalImage } from '../images';

export async function generateStaticParams() {
  const bySlug = new Map<string, any>(staticSignals.map((s) => [s.slug, s]));
  try {
    const cms = await getSignals();
    for (const s of cms) bySlug.set(s.slug, s);
  } catch {}
  return [...bySlug.keys()].map((slug) => ({ slug }));
}

export async function generateMetadata(
  { params }: { params: Promise<{ slug: string }> }
): Promise<Metadata> {
  const { slug } = await params;
  const s: any = await getSignalBySlug(slug) || staticGetSignal(slug);
  if (!s) return {};
  const base = String(s.title || '').trim();
  const seo = (s.seo || {}) as Record<string, string>;
  const snippet = slug === 'indiaai-mission-gpu-compute-expansion' ? {
    title: 'IndiaAI Mission GPU Expansion: August 2026 Compute Update',
    description: 'Read the August 2026 IndiaAI compute update: GPU pool expansion, subsidised access, service providers and what it means for India’s AI infrastructure.',
  } : undefined;
  // The root layout appends the brand once. Respect CMS search overrides and
  // date-specific snippets without changing the published headline.
  const title = seo.metaTitle || snippet?.title || base;
  // Excerpts run to 300+ characters; clamp at a word boundary so the SERP
  // snippet ends cleanly instead of wherever Google cuts it.
  const description = clampMeta(seo.metaDescription || snippet?.description || (s.excerpt && String(s.excerpt).trim())
    || `${base} — an India industrial-systems signal from Techadyant Labs: what changed, why it matters, and what to watch.`);
  const url = `https://labs.techadyant.com/signals/${slug}/`;
  const img = await liveSignalImage(s.no);
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, type: 'article', siteName: 'Techadyant Labs', images: [img ? { url: img.src, type: 'image/webp', alt: img.alt } : { url: '/og/default.png', width: 1200, height: 630, alt: base }] },
    twitter: { card: 'summary_large_image', title, description, images: [img ? img.src : '/og/default.png'] },
    // Lets Google use the large image in Discover and rich results.
    ...(img ? { robots: { googleBot: { 'max-image-preview': 'large' as const } } } : {}),
  };
}

export default async function SignalPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s: any = await getSignalBySlug(slug) || staticGetSignal(slug);
  if (!s) notFound();

  const breadcrumbJsonLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://labs.techadyant.com/' },
      { '@type': 'ListItem', position: 2, name: 'Signals', item: 'https://labs.techadyant.com/signals/' },
      { '@type': 'ListItem', position: 3, name: s.title, item: `https://labs.techadyant.com/signals/${s.slug}/` },
    ],
  });

  const img = await liveSignalImage(s.no);
  const signalJsonLd = s.status === 'live'
    ? JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: s.title,
        description: s.excerpt,
        inLanguage: 'en-IN',
        datePublished: s.date,
        dateModified: s.date,
        isAccessibleForFree: true,
        url: `https://labs.techadyant.com/signals/${s.slug}/`,
        ...(img ? { image: [img.src] } : {}),
        author: {
          '@type': 'Organization',
          name: 'Techadyant Labs',
          url: 'https://labs.techadyant.com',
        },
        publisher: {
          '@type': 'Organization',
          name: 'Techadyant Labs',
          url: 'https://labs.techadyant.com',
          logo: { '@type': 'ImageObject', url: 'https://labs.techadyant.com/logo.png' },
        },
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': `https://labs.techadyant.com/signals/${s.slug}/`,
        },
      })
    : null;

  return (
    <article>
      {breadcrumbJsonLd && (
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd }}
        />
      )}
      {signalJsonLd && (
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: signalJsonLd }}
        />
      )}
      <header className="report-hero">
        <div className="inner" style={{ maxWidth: 820 }}>
          <div className="ed-breadcrumb">
            <Link href="/">Home</Link><span className="sep">/</span>
            <Link href="/signals/">Signals</Link><span className="sep">/</span>
            <span>{s.no}</span>
          </div>
          <div className="r-tag">
            {s.status === 'live' ? '◆ Live signal' : s.status === 'monitoring' ? '◇ Monitoring' : '◇ Draft'}
            {' · '}{s.domain}
          </div>
          <h1 style={{ fontSize: 'clamp(28px,3.6vw,42px)' }}>{s.title}</h1>
          <div className="report-byline">
            <div><div className="bk">Reference</div><div className="bv">{s.no}</div></div>
            <div><div className="bk">Domain</div><div className="bv">{s.domain}</div></div>
            <div><div className="bk">Dated</div><div className="bv">{s.dateLabel ?? s.date_label}</div></div>
            {(((s.readingTime ?? s.reading_time) || '') as string).trim() && <div><div className="bk">Read</div><div className="bv">{s.readingTime ?? s.reading_time}</div></div>}
          </div>
        </div>
      </header>

      <div className="wrap-narrow" style={{ paddingTop: 48, paddingBottom: 64 }}>
        {s.takeaways && s.takeaways.length > 0 && !(['monitoring','placeholder'].includes(s.status)) && (
          <div className="exec-summary">
            <div className="es-label">Signal in brief</div>
            <ul>
              {s.takeaways.map((t: string, i: number) => <li key={i}>{t}</li>)}
            </ul>
          </div>
        )}

        {s.status !== 'placeholder' && ((s.takeaways && s.takeaways.length > 0) || (s.sources && s.sources.length > 0)) && (
          <div style={{
            border: '1px solid color-mix(in srgb, var(--brass) 25%, transparent)',
            background: 'color-mix(in srgb, var(--brass) 6%, transparent)',
            color: 'var(--text-body)',
            padding: '18px 20px',
            borderRadius: 12,
            marginBottom: 22,
            fontSize: 15,
            lineHeight: 1.55,
          }}>
            {s.takeaways && s.takeaways.length > 0 ? (
              <>
                <div style={{ textTransform: 'uppercase', letterSpacing: '.12em', fontSize: 11, color: 'var(--accent, var(--brass))', marginBottom: 8 }}>Key claims</div>
                <ul style={{ margin: 0, paddingLeft: 18 }}>
                  {s.takeaways.map((t: string, i: number) => <li key={i} style={{ marginBottom: 6 }}>{t}</li>)}
                </ul>
              </>
            ) : null}
            {s.sources && s.sources.length > 0 ? (
              <>
                <div style={{ textTransform: 'uppercase', letterSpacing: '.12em', fontSize: 11, color: 'var(--accent, var(--brass))', marginTop: 12, marginBottom: 8 }}>Primary sources</div>
                <ul style={{ margin: 0, paddingLeft: 18 }}>
                  {s.sources.map((src: any, i: number) => {
                    // Text sources read "Publisher (date): https://...". Show the publisher as the link.
                    const m = typeof src === 'string' ? src.match(/^(.+?):?\s+(https?:\/\/\S+)$/) : null;
                    const title = m ? m[1] : typeof src === 'string' ? src : (src?.title || src?.url || JSON.stringify(src));
                    const href = m ? m[2] : typeof src === 'string' ? src : (src?.url || '');
                    return (
                      <li key={i} style={{ marginBottom: 6 }}>
                        {/^https?:\/\//i.test(href) ? <a href={href} target="_blank" rel="noreferrer" style={{ color: 'inherit', textDecoration: 'underline' }}>{title}</a> : <span>{title}</span>}
                      </li>
                    );
                  })}
                </ul>
              </>
            ) : null}
          </div>
        )}

        {img && (
          <figure style={{ margin: '0 0 28px' }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={img.src} alt={img.alt} width={1200} height={675} loading="lazy" decoding="async"
              style={{ width: '100%', height: 'auto', display: 'block', borderRadius: 12, border: '1px solid var(--border, rgba(255,255,255,.12))' }} />
            <figcaption style={{ fontSize: 12, color: 'var(--text-dim, #9aa3b2)', marginTop: 8 }}>Illustration: Techadyant Labs</figcaption>
          </figure>
        )}

        <SignalReader />

        <div className="report-body" style={{ padding: 0 }}>
          {s.body ? (
            s.body.map((blk: { type: string; text?: string; items?: string[]; src?: string; alt?: string; caption?: string; value?: string; label?: string; note?: string; headers?: string[]; rows?: string[][] }, i: number) => {
              if (blk.type === 'h' || blk.type === 'h2') return <h3 key={i} className="serif">{blk.text}</h3>;
              if (blk.type === 'list')
                return <ul key={i}>{blk.items?.map((it: string, j: number) => <li key={j}>{inlineLinks(it)}</li>)}</ul>;
              if (blk.type === 'quote')
                return (
                  <blockquote key={i} style={{ borderLeft: '3px solid var(--accent, var(--brass))', paddingLeft: 18, margin: '24px 0', fontStyle: 'italic', fontSize: 18, lineHeight: 1.55, color: 'var(--text-body)' }}>
                    {inlineLinks(blk.text)}
                  </blockquote>
                );
              if (blk.type === 'img')
                return (
                  <figure key={i} style={{ margin: '26px 0' }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={blk.src} alt={blk.alt || ''} loading="lazy" style={{ width: '100%', height: 'auto', borderRadius: 10, border: '1px solid var(--border, rgba(255,255,255,.1))' }} />
                    {blk.caption ? <figcaption style={{ fontSize: 12, color: 'var(--text-dim, #c7c7d2)', marginTop: 8, textAlign: 'center' }}>{inlineLinks(blk.caption)}</figcaption> : null}
                  </figure>
                );
              if (blk.type === 'stat')
                return (
                  <div key={i} className="pull-stat" style={{ gridTemplateColumns: '1fr', margin: '28px 0' }}>
                    <div className="ps">
                      <div className="n">{blk.value}</div>
                      <div className="l" style={{ fontWeight: 600, color: 'var(--text)' }}>{blk.label}</div>
                      {blk.note && <div className="l" style={{ marginTop: 4 }}>{blk.note}</div>}
                    </div>
                  </div>
                );
              if (blk.type === 'table')
                return (
                  <div key={i} style={{ overflowX: 'auto', margin: '28px 0', border: '1px solid var(--rule)', borderRadius: 10, background: 'var(--surface)' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14.5 }}>
                      <thead>
                        <tr style={{ borderBottom: '1px solid var(--rule)', textAlign: 'left' }}>
                          {blk.headers?.map((h: string, hi: number) => (
                            <th key={hi} style={{ padding: '12px 16px', color: 'var(--brass-cream)', fontFamily: 'var(--font-inter, sans-serif)', fontWeight: 600 }}>{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {blk.rows?.map((row: string[], ri: number) => (
                          <tr key={ri} style={{ borderBottom: ri === (blk.rows?.length || 0) - 1 ? 'none' : '1px solid var(--rule)' }}>
                            {row.map((cell: string, ci: number) => (
                              <td key={ci} style={{ padding: '12px 16px', verticalAlign: 'top', color: 'var(--text)' }}>{inlineLinks(cell)}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                );
              return <p key={i}>{inlineLinks(blk.text)}</p>;
            })
          ) : (
            <p className="serif" style={{ fontStyle: 'italic', color: 'var(--text-muted)' }}>
              {s.excerpt}
            </p>
          )}
        </div>

        <div style={{ marginTop: 40, marginBottom: 8 }}>
          <ShareBar title={s.title} />
        </div>

        {SIGNAL_TO_REPORTS[s.slug] && SIGNAL_TO_REPORTS[s.slug].length ? (
          <div style={{ marginTop: 34, border: '1px solid color-mix(in srgb, var(--brass) 30%, transparent)', background: 'color-mix(in srgb, var(--brass) 5%, transparent)', borderRadius: 14, padding: '20px 22px' }}>
            <div style={{ textTransform: 'uppercase', letterSpacing: '.12em', fontSize: 11, color: 'var(--accent, var(--brass))', marginBottom: 12 }}>The full report</div>
            {SIGNAL_TO_REPORTS[s.slug].map((rs: string) => {
              const r = getReport(rs);
              if (!r) return null;
              return (
                <Link key={rs} href={`/reports/${rs}/`} style={{ display: 'block', marginBottom: 10, color: 'inherit', textDecoration: 'none' }}>
                  <div style={{ fontSize: 17, fontWeight: 600, lineHeight: 1.4, marginBottom: 4 }}>{r.title}</div>
                  <span style={{ color: 'var(--accent, var(--brass))', fontSize: 14 }}>Read the full report →</span>
                </Link>
              );
            })}
          </div>
        ) : null}

        <SignalAtlasLinks slug={s.slug} />

        <div className="report-cta" style={{ padding: 0, marginTop: 48 }}>
          <div className="report-cta-inner">
            <div>
              <h3>Track the systems we watch</h3>
              <p>Signals, reports and briefings on India’s industrial transformation.</p>
            </div>
            <Link href="/#subscribe" className="btn-ed btn-ed-primary">Subscribe <span className="arr">→</span></Link>
          </div>
        </div>
      </div>

      {s.status !== 'placeholder' && (
        <section className="wrap-narrow" style={{ paddingTop: 8, paddingBottom: 8 }}>
          <MicroFeedback contentType="signal" contentId={s.slug} prompt="Was this signal useful?" />
        </section>
      )}

      <RelatedContent kind="signal" slug={s.slug} domain={s.domain} />
      <Comments />
    </article>
  );
}
