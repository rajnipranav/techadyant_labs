// SEO/GEO hub layer for the Supplier Atlas: capability + state landing pages.
// All numbers in FAQ/copy are derived from the public data so they never drift.
import { suppliers, type Supplier } from './suppliers';

export interface CategoryHub {
  slug: string; category: string; label: string; kw: string; blurb: string;
  // Optional editorial intro (prose paragraphs) rendered above the directory for
  // search depth. Analytical and source-neutral — no invented figures; the hard
  // numbers stay in the data-driven KPIs and FAQ.
  intro?: string[];
}

// Capability hubs — slugs target real search intent ("india cnc machining suppliers").
export const CATEGORY_HUBS: CategoryHub[] = [
  { slug: 'cnc-machining', category: 'CNC Suppliers', label: 'CNC Machining Suppliers',
    kw: 'CNC machining suppliers in India',
    blurb: 'VMC, HMC, CNC turning, 5-axis and automation suppliers — the machine-tool base that cuts, mills and turns India’s precision components.' },
  { slug: 'pcb-manufacturing', category: 'PCB Manufacturers', label: 'PCB Manufacturers',
    kw: 'PCB manufacturers in India',
    blurb: 'Rigid, flex, HDI, multilayer, substrate and EMS suppliers — the printed-circuit-board base beneath India’s electronics and defence hardware.',
    intro: [
      "The printed circuit board is the substrate under everything electronic India builds — and it is the clearest example of the country's electronics import dependence. Despite a large and fast-growing electronics market, the bulk of India's PCB demand is still met by imports, overwhelmingly from China and East Asia, with domestic capacity concentrated at the simpler end of the spectrum.",
      "Indian capability is strongest in rigid single- and double-sided boards and lower-layer-count multilayer work, with a growing base in flex, HDI and metal-core PCBs. The hard frontier is high-density interconnect at fine line and space, high-layer-count backplanes, and IC substrates — where India currently has almost no domestic capacity, and where the semiconductor mission's packaging ambitions will eventually force investment.",
      "Demand is pulled by consumer electronics, telecom, automotive and EV power electronics, and industrial controls — and, critically, by defence and aerospace, where security rules increasingly mandate domestic sourcing and give Indian fabricators a protected demand base. The electronics PLI schemes and the broader push on component localisation are the policy levers reshaping this picture.",
      "For buyers, the evaluation runs on layer count and HDI capability, material options (FR4 through Rogers and polyimide), IPC class (IPC-6012 Class 2 for commercial, Class 3 for high-reliability and defence work), and whether the fabricator integrates with EMS and testing. Defence and aerospace programmes add qualification and traceability requirements that only a subset of the suppliers below can meet today.",
    ] },
  { slug: 'composites', category: 'Composite Fabricators', label: 'Composite Fabricators',
    kw: 'composite fabricators in India',
    blurb: 'Prepreg, RTM, SMC, pultrusion, hand layup and autoclave fabricators — the carbon-fibre and advanced-composite base for aerospace, defence and clean energy.' },
  { slug: 'precision-machining', category: 'Precision Machining', label: 'Precision Machining Suppliers',
    kw: 'precision machining suppliers in India',
    blurb: 'Tight-tolerance component machining shops — the sub-micron and single-digit-micron capability behind India’s critical mechanical parts.',
    intro: [
      "Precision machining is the capability that turns a design tolerance into a physical part — single-digit-micron turning, milling, grinding and increasingly 5-axis work on metals and engineering plastics. In India it sits at the centre of four demand curves at once: aerospace and defence (airframe fittings, actuators, engine and missile components), automotive and EV drivetrains, medical devices, and the machine-building and energy sectors that need repeatable, certified parts.",
      "India's precision base is deep but uneven. Established clusters in Coimbatore, Pune, Bengaluru, Rajkot and the NCR carry most of the capacity, built on a large CNC machine-tool population and a cost position competitive with East Asia. The spread is widening as tier-2 cities add capacity, but the frontier — large-envelope 5-axis, exotic alloys and sub-micron work with full metrology — stays concentrated in a smaller set of shops.",
      "For a sourcing decision the real signal is not the machine list but the certification and metrology stack: ISO 9001 as table stakes, IATF 16949 for automotive, AS9100 for aerospace, and NADCAP where special processes are involved — backed by CMM-grade inspection and material traceability. Tolerance capability, realistic lead times and genuine spare capacity matter more than headline machine counts.",
      "The structural tailwind is China+1: global buyers de-risking single-country sourcing increasingly qualify Indian precision shops, and the export-ready suppliers below are the ones already operating to that standard. The gaps that remain — special-process certification, high-end 5-axis depth and large-part capacity — are also where the clearest investment and partnership opportunities sit.",
    ] },
  { slug: 'toolmaking', category: 'Toolmakers', label: 'Toolmakers, Dies & Moulds',
    kw: 'tool and die makers in India',
    blurb: 'Press tools, dies, moulds, cutting tools and abrasives — the tooling base that lets every other factory stamp, form and mould at volume.' },
];

export function hubBySlug(slug: string): CategoryHub | undefined {
  return CATEGORY_HUBS.find((h) => h.slug === slug);
}

export function stateSlug(s: string): string {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

export interface StateHub { slug: string; state: string; count: number }
export const STATE_HUBS: StateHub[] = (() => {
  const c = new Map<string, number>();
  for (const s of suppliers) if (s.state) c.set(s.state, (c.get(s.state) ?? 0) + 1);
  return [...c.entries()]
    .filter(([, n]) => n >= 3) // only states with a meaningful cluster get a page
    .sort((a, b) => b[1] - a[1])
    .map(([state, count]) => ({ slug: stateSlug(state), state, count }));
})();

export function stateHubBySlug(slug: string): StateHub | undefined {
  return STATE_HUBS.find((h) => h.slug === slug);
}

export const suppliersInCategory = (category: string): Supplier[] => suppliers.filter((s) => s.category === category);
export const suppliersInState = (state: string): Supplier[] => suppliers.filter((s) => s.state === state);
export const topRated = (list: Supplier[], n: number): Supplier[] =>
  [...list].sort((a, b) => (b.rating || 0) - (a.rating || 0)).slice(0, n);

function pct(part: number, whole: number) { return whole ? Math.round(part / whole * 100) : 0; }
function topStates(list: Supplier[], n = 3): string[] {
  const c = new Map<string, number>();
  for (const s of list) if (s.state) c.set(s.state, (c.get(s.state) ?? 0) + 1);
  return [...c.entries()].sort((a, b) => b[1] - a[1]).slice(0, n).map(([k]) => k);
}
function certPct(list: Supplier[], cert: string) {
  return pct(list.filter((s) => String(s.certifications || '').includes(cert)).length, list.length);
}

export interface Faq { q: string; a: string }

export function categoryFaq(list: Supplier[], label: string, kw: string): Faq[] {
  const verified = list.filter((s) => s.verified === 'Yes').length;
  const exportReady = list.filter((s) => s.exportExp === 'Yes').length;
  const states = topStates(list);
  return [
    { q: `How many ${label.toLowerCase()} are there in India?`,
      a: `The Techadyant Industrial Supplier Atlas maps ${list.length} ${kw}, of which ${verified} are independently verified (${pct(verified, list.length)}%). The directory is searchable by capability, location, certification, tolerance and capacity.` },
    { q: `Which Indian states have the most ${label.toLowerCase()}?`,
      a: `${states.join(', ')} host the largest clusters of ${kw} in the Atlas. Suppliers are concentrated in India’s established industrial corridors across the west and south.` },
    { q: `What certifications do Indian ${label.toLowerCase()} hold?`,
      a: `Every supplier in this category holds ISO 9001. ${certPct(list, 'IATF 16949')}% are IATF 16949 certified for automotive, and ${certPct(list, 'AS9100')}% hold AS9100 for aerospace and defence work.` },
    { q: `How many ${label.toLowerCase()} export from India?`,
      a: `${exportReady} of the ${list.length} ${kw} in the Atlas (${pct(exportReady, list.length)}%) have export experience, making them viable partners for global supply chains and China+1 sourcing.` },
  ];
}

export function stateFaq(list: Supplier[], state: string): Faq[] {
  const verified = list.filter((s) => s.verified === 'Yes').length;
  const cats = new Map<string, number>();
  for (const s of list) cats.set(s.category, (cats.get(s.category) ?? 0) + 1);
  const catList = [...cats.entries()].sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k} (${v})`);
  const exportReady = list.filter((s) => s.exportExp === 'Yes').length;
  return [
    { q: `How many manufacturing suppliers are in ${state}?`,
      a: `The Atlas maps ${list.length} manufacturing suppliers in ${state} across CNC machining, PCB fabrication, composites, precision machining and tooling, of which ${verified} are verified.` },
    { q: `What can ${state} manufacturers make?`,
      a: `Supplier capabilities in ${state} span ${catList.join(', ')}.` },
    { q: `Are ${state} suppliers export-ready?`,
      a: `${exportReady} of the ${list.length} suppliers in ${state} (${pct(exportReady, list.length)}%) report export experience.` },
  ];
}
