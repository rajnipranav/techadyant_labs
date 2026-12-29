export interface ExecSummaryMeta {
  title: string;
  description: string;
  published: string;
  publishedLabel: string;
  readingTime: string;
  ogImage: string;
}

/** Reports that have a public executive-summary page. Add a slug here when a
 *  summary ships; the route, sitemap and report-page CTA follow automatically. */
export const EXEC_SUMMARIES: Record<string, ExecSummaryMeta> = {
  'beyond-sea-drones-india-autonomous-maritime-systems': {
    title: "Beyond Sea Drones: India's Maritime Autonomy, 2026–2035",
    description:
      'Free executive summary. India ranks 9/12 in maritime autonomy; the market reaches ₹55,000 crore by 2035. Subsystem dependencies and roadmap, scored with 125 tiered sources.',
    published: '2026-08-15',
    publishedLabel: '15 Aug 2026',
    readingTime: '~6 min',
    ogImage: 'https://library.techadyant.com/covers/beyond_sea-drones-indian-navy.webp',
  },
  'india-critical-manufacturing-dependencies': {
    title: "India's Critical Manufacturing Dependencies, 2026–2035",
    description:
      "Free executive summary. India's $506B strategic import surface, 312 localisable opportunity surfaces and a $480B localisation envelope, CMDI-scored.",
    published: '2026-08-01',
    publishedLabel: '01 Aug 2026',
    readingTime: '~6 min',
    ogImage: 'https://library.techadyant.com/covers/india-critical-manufacturing-dependencies.webp',
  },
  'iaf-autonomous-air-power': {
    title: "IAF Autonomous Air Power Roadmap, 2026-2035",
    description:
      "Free executive summary. India's Air Autonomy Readiness Index is 34/100 vs USAF 88; four critical dependencies score 20/25; cost-exchange flips to ~750:1 by 2035.",
    published: '2026-08-16',
    publishedLabel: '16 Aug 2026',
    readingTime: '~6 min',
    ogImage: 'https://library.techadyant.com/covers/IAF_Autonomous_Air_Power_Roadmap_2026-2035.webp',
  },
  'indian-navy-autonomous-maritime': {
    title: "The Indian Navy's Autonomous Maritime Transformation, 2026-2035",
    description:
      "Free executive summary. India's naval autonomy readiness is 2.6/5 vs US 4.5; a ~Rs 1.1 lakh crore market; three binding substrate constraints set the pace.",
    published: '2026-08-16',
    publishedLabel: '16 Aug 2026',
    readingTime: '~6 min',
    ogImage: 'https://library.techadyant.com/covers/Indian_Navy_Autonomous_Maritime.webp',
  },
  'beyond-solar-panels': {
    title: "Beyond Solar Panels: India's Hidden Industrial Foundations",
    description:
      "Free executive summary. 162.15 GW deployed, but value lies upstream: China holds ~85% of supply-chain capacity; Tier 1 materials offer 16-30% IRRs.",
    published: '2026-08-16',
    publishedLabel: '16 Aug 2026',
    readingTime: '~6 min',
    ogImage: 'https://library.techadyant.com/covers/Beyond-Solar-Panels-Indian-Industrial-Intelligence.webp',
  },
  'india-green-hydrogen': {
    title: "The Hydrogen Mirage or Machine? India's Green Hydrogen Reality",
    description:
      "Free executive summary. India committed Rs 19,744 cr to green hydrogen, but the electrolyser is ~60% Chinese-built and 100% PGM-dependent. Scenarios to 2030.",
    published: '2026-08-16',
    publishedLabel: '16 Aug 2026',
    readingTime: '~6 min',
    ogImage: 'https://library.techadyant.com/covers/Green_Hydrogen_Report.webp',
  },
  'q-day-india': {
    title: 'Q-Day India: Post-Quantum Readiness, 2026-2033',
    description:
      "Free strategic report. India has roughly four years before CNSA 2.0, SWIFT and Quad deadlines force post-quantum migration. 87% of national HND-vulnerable traffic sits in four sectors.",
    published: '2026-08-16',
    publishedLabel: '16 Aug 2026',
    readingTime: '~7 min',
    ogImage: 'https://library.techadyant.com/covers/Techadyant_Labs_QDay_Report.webp',
  },
  'kalpasar-economic-impact': {
    title: "Kalpasar: India's Rs 1.33 Lakh Crore Bay Project",
    description:
      'Free assessment of the Rs 1.33 lakh crore Gulf of Khambhat closure dam: 21.5% economic IRR vs ~1% equity IRR, and why it is unsanctioned after 40 years.',
    published: '2026-08-16',
    publishedLabel: '16 Aug 2026',
    readingTime: '~7 min',
    ogImage: 'https://library.techadyant.com/covers/kalpasar_economic_impact_assessment.webp',
  },
  'india-ai-data-centre-networking-optics': {
    title: 'India AI Data Centre Optics: What the Public Record Shows',
    description:
      "Free executive summary. India's ECMS cites optical transceiver capacity at 350% of demand, but approvals are SFP-class; lasers and indium phosphide are the scarce layers.",
    published: '2026-12-25',
    publishedLabel: '25 Dec 2026',
    readingTime: '~6 min',
    ogImage: 'https://library.techadyant.com/covers/india-ai-data-centre-networking-optics.webp',
  },
  'india-eo-ir-thermal-imaging-supply-chain': {
    title: "India's Thermal-Sight Boom and Imported Detectors",
    description:
      "Free executive summary. Tonbo's prospectus puts imported critical components at 54.67% of FY26 cost of goods sold, up from 41.23%; domestic share fell to 11.93%.",
    published: '2026-12-17',
    publishedLabel: '17 Dec 2026',
    readingTime: '~6 min',
    ogImage: 'https://library.techadyant.com/covers/india_eor_thermal_imaging_supply_chain.webp',
  },
  'india-power-transformers-ehv-grid': {
    title: "India's Transformer Squeeze: Shortage, Bottleneck or Cycle?",
    description:
      'Free executive summary. 765 kV delivery runs 20-24 months against about 15 at 400 kV; CRGO imports reached about 323 thousand tonnes in FY26. Cyclical or structural?',
    published: '2026-12-15',
    publishedLabel: '15 Dec 2026',
    readingTime: '~6 min',
    ogImage: 'https://library.techadyant.com/covers/india_power_transformer_ehv_grid_equipment.webp',
  },
  'india-ammunition-energetics-industrial-base': {
    title: 'India Ammunition and Energetics Industrial Base',
    description:
      'Free executive summary. FY26 defence exports hit a record Rs 38,424 crore; about 86% of the rise was public-sector. Metal parts are scaling; propellant and fuzes are not.',
    published: '2026-12-22',
    publishedLabel: '22 Dec 2026',
    readingTime: '~6 min',
    ogImage: 'https://library.techadyant.com/covers/india_ammunition_energetics_industrial_base.webp',
  },
  'india-ai-data-centre-cooling-2026-2035': {
    title: 'India AI Data Centre Cooling, 2026-2035',
    description:
      'Free executive summary. 1,789 MW operational, 509 MW under construction, 3,351 MW planned; cooling follows system design, not a chip-power threshold.',
    published: '2026-09-27',
    publishedLabel: '27 Sep 2026',
    readingTime: '~6 min',
    ogImage: 'https://library.techadyant.com/covers/India_AI_Data_Centre_Cooling.webp',
  },
};

export const EXEC_SUMMARY_SLUGS = Object.keys(EXEC_SUMMARIES);

export function hasExecutiveSummary(slug: string): boolean {
  return slug in EXEC_SUMMARIES;
}
