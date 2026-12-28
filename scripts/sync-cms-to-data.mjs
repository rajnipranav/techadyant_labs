/**
 * Sync CMS data from Supabase into static Next.js data.ts files.
 *
 * Use this after editing content via /admin/cms to publish to the site.
 *
 * Usage: node scripts/sync-cms-to-data.mjs
 *
 * Requires: NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in .env
 */

import { createClient } from '@supabase/supabase-js';
import * as fs from 'fs';
import * as path from 'path';

const ROOT = path.resolve(process.cwd());

function loadEnv() {
  for (const f of ['.env', '.env.local', '.env.example']) {
    const p = path.join(ROOT, f);
    if (!fs.existsSync(p)) continue;
    const text = fs.readFileSync(p, 'utf8');
    for (const line of text.split('\n')) {
      const m = line.match(/^([A-Za-z_][A-Za-z0-9_]*)=(.*)$/);
      if (m) process.env[m[1]] = process.env[m[1]] || m[2].replace(/^["']|["']$/g, '');
    }
  }
}
loadEnv();

const url = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://lkqojucjkpxhcngtstfy.supabase.co';
const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxrcW9qdWNqa3B4aGNuZ3RzdGZ5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzk4ODMzNDQsImV4cCI6MjA5NTQ1OTM0NH0.mcY4prsMENeLh5NgLcQkm4M7P8PAIG0NfcvnyvNFrsY';
if (!url || !key) {
  console.error('Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY');
  console.error('Create a .env file with those values and retry.');
  process.exit(1);
}

const db = createClient(url, key);

// Supabase occasionally times out (HTTP 522) from the build network. Retry before giving up,
// and keep the error short so a Cloudflare HTML error page does not flood the build log.
async function query(label, run, attempts = 4) {
  let last;
  for (let i = 1; i <= attempts; i++) {
    const res = await run();
    if (!res.error) return res;
    last = res.error;
    const msg = String(last.message || last).replace(/\s+/g, ' ').slice(0, 160);
    console.error(`CMS ${label} fetch failed (attempt ${i}/${attempts}): ${msg}`);
    if (i < attempts) await new Promise((r) => setTimeout(r, 5000 * i));
  }
  return { data: null, error: last };
}

function tsString(s) {
  return JSON.stringify(s, null, 2)
    .replace(/'/g, "\\'")
    .replace(/\\"/g, '"')
    .replace(/"([^"]+)":/g, '$1:');
}

function tsValue(v) {
  if (v === null) return 'null';
  if (v === undefined) return 'undefined';
  if (typeof v === 'string') return `'${v.replace(/'/g, "\\'")}'`;
  if (typeof v === 'number') return String(v);
  if (typeof v === 'boolean') return String(v);
  if (Array.isArray(v)) return `[${v.map(tsValue).join(', ')}]`;
  if (typeof v === 'object') {
    const inner = Object.entries(v).map(([k, val]) => `  ${k}: ${tsValue(val)}`).join(',\n');
    return `{\n${inner}\n}`;
  }
  return JSON.stringify(v);
}

function mapCmsReportToMeta(r) {
  return {
    slug: r.slug,
    title: r.title,
    subtitle: r.subtitle || '',
    domain: r.domain || '',
    edition: r.edition || '',
    published: r.published || '',
    publishedLabel: r.published_label || '',
    readingTime: r.reading_time || '',
    status: r.status || 'published',
    summary: r.summary || '',
    accent: r.accent || '#C9A84C',
    access: r.access || 'free',
    price: r.price ?? undefined,
    currency: r.currency || 'INR',
    hasPdf: !!r.has_pdf,
    hasDeck: !!r.has_deck,
    pages: r.pages ?? undefined,
    cover: r.cover || '',
    previewObject: r.preview_object || '',
    previewPages: r.preview_pages ?? undefined,
    hasData: !!r.has_data,
    priceWithData: r.price_with_data ?? undefined,
    dataFilename: r.data_filename || undefined,
    keywords: Array.isArray(r.keywords) ? [...r.keywords] : [],
    faq: Array.isArray(r.faq) ? [...r.faq] : [],
    sources: Array.isArray(r.sources) ? [...r.sources] : [],
    dateModified: r.date_modified || r.published || '',
    seo: r.seo && typeof r.seo === 'object' ? r.seo : {},
  };
}

// CMS rows may store a source as JSON. Keep the link: "Publisher (3 Sep 2026): https://...".
function formatSource(o) {
  if (!o) return '';
  let label = o.publication || o.publisher || o.title || '';
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(o.date || '');
  if (m) label += ` (${Number(m[3])} ${['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][Number(m[2]) - 1]} ${m[1]})`;
  else if (o.date) label += ` (${o.date})`;
  if (!o.url) return label;
  return label ? `${label}: ${o.url}` : o.url;
}

function mapCmsSignalToMeta(s) {
  const sources = Array.isArray(s.sources)
    ? s.sources.map((src) => {
        if (typeof src === 'string') {
          try { src = JSON.parse(src); } catch { /* keep string */ }
        }
        if (typeof src === 'string') return src;
        return formatSource(src);
      })
    : [];
  return {
    slug: s.slug,
    no: s.no || '',
    title: s.title,
    domain: s.domain || '',
    date: s.date || '',
    dateLabel: s.date_label || (() => { if (!s.date) return ''; const [y,m,d]=s.date.split('-'); return `${parseInt(d)} ${['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][parseInt(m)-1]} ${y}`; })(),
    status: s.status || 'live',
    excerpt: s.excerpt || '',
    readingTime: s.reading_time || '',
    body: Array.isArray(s.body) ? [...s.body] : [],
    takeaways: Array.isArray(s.takeaways) ? [...s.takeaways] : [],
    sources,
  };
}

async function syncReports() {
  const { data, error } = await query('reports', () => db.from('cms_reports').select('*').order('published', { ascending: false }));
  if (error) throw new Error('CMS reports could not be fetched; stopping so the last good deploy stays live.');
  const rows = (data || []).filter((r) => r.status === 'published' || r.status === 'forthcoming');
  const mapped = rows.map(mapCmsReportToMeta);
  const header = `export type AccessTier = 'free' | 'paid';\n\n` +
    `export interface ReportMeta {\n` +
    `  slug: string;\n  title: string;\n  subtitle: string;\n  domain: string;\n  edition: string;\n` +
    `  published: string;\n  publishedLabel: string;\n  readingTime: string;\n  status: 'published' | 'forthcoming';\n` +
    `  summary: string;\n  accent: string;\n  access: AccessTier;\n  price?: number;\n  currency?: 'INR';\n` +
    `  hasPdf: boolean;\n  hasDeck?: boolean;\n  pages?: number;\n  cover?: string;\n` +
    `  previewObject?: string;\n  previewPages?: number;\n  hasData?: boolean;\n  priceWithData?: number;\n  dataFilename?: string;\n  keywords?: string[];\n  faq?: { q: string; a: string }[];\n` +
    `  sources?: string[];\n  dateModified?: string;\n  seo?: Record<string, any>;\n}\n\n` +
    `export const syncedAt = new Date().toISOString();\n\n`;
  const body = `export const reports: ReportMeta[] = ${tsValue(mapped)};\n\n` +
    `export function formatPrice(r: ReportMeta): string {\n` +
    `  if (r.access === 'free') return 'Free';\n  if (!r.price) return '';\n  return \`₹\${r.price.toLocaleString('en-IN')}\`;\n}\n\n` +
    `export function getReport(slug: string): ReportMeta | undefined {\n  return reports.find((r) => r.slug === slug);\n}\n`;
  return { path: path.join(ROOT, 'app/reports/data.ts'), content: header + body };
}

function readExistingSignals(filePath) {
  if (!fs.existsSync(filePath)) return [];
  const text = fs.readFileSync(filePath, 'utf8');
  const startMarker = 'export const signals: SignalMeta[] = ';
  const i = text.indexOf(startMarker);
  if (i === -1) return [];
  const rest = text.slice(i + startMarker.length);
  const endMatch = rest.match(/\r?\n\r?\nexport function getSignal/);
  if (!endMatch) return [];
  const expr = rest.slice(0, endMatch.index).replace(/;\s*$/, '');
  return new Function(`return (${expr})`)();
}

// Signals withdrawn from the site. Their CMS rows are kept but never published.
// S-094: withdrawn 28 Dec 2026, no evidence found that the facility exists.
const RETIRED_SIGNALS = new Set(['S-094']);

async function syncSignals() {
  const outPath = path.join(ROOT, 'app/signals/data.ts');
  const existing = readExistingSignals(outPath);
  const { data, error } = await query('signals', () => db.from('cms_signals').select('*').order('date', { ascending: true }).order('no', { ascending: true }));
  if (error) throw new Error('CMS signals could not be fetched; stopping so the last good deploy stays live.');
  const rows = (data || []);
  const mapped = rows.map(mapCmsSignalToMeta).filter((s) => !RETIRED_SIGNALS.has(s.no));
  const byKey = new Map();
  const keyOf = (s) => String(s.no || '').replace(/\D/g, '') || s.slug;
  for (const s of existing) byKey.set(keyOf(s), s);
  for (const s of mapped) byKey.set(keyOf(s), s);
  const merged = [...byKey.values()].sort((a, b) => {
    const d = (a.date || '').localeCompare(b.date || '');
    if (d !== 0) return d;
    return (parseInt(String(a.no || '').replace(/\D/g, ''), 10) || 0) -
           (parseInt(String(b.no || '').replace(/\D/g, ''), 10) || 0);
  });
  const header = `export interface SignalBody {\n  type: 'p' | 'h' | 'h2' | 'list' | 'quote' | 'img' | 'stat' | 'table';\n  text?: string;\n  items?: string[];\n  src?: string;\n  alt?: string;\n  caption?: string;\n  source?: string;\n  value?: string;\n  label?: string;\n  note?: string;\n  headers?: string[];\n  rows?: string[][];\n}\n\n` +
    `export interface SignalMeta {\n  slug: string;\n  no: string;\n  title: string;\n  domain: string;\n` +
    `  date: string;\n  dateLabel: string;\n  status: 'live' | 'monitoring' | 'placeholder';\n` +
    `  excerpt: string;\n  readingTime: string;\n  body?: SignalBody[];\n  takeaways?: string[];\n  sources?: string[];\n}\n\n` +
    `export const syncedAt = new Date().toISOString();\n\n`;
  const body = `export const signals: SignalMeta[] = ${tsValue(merged)};\n\n` +
    `export function getSignal(slug: string): SignalMeta | undefined {\n  return signals.find((s) => s.slug === slug);\n}\n`;
  return { path: outPath, content: header + body };
}

function mapCmsBriefingToMeta(b) {
  const seo = b.seo || {};
  return {
    date: b.published || '',
    slug: b.slug,
    status: b.status === 'published' ? 'live' : 'forthcoming',
    title: b.title,
    tag: seo.tag || 'Strategic note',
    read: seo.read || '',
    blurb: b.summary || '',
    takeaways: Array.isArray(seo.takeaways) ? [...seo.takeaways] : undefined,
    body: Array.isArray(seo.body) ? [...seo.body] : undefined
  };
}

async function syncBriefings() {
  const { data, error } = await query('briefings', () => db.from('cms_briefings').select('*').order('created_at', { ascending: false }));
  if (error) { console.error('CMS briefings unavailable; keeping existing file.'); return null; }
  const rows = (data || []);
  const mapped = rows.map(mapCmsBriefingToMeta);
  const header = `export interface BriefingBody {\n  type: 'p' | 'h' | 'list';\n  text?: string;\n  items?: string[];\n}\n\n` +
    `export interface BriefingMeta {\n  slug: string;\n  date: string;\n  title: string;\n  tag: string;\n` +
    `  read: string;\n  blurb: string;\n  status: 'live' | 'forthcoming';\n` +
    `  takeaways?: string[];\n  body?: BriefingBody[];\n}\n\n`;
  const body = `export const briefings: BriefingMeta[] = ${tsValue(mapped)};\n\n` +
    `export const getBriefing = (slug: string) => briefings.find((b) => b.slug === slug);\n`;
  return { path: path.join(ROOT, 'app/briefings/data.ts'), content: header + body };
}

function mapCmsNewsletterToMeta(n) {
  const seo = n.seo || {};
  const PDF_BASE = 'https://lkqojucjkpxhcngtstfy.supabase.co/storage/v1/object/public/reports-free/';
  return {
    slug: n.slug,
    no: seo.no || '',
    month: seo.month || '',
    date: n.date || '',
    published: seo.published || '',
    title: n.title,
    standfirst: n.description || '',
    readingTime: seo.readingTime || '',
    card: seo.card || '',
    cover: seo.cover || '',
    ogImage: seo.ogImage || '',
    pdf: seo.pdf || (PDF_BASE + encodeURIComponent(n.slug + '.pdf')),
    pdfReady: !!seo.pdfReady,
    status: seo.status || 'live'
  };
}

async function syncNewsletters() {
  const { data, error } = await query('newsletters', () => db.from('cms_newsletters').select('*').order('created_at', { ascending: false }));
  if (error) { console.error('CMS newsletters unavailable; keeping existing file.'); return null; }
  const rows = (data || []);
  const mapped = rows.map(mapCmsNewsletterToMeta);
  const header = `export interface IssueMeta {\n  slug: string;\n  no: string;\n  month: string;\n  date: string;\n` +
    `  published: string;\n  title: string;\n  standfirst: string;\n  readingTime: string;\n` +
    `  card: string;\n  cover: string;\n  ogImage: string;\n  pdf: string;\n  pdfReady: boolean;\n  status: 'live' | 'forthcoming';\n}\n\n`;
  const body = `export const issues: IssueMeta[] = ${tsValue(mapped)};\n\n` +
    `export const getIssue = (slug: string) => issues.find((i) => i.slug === slug);\n`;
  return { path: path.join(ROOT, 'app/newsletter/data.ts'), content: header + body };
}

async function main() {
  console.log('Syncing CMS -> static data.ts files…');
  const [reports, signals, briefings, newsletters] = await Promise.all([
    syncReports(),
    syncSignals(),
    syncBriefings(),
    syncNewsletters()
  ]);
  for (const f of [reports, signals, briefings, newsletters].filter(Boolean)) {
    fs.writeFileSync(f.path, f.content, 'utf8');
    console.log(`  wrote ${f.path}`);
  }
  console.log('Sync complete.');
}

main().catch((e) => { console.error(e); process.exit(1); });
