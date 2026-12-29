export interface ExecData {
  slug: string;
  title: string;
  kicker: string;
  subtitle: string;
  publishedISO: string;
  publishedLabel: string;
  readingTime: string;
  pages: number;
  domain: string;
  cover: string;
  previewPdf: string;
  price: number;
  priceWithData?: number;
  headline: string;
  thesis: string[];
  keyNumbers: { val: string; label: string; src: string }[];
  findings: { h: string; claim: string; src: string }[];
  table?: { title: string; intro?: string; head: string[]; rows: string[][]; note?: string };
  implications?: { who: string; text: string }[];
  watch?: { date: string; text: string }[];
  faqs: { q: string; a: string }[];
  basis: string;
  related: { href: string; label: string }[];
}

const LIB = 'https://library.techadyant.com';

export const EXEC_DATA: Record<string, ExecData> = {
  'india-ai-data-centre-networking-optics': {
    slug: 'india-ai-data-centre-networking-optics',
    title: 'India AI Data Centre Networking and Optical Interconnects',
    kicker: 'AI Infrastructure · Strategic Intelligence · Edition 1 · December 2026',
    subtitle:
      'What the public record shows about transceivers, lasers and supply. India’s ECMS cites optical transceiver capacity at 350% of domestic demand; the approvals are SFP-class, and the scarce layers sit upstream.',
    publishedISO: '2026-12-25',
    publishedLabel: '25 Dec 2026',
    readingTime: '~6 min',
    pages: 109,
    domain: 'AI Infrastructure',
    cover: `${LIB}/covers/india-ai-data-centre-networking-optics.webp`,
    previewPdf: `${LIB}/free%20reports/india_ai_data_centre_networking_optics_free.pdf`,
    price: 6999,
    priceWithData: 11999,
    headline: 'India can assemble the small module. It has not shown it can make the light.',
    thesis: [
      'At the fifth round of the Electronics Component Manufacturing Scheme in August 2026, optical transceiver capacity was reported at 350% of domestic demand. The public record supports a narrower reading. The approvals are for SFP-class products, a speed class that is not 400G, 800G or 1.6T. The binding scarcity sits upstream, in lasers, indium phosphide and digital signal processors.',
      'On the committed numbers, India’s own AI clusters need only a tiny fraction of the modules the world ships in a year, so a high-speed factory in India would have to qualify abroad to reach scale. The report reads every claim by layer and by evidence status, separating what is announced from what is built, and what is built from what a hyperscaler has qualified.',
    ],
    keyNumbers: [
      { val: '350%', label: 'ECMS statement on SFP capacity against domestic demand; no denominator stated, and SFP is not a high-speed class', src: 'Reported by outlets; PIB original not read [S]' },
      { val: 'Nearly 20 m', label: '400G+ data centre modules shipped globally in 1Q26 alone, up 145% on a year earlier, led by Innolight', src: 'Cignal AI via Lightwave [S]' },
      { val: '~95%', label: 'Share of Innolight’s H1 2026 revenue from overseas customers (RMB 39.61 bn of 41.78 bn)', src: 'The Standard (HK); Techadyant arithmetic [S / inference]' },
      { val: 'Over 30%', label: 'Lumentum’s own statement of how far its shipments fall below customer demand', src: 'Tom’s Hardware, 31 Jul 2026 [S]' },
      { val: '~69%', label: 'China’s share of 2025 global refined indium, the metal behind laser wafers', src: 'USGS via Tom’s Hardware [S]' },
      { val: '0.03–0.16%', label: 'Annual modules needed for the 38,000 GPUs committed under IndiaAI, as a share of one year of global shipments, across three network designs', src: 'Techadyant topology model [inference]' },
      { val: '₹28,911 cr', label: 'HFCL order book at Q2 FY27, mostly fibre and cable; not transceivers', src: 'Company results, 19 Oct 2026 [S]' },
      { val: '0', label: 'Indian makers with a published 400G+ module design, customer or qualification record', src: 'Report Chapters 4 and 14 [gap]' },
    ],
    findings: [
      { h: 'An SFP approval is not a high-speed capability', claim: 'The ECMS approvals name “Optical Transceiver-SFP”. SFP-class optics serve slower links. Nothing public shows a 400G, 800G or 1.6T module design, customer or qualification from an Indian assembler.', src: 'ECMS releases and trade coverage · Ch. 3, 4' },
      { h: 'The scarce layers are upstream', claim: 'Lumentum says it ships over 30% below demand and expects supply to grow 50% year on year. Coherent says capacity doubles by mid-2026 and again by end-2027. Module assembly is the least scarce layer.', src: 'Tom’s Hardware, 31 Jul 2026 · Ch. 5, 11' },
      { h: 'The market is large, fast and concentrated', claim: 'Nearly 20 million 400G+ modules in one quarter, mostly from Chinese-headquartered makers with Thai capacity. LightCounting puts demand about 30% above supply, with relief expected by end-2026.', src: 'Cignal AI; LightCounting · Ch. 10' },
      { h: 'The US did not close the door on Chinese modules', claim: 'The FCC’s September 2026 rule did not, on press accounts, target optical transceivers. No policy-driven opening for Indian assemblers can be assumed.', src: 'South China Morning Post, 11 Sep 2026 · Ch. 10' },
      { h: 'India’s own AI demand is small against the world’s', claim: 'On a topology model with low, base and high network designs, a 675,000-GPU build spread over five years needs about 0.2% to 1.2% of one year of global 400G+ shipments a year. Scale must come from export qualification.', src: 'Techadyant topology model · Ch. 13' },
      { h: 'Indian strength lies around the module', claim: 'HFCL and STL sell fibre and cable to hyperscalers. Tejas commissioned a link of over 7 Tb/s on 400G and 800G waves. These are real, and they are not the active module layer.', src: 'Company disclosures · Ch. 14' },
    ],
    table: {
      title: 'Where Indian evidence is strong, and where it runs out',
      intro: 'The strongest public evidence for each layer as of 23 December 2026. A judgement from the evidence, not a measurement.',
      head: ['Layer', 'Indian participants named', 'Strongest public evidence', 'Label'],
      rows: [
        ['Optical fibre and cable', 'HFCL, STL', 'Order books of ₹28,911 crore (HFCL) and a hyperscale award of about USD 1.11 billion (STL)', '[S]'],
        ['Transport and DCI systems', 'Tejas Networks', 'TJ1600-D3 launch; over 7 Tb/s PowerTel link on 400G and 800G waves', '[S]'],
        ['SFP modules and sub-assemblies', 'Dixon–Gemtek, GX, SFO and others', 'ECMS approvals; production start dates not yet confirmed', '[S]'],
        ['400G, 800G, 1.6T modules', 'None with public volume evidence', 'Stated interest only', '[gap]'],
        ['Lasers, DSPs, wafers', 'None', 'Silicon-photonics PDK and test engine launched; no fab approved', '[V] / [gap]'],
      ],
    },
    implications: [
      { who: 'For policymakers', text: 'Publish the denominator behind the 350% figure, and report capacity by speed class. Support for photonic packaging, test and an indium-phosphide or silicon-photonics fab addresses the scarce layers, where SFP assembly support does not.' },
      { who: 'For buyers and network architects', text: 'Treat an SFP-class approval as a lower-layer assembly signal. Ask for qualified-vendor listings, laser and DSP sources, and lead times before accepting an India-assembled module in an AI back-end fabric. A checklist is in the report.' },
      { who: 'For investors and lenders', text: 'Separate fibre and cable, where Indian order books are large, from transceivers, where public evidence is thin. Weigh any module plan against upstream laser supply and export qualification. The report offers no forecast of orders, prices or returns.' },
    ],
    faqs: [
      { q: 'Does India have a domestic supply chain for 400G, 800G and 1.6T AI data centre optics?', a: 'The public record does not establish a commercially qualified domestic supply chain for these optics. India has an emerging pipeline of SFP-class optical modules, and the report grades Indian firms and projects on a four-rung capability ladder.' },
      { q: 'What does the 350% transceiver capacity figure mean?', a: 'At the fifth ECMS round in August 2026, optical transceiver capacity was reported at 350% of domestic demand. No denominator is stated, and the approvals are for SFP-class products, a speed class that is not 400G, 800G or 1.6T.' },
      { q: 'How many high-speed optical modules does India’s AI build-out need?', a: 'On the report’s topology model, the 38,000 GPUs committed under IndiaAI need 0.03–0.16% of one year of global 400G+ shipments. A 675,000-GPU build spread over five years needs about 0.2% to 1.2% a year.' },
      { q: 'Which layers of the optical supply chain are scarce?', a: 'The scarce layers are upstream: lasers, indium phosphide and digital signal processors. Lumentum says it ships over 30% below customer demand, and China held about 69% of 2025 global refined indium.' },
      { q: 'What does the full report include?', a: 'A buyer’s sourcing checklist, a localisation matrix, a topology-based demand model and a master register of 66 claims graded against 71 sources, across 109 pages.' },
    ],
    basis:
      'Derived from the full 109-page report (Edition 1, evidence cut-off 23 December 2026), which carries a master register of 71 sources and 66 claims. Every claim is labelled [V] primary or official, [S] secondary, [U] unverified, [gap] no public data found, or [inference] Techadyant reasoning. Shares are Techadyant arithmetic on cited inputs; link counts, speed mix and deployment windows are assumptions with no primary public source.',
    related: [
      { href: '/reports/india-ai-data-centre-cooling-2026-2035/', label: 'AI Data Centre Cooling' },
      { href: '/reports/india-ai-compute-corridor-economics/', label: 'AI Compute Corridors' },
    ],
  },

  'india-eo-ir-thermal-imaging-supply-chain': {
    slug: 'india-eo-ir-thermal-imaging-supply-chain',
    title: 'Why India’s Thermal-Sight Boom Still Depends on Imported Detectors',
    kicker: 'Defence & Dual-Use · Strategic Intelligence · December 2026',
    subtitle: 'What a listed integrator’s own prospectus shows, and what customs data cannot. Tonbo Imaging’s October 2026 prospectus puts imported critical components at 54.67% of cost of goods sold.',
    publishedISO: '2026-12-17',
    publishedLabel: '17 Dec 2026',
    readingTime: '~6 min',
    pages: 64,
    domain: 'Defence & Dual-Use',
    cover: `${LIB}/covers/india_eor_thermal_imaging_supply_chain.webp`,
    previewPdf: `${LIB}/free%20reports/india_eo_ir_thermal_imaging_supply_chain_free.pdf`,
    price: 6999,
    headline: 'India makes the sight. It still imports the seeing.',
    thesis: [
      'India’s EO/IR thermal-imaging industry is strongest at system integration, developing in optics and early in coolers, but remains dependent on imported detector technology. The clearest evidence is Tonbo Imaging’s own October 2026 red herring prospectus: international critical components rose to 54.67% of cost of goods sold in FY26 while domestic critical-component purchases fell to 11.93%.',
      'The distinction is industrial, not semantic. Import restrictions on complete sights can shift orders to Indian integrators without creating domestic focal-plane arrays, qualified coolers or an independently sourced optical-material base. The report does not identify Tonbo’s detector-supplier countries, and customs data cannot isolate India’s germanium-metal imports.',
    ],
    keyNumbers: [
      { val: '54.67%', label: 'International critical components as a share of cost of goods sold, FY26 (41.23% in FY24)', src: 'Tonbo RHP · 10 Oct 2026' },
      { val: '11.93%', label: 'Domestic critical components as a share of cost of goods sold, FY26 (40.11% in FY24)', src: 'Tonbo RHP · 10 Oct 2026' },
      { val: '₹314 cr', label: 'Confirmed Tonbo order book at 30 June 2026', src: 'Tonbo RHP · 30 Jun 2026' },
      { val: '₹231.87 cr', label: 'Domestic portion of that confirmed order book', src: 'Tonbo RHP · 30 Jun 2026' },
      { val: '₹35.62 cr', label: 'Tonbo clip-on thermal weapon-sight order disclosed in November 2026', src: 'Company disclosure · 18 Nov 2026' },
      { val: '4,813 kg', label: 'FY26 imports under the germanium-oxide tariff line; not a measure of germanium-metal imports', src: 'DGCI&S TradeStat · 06 Dec 2026' },
      { val: '320 × 256', label: 'Mid-wave type-II superlattice array demonstrated at IISc; a laboratory result', src: 'Defence Science Journal · Ch. 4' },
      { val: '0.5 W', label: 'Stirling cryocooler rating in the Army–DRDO know-how-transfer memorandum', src: 'Reported MoU · 27 Feb 2025' },
    ],
    findings: [
      { h: 'Import dependence is visible in the integrator’s accounts', claim: 'International critical-component purchases rose from 41.23% in FY24 to 54.67% in FY26 of cost of goods sold.', src: 'Tonbo Imaging India RHP, 10 October 2026 · Table 1' },
      { h: 'The domestic supplier share contracted sharply', claim: 'Domestic critical components fell from 40.11% to 11.93% of cost of goods sold between FY24 and FY26.', src: 'Tonbo Imaging India RHP, 10 October 2026 · Table 1' },
      { h: 'System-level policy protection is not component self-reliance', claim: 'Positive Indigenisation Lists protect complete systems; the report finds that this does not necessarily extend to the detector, core, gimbal or optical blanks inside them.', src: 'MoD list compilations; DAP IDDM provisions · Ch. 2' },
      { h: 'Laboratory maturity is not volume production', claim: 'IISc demonstrated a 320 × 256 mid-wave T2SL array; the report found no primary evidence of volume domestic detector-array production.', src: 'Defence Science Journal; DRDO Technology Focus · Ch. 4' },
      { h: 'Germanium exposure is real, but unquantified', claim: 'The clean oxide line recorded 4,813 kg in FY26, but the customs code for unwrought germanium is aggregated with other metals.', src: 'DGCI&S TradeStat pull, 6 December 2026 · Ch. 5' },
      { h: 'Cooler manufacturing remains at an early stage', claim: 'The Army–DRDO memorandum describes know-how transfer for 0.5-watt Stirling coolers; no public production capacity or qualified commercial product is stated.', src: 'Reported Army–DRDO MoU, 27 February 2025; iDEX · Ch. 6' },
      { h: 'Orders demonstrate demand, not upstream depth', claim: 'Tonbo disclosed a ₹35.62 crore clip-on sight order; its confirmed order book was ₹314 crore at 30 June 2026.', src: 'Company disclosure, 18 November 2026; Tonbo RHP · p. 46' },
      { h: 'Supplier-country attribution remains unresolved', claim: 'The prospectus identifies supplier concentration across Europe, South-East Asia and China, but no primary document names the countries from which Tonbo buys detectors.', src: 'Tonbo Imaging India RHP, 10 October 2026 · Ch. 3' },
    ],
    table: {
      title: 'The five-layer EO/IR chain and India’s working position',
      intro: 'The report keeps a confidence label for each layer rather than a single composite score.',
      head: ['Layer', 'What it covers', 'Working position', 'Confidence'],
      rows: [
        ['5 · Sights, payloads, fire control', 'Finished systems procured by users', 'Strong', 'High'],
        ['4 · Optics', 'Lenses, windows and coatings', 'Developing', 'Medium'],
        ['3 · Detectors', 'Focal-plane arrays and detector cores', 'Import-dependent', 'Medium-high (low on supplier-country attribution)'],
        ['2 · Coolers', 'Stirling cryocoolers and dewars', 'Early', 'Low'],
        ['1 · Infrared material', 'Germanium and substitute materials', 'Exposure', 'Medium'],
      ],
      note: 'Qualitative judgements based on the evidence reviewed, not measured market shares.',
    },
    implications: [
      { who: 'For policymakers', text: 'System-level import embargoes can create a protected market for Indian integrators, but they do not automatically create domestic detector capacity. The component-level route needs measurable milestones: array formats and annual output, qualification status, yield, domestic content and conversion of iDEX challenges into procurement.' },
      { who: 'For industry', text: 'The strongest near-term evidence points to opportunities around optics, detector-dewar-cooler assemblies, cryocoolers and qualified subassemblies, but the sourcing gaps are material. A domestic cooler programme without a domestic detector-array programme would still leave the central detector dependency intact.' },
      { who: 'For investors', text: 'Order books and protected procurement support the integration layer, but they should not be mistaken for upstream localisation. The evidence does not support a forecast of market share, pricing or investment returns.' },
    ],
    faqs: [
      { q: 'How import-dependent is India’s thermal imaging industry?', a: 'Tonbo Imaging’s October 2026 prospectus puts international critical components at 54.67% of cost of goods sold in FY26, up from 41.23% in FY24. The domestic share fell from 40.11% to 11.93%.' },
      { q: 'Which layers of the chain does the report examine?', a: 'Five layers: infrared material, optics, detectors, coolers, and integrated sights and payloads. The report tests each separately, because strength at the finished-system layer cannot stand in for the detector or material layers.' },
      { q: 'Why can’t germanium exposure be read from trade data?', a: 'The clean oxide line recorded 4,813 kg of imports in FY26, but the customs code for unwrought germanium is aggregated with other metals, so germanium-metal imports cannot be isolated.' },
      { q: 'Does an import ban on complete thermal sights fix the dependency?', a: 'Not by itself. Restrictions on complete sights can shift orders to Indian integrators without creating domestic focal-plane arrays, qualified coolers or an independent optical-material base.' },
      { q: 'What evidence does the report use?', a: 'The Tonbo prospectus, the Positive Indigenisation Lists, BEL, Paras and RRP Defense filings and DGCI&S customs data, across 64 pages with a source-graded evidence register.' },
    ],
    basis:
      'Derived from the full 64-page report. Primary sources include Tonbo Imaging’s October 2026 red herring prospectus, the Positive Indigenisation Lists, company filings from BEL, Paras and RRP Defense, and DGCI&S TradeStat customs data. The report separates evidence by maturity (solicitation, laboratory demonstration, pilot line, qualified product and repeatable volume supply) and keeps a source-graded evidence register. Percentages use the prospectus’s cost-of-goods-sold denominator.',
    related: [
      { href: '/reports/india-drone-sensors-payloads-imaging-market/', label: 'Drone Sensors, Payloads and Imaging' },
      { href: '/reports/india-ammunition-energetics-industrial-base/', label: 'Ammunition and Energetics' },
    ],
  },

  'india-power-transformers-ehv-grid': {
    slug: 'india-power-transformers-ehv-grid',
    title: 'Is India’s Transformer Squeeze a Shortage, a Bottleneck or a Cycle?',
    kicker: 'Energy Transition & Grid Infrastructure · Strategic Intelligence · December 2026',
    subtitle: 'Delivery times, CRGO imports, bushings and qualification across India’s EHV grid equipment supply chain. Stated delivery time rises from about 15 months at 400 kV to 20–24 months at 765 kV.',
    publishedISO: '2026-12-15',
    publishedLabel: '15 Dec 2026',
    readingTime: '~6 min',
    pages: 48,
    domain: 'Energy Transition & Grid Infrastructure',
    cover: `${LIB}/covers/india_power_transformer_ehv_grid_equipment.webp`,
    previewPdf: `${LIB}/free%20reports/india_power_transformer_ehv_grid_equipment_free.pdf`,
    price: 6999,
    headline: 'The squeeze is both, but not at every voltage class.',
    thesis: [
      'India’s transformer market is not facing one uniform shortage. The working verdict leans cyclical at 220–400 kV, where announced factory capacity is substantial and official delivery times are moderate. It leans structural at 765 kV and in HVDC converter equipment, where materials, voltage-specific components and qualification, not factory floor space alone, set the pace. CRGO is a separate dependency that leans structural across the market, with its outlook partly contingent on the anti-dumping process.',
      'The key analytical distinction is between a factory constraint, an input constraint and a proof constraint. More assembly capacity can ease the first. It cannot by itself create scarce electrical steel, qualified 765 kV bushings or a proven transformer design accepted by utilities.',
    ],
    keyNumbers: [
      { val: '1,270 GVA', label: 'Transformation capacity envisaged at 220 kV and above over 2022–23 to 2031–32', src: 'Ministry of Power · NEP Transmission' },
      { val: '113,013 MVA', label: 'FY26 AC transformation additions, against a target of 126,007 MVA', src: 'CEA data · trade-press summary' },
      { val: '20–24 mo.', label: 'Stated delivery time for 765 kV power transformers', src: 'Rajya Sabha · 23 Mar 2026' },
      { val: '11–15 mo.', label: 'Stated delivery time for 220 kV power transformers', src: 'Rajya Sabha · 23 Mar 2026' },
      { val: '323.3 kt', label: 'Combined CRGO imports on the two principal tariff lines in FY26, up about 11.8%', src: 'DGCI&S TradeStat · FY26 provisional' },
      { val: '~92%', label: 'FY26 volume share on the main CRGO line supplied by China, Russia, Japan and Korea', src: 'DGCI&S · HS 72251100' },
      { val: '15–18+ mo.', label: 'Press-reported lead time for 765 kV bushings, against 3–4 months to build the transformer', src: 'GE Vernova T&D call · press coverage' },
    ],
    findings: [
      { h: '220–400 kV leans cyclical', claim: 'Large announced capacity, shorter delivery times and a short official delayed-project list.', src: 'Report working view' },
      { h: '765 kV leans structural', claim: 'Longer delivery, voltage-specific bushings and qualification barriers.', src: 'Report working view' },
      { h: 'HVDC converter equipment leans structural', claim: 'Government relaxation of local-content requirements on specific projects points to a narrow qualified supply base.', src: 'Report working view' },
      { h: 'CRGO leans structural and policy-contingent', claim: 'Import concentration and one domestic producer; the DGTR investigation could alter the policy setting. The report does not forecast a duty outcome.', src: 'DGCI&S TradeStat; DGTR case page' },
      { h: 'The real break is between 400 kV and 765 kV', claim: 'The Ministry of Power’s reply gives 11–15 months at 220 kV, about 15 months at 400 kV and 20–24 months at 765 kV: the larger step is the last one.', src: 'Ministry of Power, Rajya Sabha reply, 23 March 2026' },
      { h: 'Bushings explain much of the 765 kV jump', claim: 'A reported bushing lead time of 15–18+ months can occupy roughly 63–90% of the 20–24-month delivery window, while the transformer itself takes about 3–4 months to build. The bushing figure comes from press coverage of one company earnings call, not an industry-wide average.', src: 'GE Vernova T&D call, press coverage' },
      { h: 'Announced capacity is not delivered MVA', claim: 'The widely circulated 210,500 MVA sum comes from an analyst article that names no underlying report, has no voltage-class split and is not a forecast.', src: 'Report Table 1 and notes' },
      { h: 'CRGO supply and demand estimates do not reconcile', claim: 'Production estimates of about 40–50 thousand tonnes a year sit against demand estimates of 300–450 thousand tonnes. The report keeps the spread rather than a false-precision import-dependence percentage.', src: 'Report CRGO chapter' },
    ],
    table: {
      title: 'Four constraints, four readings',
      head: ['Segment', 'Working view', 'What would change the view'],
      rows: [
        ['220–400 kV', 'Leans cyclical', 'Persistent utilisation above 80% on a consistent definition; missed commissioning at announced plants.'],
        ['765 kV', 'Leans structural', 'Domestic bushing plants running at volume; published test-lab queue times and current accreditation.'],
        ['HVDC converter equipment', 'Leans structural', 'Domestic converter-transformer qualification at 800 kV.'],
        ['CRGO', 'Leans structural, policy-contingent', 'DGTR preliminary findings and the Finance Ministry decision; domestic capacity plans.'],
      ],
      note: 'The verdicts are working views, not definitive conclusions. The report gives no end date for the 765 kV squeeze, because the only dated horizon in circulation is unsourced.',
    },
    watch: [
      { date: 'DGTR case', text: 'Preliminary findings and any provisional duty in the CRGO case, then the Finance Ministry response. The only watch item that could move the CRGO verdict without a factory being built.' },
      { date: 'FY27 customs', text: 'CRGO origin mix in the next TradeStat extract: does the China-for-Russia substitution continue, and does the four-origin share change?' },
      { date: 'Plant output', text: 'TARIL’s Chiyada bushing plant commissioning and Yash Highvoltage trials. Look for installed and running capacity by voltage class, not just an announced upper rating.' },
      { date: 'First units', text: 'First-year output from CG Power Sehore, Hitachi Energy Karjan and the Siemens Energy factory. A commissioned unit with a date is stronger evidence than a capacity announcement.' },
      { date: 'Prospectus', text: 'The full TMC Transformers prospectus and its industry chapter, to identify the source of the 210,500 MVA list.' },
      { date: 'CEA monthly', text: 'The count of projects flagged for transformer supply constraint: do the flags spread across voltage classes or stay at the top end?' },
    ],
    faqs: [
      { q: 'Is India’s transformer shortage structural or cyclical?', a: 'The report’s working view is mixed by voltage class: 220–400 kV leans cyclical, 765 kV leans structural, HVDC converter equipment leans structural, and CRGO leans structural and is policy-contingent.' },
      { q: 'How long does delivery take for 765 kV power transformers?', a: 'The Ministry of Power told the Rajya Sabha on 23 March 2026 that stated delivery time is about 20–24 months for 765 kV transformers, compared with about 15 months at 400 kV and 11–15 months at 220 kV.' },
      { q: 'What is the main material bottleneck?', a: 'Grain-oriented electrical steel (CRGO). Combined imports on the two principal tariff lines were about 323.3 thousand tonnes in FY26, up about 11.8%, with four origins supplying about 92% of the main line.' },
      { q: 'Why are 765 kV lead times longer?', a: 'The report identifies voltage-specific bushings and qualification as the best-fitting explanations. A press-reported bushing lead time of 15–18+ months can occupy most of the 20–24-month window.' },
      { q: 'Does the report forecast the CRGO anti-dumping outcome?', a: 'No. The DGTR opened its investigation on 22 June 2026, and as at 2 December 2026 its case page listed no preliminary or final findings. The report does not forecast a duty outcome.' },
    ],
    basis:
      'Derived from the full 48-page report. Primary sources include the Ministry of Power reply to the Rajya Sabha (23 March 2026), DGCI&S TradeStat FY26 provisional customs data, the DGTR case page and company announcements. Press-reported figures are labelled as such. The report separates four constraints (220–400 kV capacity, 765 kV supply, HVDC converter equipment and CRGO input) and keeps a source-graded evidence register. It offers no forecast of duty outcomes, transformer prices or share prices.',
    related: [
      { href: '/reports/india-grid-scale-bess-supply-chain-2026-2035/', label: 'Grid-Scale Battery Storage' },
      { href: '/reports/india-ai-power-infrastructure-gap/', label: 'AI Power Infrastructure Gap' },
    ],
  },

  'india-ammunition-energetics-industrial-base': {
    slug: 'india-ammunition-energetics-industrial-base',
    title: 'India Ammunition and Energetics Industrial Base',
    kicker: 'Defence & Dual-Use · Strategic Intelligence · December 2026',
    subtitle: 'Export record, producers and constraints. FY26 defence exports hit a record ₹38,424 crore; the public evidence supports a narrower ammunition story.',
    publishedISO: '2026-12-22',
    publishedLabel: '22 Dec 2026',
    readingTime: '~6 min',
    pages: 79,
    domain: 'Defence & Dual-Use',
    cover: `${LIB}/covers/india_ammunition_energetics_industrial_base.webp`,
    previewPdf: `${LIB}/free%20reports/india_ammunition_energetics_industrial_base_free.pdf`,
    price: 6999,
    priceWithData: 11999,
    headline: 'India forges the shell body. It has not yet shown it can fill the round.',
    thesis: [
      'India’s defence exports reached a record ₹38,424 crore in FY26, and ammunition is the product most often credited for the rise. The public evidence supports a narrower story. About 86% of the ₹14,802 crore increase came from defence public-sector undertakings, only about a fifth of their exports came from the seven ordnance successor companies, and European ammunition shipments of at least USD 872 million since February 2022 are a modest slice of a single year’s exports.',
      'Private metal-part capacity is scaling fast. Propellant, fuzes, proof-range access and licensing are where the report finds the binding constraints, and where public data is thinnest. A forging firm that wins a multi-year shell-body contract is not, by that fact, a maker of finished artillery rounds.',
    ],
    keyNumbers: [
      { val: '₹38,424 cr', label: 'FY26 defence exports, up 62.66% on FY25; covers every defence item, not only ammunition', src: 'Ministry of Defence · 2 Apr 2026 [V]' },
      { val: '~86%', label: 'Share of the ₹14,802 crore increase that came from DPSUs (₹12,682 crore); private firms contributed about 14%', src: 'Ministry figures; Techadyant arithmetic [V / inference]' },
      { val: '~21%', label: 'Share of FY26 DPSU exports from the seven ordnance successor companies (over ₹4,500 crore of ₹21,071 crore)', src: 'Ministry review · 15 Dec 2026 [V / inference]' },
      { val: 'USD 872 m', label: 'Ammunition-related shipments to Europe since February 2022, customs-recorded and cumulative', src: 'Bloomberg / Trade Data Monitor [S]' },
      { val: '159 of 175', label: 'Scaled in-service ammunition variants indigenised by end-2025, up only five in a year', src: 'Ministry figures via IMPRI [S]' },
      { val: '3,000 t/yr', label: 'The one commissioned private TNT plant found in public evidence (SBL Energy, Nagpur)', src: 'Company release · 3 Sep 2024 [S]' },
      { val: 'USD 104.9 m', label: 'Sigma Advanced Systems order for 147,000 base-bleed shell bodies for a North American customer', src: 'Exchange press note · 27 Jul 2026 [V]' },
      { val: '0', label: 'Propellant plants shown producing in public evidence; announced capacity has no commissioning date', src: 'Report Chapters 6 and 9 [S / inference]' },
    ],
    findings: [
      { h: 'The export record is not an ammunition record', claim: 'The ₹38,424 crore total covers naval vessels, aircraft structures, electronics, spares and more. The Ministry release gives no product split, so none of it can be read as ammunition without commodity-level customs data.', src: 'Ministry of Defence release, 2 April 2026 · Ch. 3' },
      { h: 'The surge was public-sector-led', claim: 'DPSU exports rose from ₹8,389 crore to ₹21,071 crore; private exports from ₹15,233 crore to ₹17,353 crore. The successor ordnance companies were only about a fifth of the DPSU total.', src: 'Ministry release; successor-company review, 15 Dec 2026 · Ch. 3' },
      { h: 'Europe is a real but modest slice', claim: 'USD 872 million since February 2022 is a multi-fold rise on the roughly USD 49 million pre-war baseline, yet far too small to explain a ₹14,802 crore jump in one year.', src: 'Bloomberg / Trade Data Monitor; Defence Secretary remarks, 23 Oct 2026 · Ch. 4' },
      { h: 'Metal-part capacity is scaling', claim: 'Stage 1 announcements include a 147,000-body export order, a five-year ready-to-fill agreement at Balu Forge and, by one report, doubled artillery production capacity at Kalyani Strategic Systems.', src: 'Exchange press notes; company statements · Ch. 5' },
      { h: 'Indigenisation is nearly done; the last mile is the hard one', claim: '159 of 175 scaled variants are indigenised, but the pace has slowed to five a year, and the Army names propellants and fuzes as its next raw-material priority.', src: 'Indian Army statement, 2 January 2026; Ministry figures · Ch. 6' },
      { h: 'Energetics are announced more than built', claim: 'One 3,000-tonne TNT plant is commissioned. Reliance’s planned 10,000 tonnes of explosives and 2,000 tonnes of propellant, and other propellant plans, have no public commissioning date.', src: 'Company releases and press reports · Ch. 5 and 6' },
      { h: 'Order books are not capacity', claim: 'Consolidated order books mix ammunition with guided rockets, loitering munitions and propulsion motors. The tracker finds no verified, comparable ammunition-only capacity for any firm.', src: 'Company filings and results; Table 3 · Ch. 5' },
      { h: 'Licensing governs how fast capacity can scale', claim: 'PESO plant licences under the Explosives Rules and SCOMET Category 6 export authorisations gate Stages 2, 4 and 6. Published processing times could not be found.', src: 'Explosives Rules 2008 and 2026 amendment; DDP · Ch. 7' },
    ],
    table: {
      title: 'Working position by value-chain stage',
      intro: 'The report separates conventional ammunition into six stages. Stages 1–5 are shown below; stage 6 (storage, logistics and export authorisation) is licence-gated.',
      head: ['Stage', 'What it covers', 'Working position · evidence'],
      rows: [
        ['1 · Metal parts', 'Shell bodies, casings, inert projectiles', 'Scaling · medium'],
        ['2 · Propellant and explosives', 'One TNT plant commissioned; propellant plans unproven', 'Partial · low'],
        ['3 · Fuzes and initiation', 'Long-term contract and an order; little other data', 'Emerging · low'],
        ['4 · Filling and assembly', 'Established players; private entry gradual', 'Mixed · medium'],
        ['5 · Testing and proof', 'Range access; private access was a stakeholder request', 'Constrained · low'],
      ],
      note: 'A judgement from the evidence, not a measurement.',
    },
    implications: [
      { who: 'For policymakers', text: 'Publishing product-level export data for HS 9306 and 3602 to 3603, processing-time benchmarks for PESO and SCOMET, and measured disclosures on propellant and fuze dependence would let the public tell metal-part momentum from finished-round capability.' },
      { who: 'For buyers and procurement teams', text: 'Stage 1 forging qualification and Stage 4 finished-round qualification are different exercises. Before locking in multi-year delivery schedules, audit energetic-input continuity, proof-range scheduling and the licensing status of the plant that will fill the round.' },
      { who: 'For investors and lenders', text: 'Strip out guided rockets, loitering munitions, propulsion motors and gun platforms when valuing conventional-ammunition exposure, and weigh capital spending against PESO licensing lead times. The report offers no forecast of market share, pricing or returns.' },
    ],
    faqs: [
      { q: 'How much did India’s defence exports reach in FY26?', a: 'A record ₹38,424 crore. About 86% of the ₹14,802 crore rise came from public-sector units, and only about a fifth of their exports came from the seven ordnance successor companies.' },
      { q: 'Can the ₹38,424 crore be read as ammunition exports?', a: 'No. The total covers naval vessels, aircraft structures, electronics, spares and more, and the Ministry release gives no product split.' },
      { q: 'Is European restocking driving Indian ammunition exports?', a: 'The report tests the story. Ammunition-related shipments to Europe were at least USD 872 million since February 2022, a real rise on the pre-war baseline but a modest slice of a single year’s exports.' },
      { q: 'Where is India’s ammunition chain scaling, and where is it not?', a: 'It is scaling in metal parts. It is not yet scaling in propellant, fuzes, proof and licensing.' },
      { q: 'What does the full report include?', a: 'Profiles of ten producers, a chokepoint matrix, three export-durability scenarios and a source-graded evidence register, across 79 pages.' },
    ],
    basis:
      'Derived from the full 79-page report. Primary sources include the Ministry of Defence export release (2 April 2026), the Ministry’s successor-company review (15 December 2026), exchange press notes, company filings and Bloomberg / Trade Data Monitor customs data. Every claim is labelled [V] primary or official, [S] secondary, [U] unverified, [gap] or [inference]. Announcements, orders, commissioned plants and shipments are kept in their own units; USD and EUR figures are not combined into a ratio.',
    related: [
      { href: '/reports/india-loitering-munitions-market/', label: 'Loitering Munitions Market' },
      { href: '/reports/india-private-strategic-weapons-industrial-base/', label: 'Private Strategic Weapons Base' },
    ],
  },

  'india-ai-data-centre-cooling-2026-2035': {
    slug: 'india-ai-data-centre-cooling-2026-2035',
    title: 'India AI Data Centre Cooling 2026–2035',
    kicker: 'AI Infrastructure & Cooling · Strategic Intelligence · 2026',
    subtitle: 'Market evidence, technology choices and domestic supplier capability, from audited capacity inventories and verified transaction records.',
    publishedISO: '2026-09-27',
    publishedLabel: '27 Sep 2026',
    readingTime: '~6 min',
    pages: 59,
    domain: 'AI Infrastructure & Cooling',
    cover: `${LIB}/covers/India_AI_Data_Centre_Cooling.webp`,
    previewPdf: `${LIB}/free%20reports/India_AI_Data_Centre_Cooling_free.pdf`,
    price: 6999,
    headline: 'A documented opportunity, built on evidence rather than uncalibrated forecasts.',
    thesis: [
      'India has a documented data-centre cooling opportunity, but earlier proprietary market forecasts lack an auditable foundation. This report replaces uncalibrated readiness scores with attributed external benchmarks, a dated H1 2026 capacity inventory (1,789 MW operational, 509 MW under construction, 3,351 MW planned), and specific company evidence.',
      'It establishes that cooling architecture depends on the complete system design, not just chip-power thresholds, and identifies verified domestic manufacturing activity alongside the real execution risks in power, water and supply-chain qualification.',
    ],
    keyNumbers: [
      { val: '1,789 MW', label: 'Operational capacity, H1 2026', src: 'Cushman & Wakefield · PUB-16' },
      { val: '509 MW', label: 'Under construction', src: 'Cushman & Wakefield · PUB-16' },
      { val: '3,351 MW', label: 'Planned supply', src: 'Cushman & Wakefield · PUB-16' },
      { val: '7–10%', label: 'US liquid-cooled construction premium', src: 'Turner & Townsend 2025–26 · PUB-22' },
      { val: '~$3 bn', label: 'Global liquid-cooling revenue, 2025 estimate', src: 'Dell’Oro Group · PUB-17' },
      { val: '~$7 bn', label: 'Global liquid-cooling revenue, 2029 forecast', src: 'Dell’Oro Group · PUB-17' },
    ],
    findings: [
      { h: 'Market-scope discipline', claim: 'Public publisher pages give materially different 2025 India estimates, ranging from USD 689.2 million to USD 2,380 million. Different scopes prevent a defensible pooled headline.', src: 'Techadyant analysis · PUB-19 to PUB-21' },
      { h: 'Technology-selection reality', claim: 'NVIDIA documents an air-cooled DGX B200 configuration. A chip-power threshold alone cannot establish a universal requirement for direct liquid cooling.', src: 'NVIDIA documentation · PUB-05' },
      { h: 'Domestic capability, verified', claim: 'Local capability is broader than previously drafted. Schneider announced a Bengaluru liquid-cooling factory, and Vertiv announced rack-level co-engineering with Netweb.', src: 'Company announcements · PUB-24, PUB-25' },
      { h: 'India presence is not indigenous IP', claim: 'India presence does not prove local production of every component. A domestic factory does not establish indigenous intellectual property or a measured local-content percentage.', src: 'Techadyant vendor assessment · Section 11' },
      { h: 'Delivery risks', claim: 'The main execution risks are power and water availability, project timing, equipment compatibility, quality control and service support, not just equipment procurement.', src: 'Techadyant risk framework · Section 5' },
      { h: 'Cost-evidence limits', claim: 'Turner & Townsend reports a 7–10% US construction-cost premium for liquid-cooled facilities. This is a whole-construction benchmark, not an India cooling-equipment quote.', src: 'Turner & Townsend · PUB-22, PUB-23' },
    ],
    table: {
      title: 'Capacity sensitivity to pipeline completion',
      intro: 'The report separates observed inventory from conditional completion across three arithmetic cases.',
      head: ['Case', 'Capacity (MW)', 'What it assumes'],
      rows: [
        ['Observed stock only', '1,789', 'Operational capacity at H1 2026'],
        ['Plus construction', '2,298', 'Adds the 509 MW under construction'],
        ['Plus all pipeline', '5,649', 'Adds the 3,351 MW planned'],
      ],
      note: 'These are conditional arithmetic cases, not promised deliveries. The model assigns no probabilities to construction, assumes no retirements and makes no annual phasing assumptions. Source: Cushman & Wakefield H1 2026; modelled by Techadyant Labs.',
    },
    implications: [
      { who: 'For policymakers', text: 'Public support should address testing, skills and qualification barriers with measurable outcomes. The audit found no substantiated evidence of a dedicated cooling-components PLI or a universal Indian data-centre WUE ceiling; incentives should be appraised for additionality and fiscal cost.' },
      { who: 'For industry', text: 'Operators should tender a complete thermal scope and require acceptance tests, and identify which party owns the server loop, the facility loop, the control logic and the response to leakage. Manufacturers should choose a defined product, secure design rights and prove repeatable quality before adding capacity.' },
      { who: 'For investors', text: 'Financing milestones should link to qualified orders, customer commitments and demonstrated cash conversion. A proposed investment must identify intellectual-property rights and manufacturing-process liability; generic cooling-segment IRRs are not asserted.' },
    ],
    faqs: [
      { q: 'How much AI data centre capacity does India have?', a: 'An audited H1 2026 inventory shows 1,789 MW operational, 509 MW under construction and 3,351 MW planned (Cushman & Wakefield).' },
      { q: 'Do AI data centres always need liquid cooling?', a: 'The report shows cooling architecture follows whole-system design, not a chip-power threshold. NVIDIA documents an air-cooled DGX B200.' },
      { q: 'What domestic cooling capability does India have?', a: 'The report cites Schneider’s Bengaluru liquid-cooling factory, Vertiv’s Pune manufacturing and rack-level co-engineering with Netweb.' },
      { q: 'How much more do liquid-cooled builds cost?', a: 'Turner & Townsend put the construction premium at 7–10%. That is a whole-facility figure, not an India equipment quote.' },
      { q: 'How big is India’s data centre cooling market?', a: 'Public publisher pages give 2025 India estimates from USD 689.2 million to USD 2,380 million. Different scopes prevent a defensible pooled headline, so the report does not publish a single proprietary figure.' },
    ],
    basis:
      'Derived from the full 59-page report (22 tables, 43 sourced records). Primary sources include Cushman & Wakefield’s H1 2026 capacity inventory, Turner & Townsend construction benchmarks, Dell’Oro Group liquid-cooling forecasts, NVIDIA documentation and company announcements. Observed stock is kept separate from conditional pipeline, and India presence is distinguished from indigenous IP. Whole-construction benchmarks are not presented as India equipment quotes.',
    related: [
      { href: '/reports/india-ai-data-centre-networking-optics/', label: 'AI Data Centre Networking and Optics' },
      { href: '/reports/india-ai-compute-corridor-economics/', label: 'AI Compute Corridors' },
    ],
  },
};
