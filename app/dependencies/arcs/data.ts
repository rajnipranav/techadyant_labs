import { products } from '../data';

export interface Supplier {
  country: string;
  label: string;
  count: number;
  top: { name: string; usdBn: number };
}

// The dataset spells the United States two ways.
const canonical = (c: string) => (c === 'United States' ? 'USA' : c);
const LABEL: Record<string, string> = { USA: 'USA', 'South Korea': 'S. Korea' };

/** Countries that are the main source for the most tracked products, with each one's biggest import. */
export function topSuppliers(n: number): Supplier[] {
  const by = new Map<string, typeof products>();
  for (const p of products) {
    const c = canonical(p.top_source_country);
    by.set(c, [...(by.get(c) ?? []), p]);
  }
  return [...by.entries()]
    .sort((a, b) => b[1].length - a[1].length)
    .slice(0, n)
    .map(([country, list]) => {
      const top = list.reduce((a, b) => (b.import_usd_bn > a.import_usd_bn ? b : a));
      return { country, label: LABEL[country] ?? country, count: list.length, top: { name: top.name, usdBn: top.import_usd_bn } };
    });
}
