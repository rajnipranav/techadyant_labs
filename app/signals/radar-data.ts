import { DOMAIN_GROUPS, GROUP_OF } from './groups';

/** Short rim labels, in the same order as DOMAIN_GROUPS. */
const SHORT = ['Defence', 'Chips', 'Minerals', 'Strategic', 'AI', 'Mfg', 'Infra', 'Space'];

export type RadarSector = { short: string; label: string; count: number };
/** One dot: slug ('' when there is no page to open), signal number, sector index, age in days. */
export type RadarPoint = { slug: string; no: string; g: number; age: number; date: string };
export type RadarContact = { point: number; title: string; dateLabel: string };

/** Compact, serialisable radar data. Age is measured from the newest signal, as the page's 12-week chart is. */
export function radarData(signals: any[]) {
  const labels = DOMAIN_GROUPS.map((g) => g.label);
  const rows = signals
    .map((s) => ({ s, g: labels.indexOf(GROUP_OF[s.domain]), t: Date.parse(s.date) }))
    .filter((r) => r.g >= 0 && !Number.isNaN(r.t));
  const end = Math.max(0, ...rows.map((r) => r.t));
  const num = (s: any) => parseInt(String(s.no ?? '').replace(/\D/g, ''), 10) || 0;
  rows.sort((a, b) => b.t - a.t || num(b.s) - num(a.s));

  const points: RadarPoint[] = rows.map(({ s, g, t }) => ({
    slug: s.status === 'placeholder' ? '' : s.slug,
    no: String(s.no ?? ''),
    g,
    age: Math.round((end - t) / 86_400_000),
    date: new Date(t).toISOString().slice(0, 10),
  }));
  const contacts: RadarContact[] = [];
  for (let i = 0; i < rows.length && contacts.length < 5; i++) {
    if (!points[i].slug) continue;
    const s = rows[i].s;
    contacts.push({ point: i, title: s.title, dateLabel: s.dateLabel ?? s.date_label ?? points[i].date });
  }
  const sectors: RadarSector[] = labels.map((label, g) => ({
    label,
    short: SHORT[g] ?? label,
    count: signals.filter((s) => GROUP_OF[s.domain] === label).length,
  }));
  return { sectors, points, contacts };
}
