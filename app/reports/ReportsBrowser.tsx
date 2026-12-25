'use client';

import { useState } from 'react';
import Link from 'next/link';
import type { ReportMeta } from './data';
import { ReportCover } from '../components/ReportCover';
import { colorFor } from '../signals/palette';
import { formatPrice } from './data';
export { formatPrice } from './data';
const ACCESS = [
  { k: 'all', label: 'All' },
  { k: 'free', label: 'Free' },
  { k: 'paid', label: 'Paid' },
  { k: 'forthcoming', label: 'Forthcoming' },
] as const;
// Outline colour per access tab, so these primary tabs stand out from the theme chips below.
const ACCESS_TONE: Record<string, string> = {
  all: 'var(--text)',
  free: 'var(--data)',
  paid: 'var(--brass)',
  forthcoming: 'var(--data)',
};
type AccessKey = (typeof ACCESS)[number]['k'];

// Roll the ~23 free-text report domains up into 8 parent categories for the theme
// filter (mirrors the Signals page). The granular domain still labels each card.
const REPORT_GROUPS: { label: string; domains: string[] }[] = [
  { label: 'Defence & Security', domains: ['Defence & Dual-Use', 'Aerospace & Defence'] },
  { label: 'Semiconductors', domains: ['Semiconductor Ecosystems', 'Semiconductors'] },
  { label: 'AI & Compute', domains: [
    'AI Infrastructure', 'AI Infrastructure & Cooling', 'AI & Edge AI',
    'Edge AI & Industrial Automation', 'Industrial & Deep Tech',
  ] },
  { label: 'Critical Minerals & Materials', domains: ['Critical Minerals & Strategic Materials'] },
  { label: 'Energy & Clean Tech', domains: [
    'Solar & Clean-Energy Manufacturing', 'Energy Transition & Grid Infrastructure',
    'Clean Energy & Industrial Systems',
  ] },
  { label: 'Tech Sovereignty & Enterprise', domains: [
    'Strategic Technology', 'Technology Sovereignty Opportunity',
    'Enterprise Software Sovereignty', 'Cloud & Enterprise Sovereignty',
  ] },
  { label: 'Manufacturing & Supply Chains', domains: [
    'Critical Manufacturing Dependencies', 'Industrial Waste & Recycling',
    'Space Manufacturing', 'Trade & Carbon Compliance',
  ] },
  { label: 'Infrastructure & Logistics', domains: ['Industrial Infrastructure', 'Logistics & Mobility'] },
];
const GROUP_OF: Record<string, string> = Object.fromEntries(
  REPORT_GROUPS.flatMap((g) => g.domains.map((d) => [d, g.label])),
);
const CATEGORY_LABELS = REPORT_GROUPS.map((g) => g.label);

function chipStyle(active: boolean, tone?: string): React.CSSProperties {
  // Neutral white border (coloured dot still carries the category colour) to cut
  // the rainbow of borders; the active chip fills with its tone so it stays clear.
  return {
    appearance: 'none',
    cursor: 'pointer',
    border: `1.5px solid ${active ? (tone || 'var(--border-strong)') : 'var(--border-strong)'}`,
    background: active ? (tone || 'var(--text, #e9e7e0)') : 'transparent',
    color: active ? 'var(--bg, #0b0b14)' : 'var(--text, #e9e7e0)',
    borderRadius: 999,
    padding: '6px 14px',
    fontSize: 13,
    fontWeight: active ? 700 : 500,
    display: 'inline-flex',
    alignItems: 'center',
    gap: 7,
    transition: 'all .12s',
  };
}

function accessChipStyle(k: string, active: boolean): React.CSSProperties {
  const tone = ACCESS_TONE[k] || '#e9e7e0';
  return {
    appearance: 'none',
    cursor: 'pointer',
    border: `1.5px solid ${tone}`,
    background: active ? tone : 'transparent',
    color: active ? 'var(--bg, #0b0b14)' : tone,
    borderRadius: 999,
    padding: '6px 16px',
    fontSize: 13,
    fontWeight: 700,
    boxShadow: active ? `0 0 0 3px color-mix(in srgb, ${tone} 20%, transparent)` : 'none',
    transition: 'all .12s',
  };
}

function Card({ r }: { r: ReportMeta }) {
  const free = r.access === 'free';
  const soon = r.status === 'forthcoming';
  return (
    <Link href={`/reports/${r.slug}/`} className={`report-card${soon ? ' is-forthcoming' : ''}`}>
      <div className="rc-cover-top">
        {/* @ts-ignore - ReportCover accepts ReportMeta */}
        <ReportCover report={r} variant="card" />
        <span className={`report-card-badge ${soon ? 'badge-soon' : free ? 'badge-free' : 'badge-price'}`}>{soon ? 'Forthcoming' : free ? 'Free' : formatPrice(r)}</span>
      </div>
      <div className="report-card-body">
        <span className="report-card-domain">{r.domain} · {r.publishedLabel}</span>
        <h3>{r.title}</h3>
        <span className="rc-card-sub">{r.subtitle}</span>
        <p className="rc-card-summary">{r.summary}</p>
        <div className="report-card-foot">
          <span className={`report-card-price ${free ? 'is-free' : ''}`}>{free ? 'Free' : formatPrice(r)}</span>
          <span className="report-card-cta">
            {!soon && r.previewObject && !free && <span className="rc-preview-pill">Free preview</span>}
            {soon ? 'View details →' : 'Read report →'}
          </span>
        </div>
      </div>
    </Link>
  );
}

export default function ReportsBrowser({ initialData }: { initialData?: ReportMeta[] }) {
  const published = (initialData || []).filter((r) => r.status === 'published');
  const forthcoming = (initialData || [])
    .filter((r) => r.status === 'forthcoming')
    .sort((a, b) => (a.published < b.published ? -1 : a.published > b.published ? 1 : 0));
  const [theme, setTheme] = useState('all');
  const [access, setAccess] = useState<AccessKey>('all');

  const isSoon = access === 'forthcoming';
  const pool = isSoon ? forthcoming : published;

  const shown = pool.filter(
    (r) => (theme === 'all' || GROUP_OF[r.domain] === theme) && (isSoon || access === 'all' || r.access === access),
  );

  const rowStyle: React.CSSProperties = { display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center', marginBottom: 10 };
  const labelStyle: React.CSSProperties = { fontSize: 11, letterSpacing: '.08em', textTransform: 'uppercase', color: 'var(--text-dim,#9aa3b2)', marginRight: 4, minWidth: 52 };

  return (
    <>
      <div className="ed-kicker" style={{ marginBottom: 18 }}>{isSoon ? 'Forthcoming' : 'Published'} · {shown.length} of {pool.length}</div>

      <div style={{ marginBottom: 26 }}>
        <div style={rowStyle}>
          <span style={labelStyle}>Access</span>
          {ACCESS.map((a) => (
            <button key={a.k} style={accessChipStyle(a.k, access === a.k)} onClick={() => setAccess(a.k)}>{a.label}</button>
          ))}
        </div>
        <div style={rowStyle}>
          <span style={labelStyle}>Theme</span>
          <button style={chipStyle(theme === 'all')} onClick={() => setTheme('all')}>All themes <span style={{ opacity: 0.6, fontWeight: 500 }}>{pool.length}</span></button>
          {CATEGORY_LABELS.map((label) => {
            const n = pool.filter((r) => GROUP_OF[r.domain] === label).length;
            return (
              <button key={label} style={chipStyle(theme === label, colorFor(CATEGORY_LABELS, label))} onClick={() => setTheme(label)}>
                <i className="sig-dot" style={{ background: colorFor(CATEGORY_LABELS, label) }} />
                {label}
                <span style={{ opacity: 0.6, fontWeight: 500 }}>{n}</span>
              </button>
            );
          })}
        </div>
      </div>

      {shown.length ? (
        <div className="report-cards">{shown.map((r) => <Card key={r.slug} r={r} />)}</div>
      ) : (
        <p className="lede" style={{ color: 'var(--text-dim)' }}>{isSoon ? 'No forthcoming reports are scheduled right now.' : 'No reports match that filter yet.'}</p>
      )}
    </>
  );
}
