/**
 * The headline number the home hero counts up when a report's cover reaches the top.
 *
 * Kept here, not in reports/data.ts, because that file is regenerated from the CMS on
 * every build. A report can also carry `seo.heroFigure` in the CMS, which wins.
 * Every number must come from the report itself. No entry means nothing is shown.
 */
export interface HeroFigure {
  /** As printed, e.g. "38,424" or "54.67": decimals and grouping follow this string. */
  value: string;
  prefix?: string;
  suffix?: string;
  label: string;
}

export const HERO_FIGURES: Record<string, HeroFigure> = {
  'india-ai-data-centre-networking-optics': {
    value: '1.2', suffix: '%',
    label: 'of annual global 400G+ shipments: Indian AI-cluster demand in the largest build-out case',
  },
  'india-ammunition-energetics-industrial-base': {
    value: '38,424', prefix: '₹', suffix: ' cr',
    label: 'record defence exports in FY26',
  },
  'india-eo-ir-thermal-imaging-supply-chain': {
    value: '54.67', suffix: '%',
    label: 'of Tonbo Imaging’s FY26 cost of goods sold went on international critical components',
  },
  'india-power-transformers-ehv-grid': {
    value: '92', suffix: '%',
    label: 'of the main CRGO steel tariff line came from four origins in FY26',
  },
  'india-counter-uas-market-2026-2035': {
    value: '11,199.4', prefix: '₹', suffix: ' cr',
    label: 'addressable counter-UAS market, 2026–2035 base case (Techadyant estimate)',
  },
  '10-technologies-india-cannot-afford-to-depend-on': {
    value: '81.3', suffix: '%',
    label: 'of metallic permanent-magnet imports by value came from China in FY2024-25',
  },
};

export function heroFigureFor(slug: string, seo?: Record<string, unknown>): HeroFigure | undefined {
  const cms = seo?.heroFigure as Partial<HeroFigure> | undefined;
  if (cms?.value != null && cms.label) return { ...cms, value: String(cms.value), label: cms.label };
  return HERO_FIGURES[slug];
}
