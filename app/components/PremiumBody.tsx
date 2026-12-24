'use client';

import { useEffect, useState } from 'react';
import { useReportCommerce } from './ReportCommerce';
import { useAuth } from './AuthProvider';

/**
 * Reports whose remaining sections unlock on the page itself. Must match the
 * sections stored for that slug in functions/api/report-body.js. Every other
 * paid report is delivered as a PDF, so its box lists what the buyer receives.
 */
const ON_PAGE_SECTIONS: Record<string, string[]> = {
  'india-fab-ecosystem': [
    '04 · Water, power & land',
    '05 · The packaging layer',
    '06 · Who captures the value',
    '07 · The talent constraint',
    '08 · Second-order effects',
    '09 · What to watch · references',
  ],
};

interface Props { pages?: number; hasDeck?: boolean }

export function PremiumBody({ pages, hasDeck }: Props) {
  const { slug, entitled, checking, priceLabel, purchase, busy, hasData } = useReportCommerce();
  const { accessToken, user } = useAuth();
  const [html, setHtml] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!entitled || html) return;
    let cancelled = false;
    setLoading(true);
    fetch(`/api/report-body?report=${encodeURIComponent(slug)}`, {
      headers: accessToken ? { Authorization: `Bearer ${accessToken}` } : {},
    })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => { if (!cancelled && d?.html) setHtml(d.html); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, [entitled, slug, accessToken, html]);

  if (entitled) {
    if (loading) return <p className="serif" style={{ color: 'var(--text-muted)' }}>Loading the full report…</p>;
    if (html) return <div dangerouslySetInnerHTML={{ __html: html }} />;
    return null;
  }

  // Paywall (not entitled)
  const sections = ON_PAGE_SECTIONS[slug];
  const included = [
    ...(sections ?? []),
    pages ? `Full ${pages}-page report (PDF)` : 'Full report (PDF)',
    ...(hasDeck ? ['Investor briefing deck (PPTX)'] : []),
    ...(hasData ? ['Data workbook (Excel) with the Report + Data option'] : []),
    'Lifetime access from your account',
  ];
  return (
    <div className="premium-gate" aria-label="The rest of this report is premium">
      <div className="premium-fade" aria-hidden="true" />
      <div className="premium-card">
        <div className="pg-kicker">Continue reading</div>
        <h3 className="pg-title">Unlock the complete report</h3>
        <p className="pg-sub">
          {sections
            ? `You’re reading the free preview. The full analysis continues with ${sections.length} more sections and the downloadable PDF edition.`
            : 'You’re reading the free preview. The full analysis is in the complete PDF edition.'}
        </p>
        <ul className="pg-locked">
          {included.map((s) => <li key={s}><span className="pg-lock">🔒</span>{s}</li>)}
        </ul>
        <button className="btn-ed btn-ed-primary pg-btn" onClick={() => purchase()} disabled={busy || checking}>
          {checking ? 'Checking access…' : busy ? 'Opening checkout…' : `Unlock for ${priceLabel}`} <span className="arr">→</span>
        </button>
        <p className="pg-fine">
          {user ? 'One-time purchase · lifetime access · secure checkout via Razorpay.'
                : 'You’ll be asked to sign in, then complete a one-time secure purchase.'}
        </p>
      </div>
    </div>
  );
}
