'use client';

import { useState } from 'react';
import Link from 'next/link';
import type { ReportMeta } from './data';
import { ReportCover } from '../components/ReportCover';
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
  all: '#e9e7e0',
  free: '#38e1c4',
  paid: '#f5b544',
  forthcoming: '#00f2ff',
};
type AccessKey = (typeof ACCESS)[number]['k'];

function chipStyle(active: boolean): React.CSSProperties {
  return {
    appearance: 'none',
    cursor: 'pointer',
    border: '1px solid var(--border, rgba(255,255,255,.16))',
    background: active ? 'var(--text, #e9e7e0)' : 'transparent',
    color: active ? 'var(--bg, #0b0b14)' : 'var(--text-dim, #9aa3b2)',
    borderRadius: 999,
    padding: '5px 13px',
    fontSize: 13,
    fontWeight: active ? 700 : 500,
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
    boxShadow: active ? `0 0 0 3px ${tone}33` : 'none',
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
  const themes = ['all', ...Array.from(new Set(pool.map((r) => r.domain)))];
  const activeTheme = themes.includes(theme) ? theme : 'all';

  const shown = pool.filter(
    (r) => (activeTheme === 'all' || r.domain === activeTheme) && (isSoon || access === 'all' || r.access === access),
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
          {themes.map((t) => (
            <button key={t} style={chipStyle(activeTheme === t)} onClick={() => setTheme(t)}>{t === 'all' ? 'All themes' : t}</button>
          ))}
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
