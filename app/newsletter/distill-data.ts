import { signals as staticSignals } from '../signals/data';
import { DOMAIN_GROUPS, GROUP_OF } from '../signals/groups';
import { getSignals } from '../lib/cms';
import { issues } from './data';
import { INDEX_READINGS } from './index-readings';

/**
 * Everything in the hero is worked out at build time, so it never needs editing:
 * the last 30 days of signals (counted back from the newest one), one kept per
 * sector, and the newest published issue.
 */
const WINDOW_DAYS = 30;

/** One entry per filter group: short label and colour. */
const SECTORS: Record<string, [string, string]> = {
  'Defence & Security': ['Defence', '#F27D6B'],
  'Semiconductors': ['Chips', '#5FE3E8'],
  'Critical Minerals & Materials': ['Minerals', '#E8964A'],
  'Strategic Tech & Sovereignty': ['Tech', '#2BC5B4'],
  'AI & Compute': ['AI', '#A98BFF'],
  'Manufacturing & Supply Chains': ['Factories', '#8FD694'],
  'Infrastructure & Logistics': ['Corridors', '#E9D8A6'],
  'Space': ['Space', '#7DB8FF'],
};

const UNITS: Record<string, string> = { crore: 'cr', cr: 'cr', 'lakh crore': 'lakh cr', 'lakh cr': 'lakh cr', trillion: 'tn', billion: 'bn', million: 'million' };

/** The first money figure in a title, shortened: "₹800 Crore" becomes "₹800 cr". */
function figure(title: string) {
  const m = title.match(/(₹|\$)\s?(\d[\d,]*(?:\.\d+)?)(?:[\s-]*(lakh[\s-](?:crore|cr)|crore|cr|trillion|billion|million)\b)?/i);
  if (!m) return '';
  const unit = m[3] ? ` ${UNITS[m[3].toLowerCase().replace('-', ' ')]}` : '';
  return `${m[1]}${m[2]}${unit}`;
}

const shortDate = (d: string) =>
  new Date(`${d}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' });

export type DistillDot = { slug: string; title: string; sector: string; colour: string; label: string };

export async function distillData() {
  // Same merge as the signals page: CMS edits win, committed records fill the gaps.
  const byNo = new Map<string, any>();
  const key = (s: any) => String(s.no ?? s.slug ?? '').replace(/\D/g, '');
  for (const s of staticSignals) byNo.set(key(s), s);
  try {
    for (const s of await getSignals()) byNo.set(key(s), s);
  } catch {}

  const dated = [...byNo.values()]
    .filter((s) => s.status !== 'placeholder' && /^\d{4}-\d{2}-\d{2}/.test(String(s.date)))
    .sort((a, b) => String(b.date).localeCompare(String(a.date)) || Number(key(b)) - Number(key(a)));
  const published = [...issues].filter((i) => i.status === 'live').sort((a, b) => b.published.localeCompare(a.published));
  if (!dated.length || !published.length) return null;

  const end = String(dated[0].date).slice(0, 10);
  const from = new Date(Date.parse(end) - (WINDOW_DAYS - 1) * 86_400_000).toISOString().slice(0, 10);
  const recent = dated.filter((s) => String(s.date) >= from);

  const dot = (s: any, label: string): DistillDot => {
    const sector = GROUP_OF[s.domain];
    return { slug: s.slug, title: s.title, sector: sector ?? s.domain, colour: SECTORS[sector]?.[1] ?? '#8ea3bd', label };
  };
  // A title with two amounts ("outlay ... as pledges ...") can put the wrong one in the label.
  const oneFigure = (t: string) => (t.match(/[₹$]\s?\d/g)?.length ?? 0) === 1;
  // Newest signal with a single money figure in each sector, else the newest one, unlabelled by amount.
  const picked = new Set<string>();
  const kept = DOMAIN_GROUPS.flatMap(({ label }) => {
    const inSector = recent.filter((s) => GROUP_OF[s.domain] === label);
    const s = inSector.find((x) => oneFigure(x.title)) ?? inSector[0];
    if (!s) return [];
    picked.add(key(s));
    const name = SECTORS[label]?.[0] ?? label;
    const amount = oneFigure(s.title) ? figure(s.title) : '';
    return [dot(s, amount ? `${name} · ${amount}` : name)];
  });

  const indexed = published.find((i) => INDEX_READINGS[i.slug] !== undefined);
  const latest = published[0];
  return {
    kept,
    noise: recent.filter((s) => !picked.has(key(s))).map((s) => dot(s, '')),
    count: recent.length,
    until: shortDate(end),
    index: indexed ? { value: INDEX_READINGS[indexed.slug], month: indexed.month.split(' ')[0] } : null,
    card: { href: `/newsletter/${latest.slug}/`, no: latest.no, month: latest.month, title: latest.title },
  };
}
