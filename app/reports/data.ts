export type AccessTier = 'free' | 'paid';

export interface ReportMeta {
  slug: string;
  title: string;
  subtitle: string;
  domain: string;
  edition: string;
  published: string;
  publishedLabel: string;
  readingTime: string;
  status: 'published' | 'forthcoming';
  summary: string;
  accent: string;
  access: AccessTier;
  price?: number;
  currency?: 'INR';
  hasPdf: boolean;
  hasDeck?: boolean;
  pages?: number;
  cover?: string;
  previewObject?: string;
  previewPages?: number;
  hasData?: boolean;
  priceWithData?: number;
  dataFilename?: string;
  keywords?: string[];
  faq?: { q: string; a: string }[];
  sources?: string[];
  dateModified?: string;
  seo?: Record<string, any>;
}

export const syncedAt = new Date().toISOString();

export const reports: ReportMeta[] = [{
  slug: 'india-aero-engine-amca-industrial-base',
  title: 'Aero India Will Display the Aircraft. Who Can Build the Engine Underneath?',
  subtitle: 'The engine layer beneath India\'s fighter ambitions: who designs, who manufactures, and what remains imported.',
  domain: 'Aerospace & Defence',
  edition: 'forthcoming',
  published: '2027-01-27',
  publishedLabel: 'Forthcoming: 27 January 2027',
  readingTime: '~ 2h read',
  status: 'forthcoming',
  summary: 'A flagship report on India\'s aero-engine and AMCA industrial base, timed ahead of Aero India 2027 (8–12 February). Maps design, hot-section materials, manufacturing and the dependency on foreign engine partners. Includes a data workbook.',
  accent: '#C8443B',
  access: 'paid',
  price: 6999,
  currency: 'INR',
  hasPdf: false,
  hasDeck: false,
  pages: undefined,
  cover: '',
  previewObject: '',
  previewPages: undefined,
  hasData: true,
  priceWithData: 11999,
  dataFilename: undefined,
  keywords: [],
  faq: [],
  sources: [],
  dateModified: '2027-01-27',
  seo: {

}
}, {
  slug: 'india-freight-corridor-nodes-logistics-parks',
  title: 'Freight Corridor Nodes: Where Logistics Parks Make Money',
  subtitle: 'A node-level atlas of India\'s freight corridors, and the economics that decide which logistics parks earn returns.',
  domain: 'Industrial Infrastructure',
  edition: 'forthcoming',
  published: '2027-01-20',
  publishedLabel: 'Forthcoming: 20 January 2027',
  readingTime: '~ 2h read',
  status: 'forthcoming',
  summary: 'A paid report and data atlas on freight corridor nodes and logistics parks: where cargo, connectivity and warehousing economics line up, and where they do not. Includes a data workbook.',
  accent: '#6366F1',
  access: 'paid',
  price: 6999,
  currency: 'INR',
  hasPdf: false,
  hasDeck: false,
  pages: undefined,
  cover: '',
  previewObject: '',
  previewPages: undefined,
  hasData: true,
  priceWithData: 11999,
  dataFilename: undefined,
  keywords: [],
  faq: [],
  sources: [],
  dateModified: '2027-01-20',
  seo: {

}
}, {
  slug: 'india-satellite-manufacturing-supply-chain',
  title: 'India Satellite Manufacturing Supply Chain: What to Localise First',
  subtitle: 'Where components and materials drive satellite cost, how much is sourced abroad, and which layers India should localise first.',
  domain: 'Space Manufacturing',
  edition: 'forthcoming',
  published: '2027-01-13',
  publishedLabel: 'Forthcoming: 13 January 2027',
  readingTime: '~ 2h read',
  status: 'forthcoming',
  summary: 'A flagship report on the Indian satellite manufacturing supply chain, built on the public record including the IN-SPACe supply chain landscape. Maps EEE components and specialised materials, procurement lead times and localisation priorities. Includes a data workbook.',
  accent: '#3B7DBF',
  access: 'paid',
  price: 6999,
  currency: 'INR',
  hasPdf: false,
  hasDeck: false,
  pages: undefined,
  cover: '',
  previewObject: '',
  previewPages: undefined,
  hasData: true,
  priceWithData: 11999,
  dataFilename: undefined,
  keywords: [],
  faq: [],
  sources: [],
  dateModified: '2027-01-13',
  seo: {

}
}, {
  slug: 'india-cbam-eu-exporter-readiness',
  title: 'Duty-Free Access Is Coming. Can Indian Factories Prove It?',
  subtitle: 'CBAM certificate sales open on 1 February 2027. The India–EU FTA does not remove the carbon bill; supplier evidence decides who keeps the order.',
  domain: 'Trade & Carbon Compliance',
  edition: 'Free Edition · January 2027',
  published: '2027-01-07',
  publishedLabel: 'Forthcoming: 7 January 2027',
  readingTime: '~ 1h read',
  status: 'forthcoming',
  summary: 'A free report on what the India–EU FTA does and does not change for Indian exporters facing the EU Carbon Border Adjustment Mechanism: the two clocks (FTA application and CBAM certificates), why preferential access is not a carbon exemption, actual versus default emissions values, rules-of-origin evidence, contracts and buyer power, and a 30-, 90- and 180-day readiness playbook. A companion data workbook is available separately.',
  accent: '#2BC5B4',
  access: 'free',
  price: undefined,
  currency: 'INR',
  hasPdf: false,
  hasDeck: false,
  pages: undefined,
  cover: '',
  previewObject: '',
  previewPages: undefined,
  hasData: true,
  priceWithData: 11999,
  dataFilename: 'Techadyant-CBAM-Exporter-Readiness-Workbook.xlsx',
  keywords: [],
  faq: [],
  sources: [],
  dateModified: '2027-01-07',
  seo: {
  workbookPrice: 4999
}
}, {
  slug: 'india-ai-data-centre-networking-optics',
  title: 'India AI Data Centre Networking and Optical Interconnects',
  subtitle: 'What the public record shows about transceivers, lasers and supply',
  domain: 'AI Infrastructure',
  edition: 'Edition 1 · December 2026',
  published: '2026-12-25',
  publishedLabel: 'December 2026',
  readingTime: '~ 140 min read',
  status: 'published',
  summary: 'India has an emerging pipeline of SFP-class optical modules, but the public record does not establish a commercially qualified domestic supply chain for the 400G, 800G and 1.6T optics that AI clusters use. This 109-page report tests the official 350% claim against its evidence, profiles the Indian firms and projects on a four-rung capability ladder, locates the scarce upstream layers (lasers, indium phosphide, export controls) and sizes Indian AI-cluster demand at 0.2% to 1.2% of annual global 400G+ shipments in the largest build-out case. It includes a buyer\'s sourcing checklist, a localisation matrix and a register of 66 claims graded against 71 sources.',
  accent: '#00f2ff',
  access: 'paid',
  price: 6999,
  currency: 'INR',
  hasPdf: true,
  hasDeck: false,
  pages: 109,
  cover: 'https://library.techadyant.com/covers/india-ai-data-centre-networking-optics.webp',
  previewObject: 'https://library.techadyant.com/free%20reports/india_ai_data_centre_networking_optics_free.pdf',
  previewPages: 13,
  hasData: true,
  priceWithData: 11999,
  dataFilename: 'India-AI-Data-Centre-Networking-Optical-Interconnects-Data-Workbook-Techadyant-Labs.xlsx',
  keywords: [],
  faq: [{
  a: 'The public record does not establish a commercially qualified domestic supply chain for these optics. India has an emerging pipeline of SFP-class optical modules, and the report grades Indian firms and projects on a four-rung capability ladder.',
  q: 'Does India have a domestic supply chain for 400G, 800G and 1.6T AI data centre optics?'
}, {
  a: 'In the report\'s largest build-out case, Indian AI-cluster demand is 0.2% to 1.2% of annual global 400G+ shipments.',
  q: 'How large is Indian AI-cluster demand for high-speed optics?'
}, {
  a: 'The report locates the scarce upstream layers in lasers, indium phosphide and export controls.',
  q: 'Which upstream layers are the scarce ones?'
}, {
  a: 'A buyer\'s sourcing checklist, a localisation matrix and a register of 66 claims graded against 71 sources, across 109 pages.',
  q: 'What does the report include for buyers?'
}],
  sources: [],
  dateModified: '2026-12-25',
  seo: {
  metaTitle: 'India AI Data Centre Optics: 400G, 800G and 1.6T Supply',
  schemaType: 'Report',
  focusKeyword: 'india ai data centre optical interconnects',
  metaDescription: 'Does India have a domestic supply chain for AI data centre optics? 109 pages on 400G, 800G and 1.6T transceivers, lasers and Indian suppliers.'
}
}, {
  slug: 'india-ammunition-energetics-industrial-base',
  title: 'India Ammunition and Energetics Industrial Base',
  subtitle: 'Export record, producers and constraints',
  domain: 'Defence & Dual-Use',
  edition: 'Edition 1 · December 2026',
  published: '2026-12-22',
  publishedLabel: 'December 2026',
  readingTime: '~ 100 min read',
  status: 'published',
  summary: 'India\'s FY26 defence exports reached a record ₹38,424 crore, but about 86% of the ₹14,802 crore rise came from public-sector units, and only about a fifth of their exports came from the seven ordnance successor companies. This 79-page report reads the export record, tests the European restocking story (at least USD 872 million since February 2022), profiles ten producers and shows where the six-stage ammunition chain is scaling, in metal parts, and where it is not: propellant, fuzes, proof and licensing. It includes a chokepoint matrix, three export-durability scenarios and a source-graded evidence register.',
  accent: '#14b8a6',
  access: 'paid',
  price: 6999,
  currency: 'INR',
  hasPdf: true,
  hasDeck: false,
  pages: 79,
  cover: 'https://library.techadyant.com/covers/india_ammunition_energetics_industrial_base.webp',
  previewObject: 'https://library.techadyant.com/free%20reports/india_ammunition_energetics_industrial_base_free.pdf',
  previewPages: 10,
  hasData: true,
  priceWithData: 11999,
  dataFilename: 'India-Ammunition-Energetics-Industrial-Base-Data-Workbook-Techadyant-Labs.xlsx',
  keywords: [],
  faq: [{
  a: 'A record ₹38,424 crore. About 86% of the ₹14,802 crore rise came from public-sector units, and only about a fifth of their exports came from the seven ordnance successor companies.',
  q: 'How much did India\'s defence exports reach in FY26?'
}, {
  a: 'The report tests the European restocking story, which it puts at no less than USD 872 million since February 2022, and sets it against the wider export record.',
  q: 'Is European restocking driving Indian ammunition exports?'
}, {
  a: 'It is scaling in metal parts. It is not yet scaling in propellant, fuzes, proof and licensing.',
  q: 'Where is India\'s ammunition chain scaling, and where is it not?'
}, {
  a: 'Profiles of ten producers, a chokepoint matrix, three export-durability scenarios and a source-graded evidence register, across 79 pages.',
  q: 'What does the report include?'
}],
  sources: [],
  dateModified: '2026-12-22',
  seo: {
  metaTitle: 'India Ammunition Industrial Base and Defence Exports 2026',
  schemaType: 'Report',
  focusKeyword: 'india ammunition industrial base',
  metaDescription: 'FY26 defence exports hit a record ₹38,424 crore; about 86% of the rise came from public-sector units. 79-page report on ammunition and energetics.'
}
}, {
  slug: 'india-eo-ir-thermal-imaging-supply-chain',
  title: 'Why India\'s Thermal-Sight Boom Still Depends on Imported Detectors',
  subtitle: 'What a listed integrator\'s own prospectus shows, and what customs data cannot',
  domain: 'Defence & Dual-Use',
  edition: 'Edition 1 · December 2026',
  published: '2026-12-17',
  publishedLabel: 'December 2026',
  readingTime: '~ 80 min read',
  status: 'published',
  summary: 'Tonbo Imaging\'s October 2026 prospectus puts international critical components at 54.67% of cost of goods sold in FY26, up from 41.23% in FY24, while the domestic share fell from 40.11% to 11.93%. This 64-page report tests how deep India\'s EO/IR thermal-imaging chain really runs, layer by layer: system integration, detectors, germanium and optics, and coolers. It reads the prospectus, the sixth Positive Indigenisation List, BEL, Paras and RRP Defense filings and customs data, shows why germanium exposure cannot be measured from public trade codes, and gives a layered verdict with the evidence that would change it.',
  accent: '#14b8a6',
  access: 'paid',
  price: 6999,
  currency: 'INR',
  hasPdf: true,
  hasDeck: false,
  pages: 64,
  cover: 'https://library.techadyant.com/covers/india_eor_thermal_imaging_supply_chain.webp',
  previewObject: 'https://library.techadyant.com/free%20reports/india_eo_ir_thermal_imaging_supply_chain_free.pdf',
  previewPages: 10,
  hasData: false,
  priceWithData: undefined,
  dataFilename: undefined,
  keywords: [],
  faq: [{
  a: 'Tonbo Imaging\'s October 2026 prospectus puts international critical components at 54.67% of cost of goods sold in FY26, up from 41.23% in FY24. The domestic share fell from 40.11% to 11.93%.',
  q: 'How import-dependent is India\'s thermal imaging industry?'
}, {
  a: 'System integration, detectors, germanium and optics, and coolers.',
  q: 'Which layers of the chain does the report examine?'
}, {
  a: 'The report shows germanium exposure cannot be measured from public trade codes.',
  q: 'Why can\'t germanium exposure be read from trade data?'
}, {
  a: 'The prospectus, the sixth Positive Indigenisation List, BEL, Paras and RRP Defense filings and customs data, across 64 pages.',
  q: 'What evidence does the report use?'
}],
  sources: [],
  dateModified: '2026-12-17',
  seo: {
  metaTitle: 'India Thermal Imaging Supply Chain: EO/IR Detector Imports',
  schemaType: 'Report',
  focusKeyword: 'india thermal imaging supply chain',
  metaDescription: 'Tonbo\'s FY26 prospectus puts imported components at 54.67% of cost of goods sold, up from 41.23% in FY24. 64-page report on India\'s EO/IR chain.'
}
}, {
  slug: 'india-power-transformers-ehv-grid',
  title: 'Is India\'s Transformer Squeeze a Shortage, a Bottleneck or a Cycle?',
  subtitle: 'Delivery times, CRGO imports, bushings and qualification across India\'s EHV grid equipment supply chain',
  domain: 'Energy Transition & Grid Infrastructure',
  edition: 'Edition 1 · December 2026',
  published: '2026-12-15',
  publishedLabel: 'December 2026',
  readingTime: '~ 60 min read',
  status: 'published',
  summary: 'The Ministry of Power\'s stated delivery time rises from about 15 months at 400 kV to 20–24 months at 765 kV, while CRGO electrical steel imports reached about 323 thousand tonnes in FY26, with four origins supplying about 92% of the main tariff line. This 48-page report separates four constraints, 220–400 kV capacity, 765 kV supply, HVDC converter equipment and CRGO input, and gives a working verdict on each: which lean cyclical, which lean structural, and what evidence would change the view. It covers announced factory expansions, bushing and type-test qualification, the DGTR anti-dumping case and a source-graded evidence register.',
  accent: '#f59e0b',
  access: 'paid',
  price: 6999,
  currency: 'INR',
  hasPdf: true,
  hasDeck: false,
  pages: 48,
  cover: 'https://library.techadyant.com/covers/india_power_transformer_ehv_grid_equipment.webp',
  previewObject: 'https://library.techadyant.com/free%20reports/india_power_transformer_ehv_grid_equipment_free.pdf',
  previewPages: 10,
  hasData: false,
  priceWithData: undefined,
  dataFilename: undefined,
  keywords: [],
  faq: [{
  a: 'The Ministry of Power\'s stated delivery time rises from about 15 months at 400 kV to 20–24 months at 765 kV.',
  q: 'How long do EHV transformer deliveries take in India?'
}, {
  a: 'CRGO imports reached about 323 thousand tonnes in FY26, with four origins supplying about 92% of the main tariff line.',
  q: 'How dependent is India on CRGO electrical steel imports?'
}, {
  a: '220–400 kV capacity, 765 kV supply, HVDC converter equipment and CRGO input.',
  q: 'What are the four constraints the report separates?'
}, {
  a: 'The report gives a working verdict on each constraint: which lean cyclical, which lean structural, and what evidence would change the view.',
  q: 'Is the squeeze cyclical or structural?'
}],
  sources: [],
  dateModified: '2026-12-15',
  seo: {
  metaTitle: 'India Power Transformer Supply Chain: EHV Grid Squeeze',
  schemaType: 'Report',
  focusKeyword: 'india power transformer shortage',
  metaDescription: 'Delivery time rises from about 15 months at 400 kV to 20–24 months at 765 kV, and CRGO imports hit ~323,000 tonnes in FY26. 48-page report.'
}
}, {
  slug: 'india-counter-uas-market-2026-2035',
  title: 'India Counter-UAS Market 2026–2035',
  subtitle: 'Market, technology, manufacturing and strategic opportunities: where ₹11,199 crore of base-case demand meets imported GaN, cooled-detector and FPGA chokepoints',
  domain: 'Defence & Dual-Use',
  edition: 'Edition 1 · December 2026',
  published: '2026-12-05',
  publishedLabel: 'December 2026',
  readingTime: '~ 45 min read',
  status: 'published',
  summary: 'Techadyant Labs sizes India\'s addressable counter-UAS market at ₹11,199.4 crore ($1.27 billion) cumulatively for 2026–2035 in the base case (₹7,115.2 to ₹18,389.1 crore across scenarios), growing from ₹535.0 crore in 2026 to ₹1,981.5 crore in 2035. The Army and Air Force account for 44.8% of demand, but domestic value capture is constrained by imported GaN RF dies, cooled MWIR detector arrays and FPGAs. This 53-page report sets out the model, procurement evidence, component dependencies and a 2026–2035 roadmap; forecasts are Techadyant estimates, not reported data.',
  accent: '#F5B544',
  access: 'paid',
  price: 6999,
  currency: 'INR',
  hasPdf: true,
  hasDeck: false,
  pages: 53,
  cover: 'https://library.techadyant.com/covers/indias%20cuas.webp',
  previewObject: 'https://library.techadyant.com/free%20reports/india\'s_counter_uas_industry_2026-2035_free.pdf',
  previewPages: 15,
  hasData: true,
  priceWithData: 11999,
  dataFilename: 'India-Counter-UAS-Market-2026-2035-Data-Pack-Techadyant-Labs.xlsx',
  keywords: [],
  faq: [],
  sources: [],
  dateModified: '2026-12-05',
  seo: {
  metaTitle: 'India Counter-UAS Market 2026–2035: Size, Demand & Suppliers',
  schemaType: 'Report',
  focusKeyword: 'india counter uas market',
  metaDescription: 'India\'s counter-drone market: ₹11,199 crore (US$1.27 billion) cumulative demand 2026–2035, by service, scenario and where domestic suppliers capture value.'
}
}, {
  slug: '10-technologies-india-cannot-afford-to-depend-on',
  title: '10 Technologies India Cannot Afford to Depend on Others For',
  subtitle: 'An independent assessment of the industrial stack beneath India’s most critical technology domains — free report, with a companion Excel data workbook',
  domain: 'Strategic Technology',
  edition: 'Free Edition · November 2026',
  published: '2026-11-24',
  publishedLabel: 'November 2026',
  readingTime: '~ 90 min read',
  status: 'published',
  summary: 'India\'s strategic technology challenge is not a list of imported products; it is the depth of the industrial stack beneath them. Policy targets and announced investments are strong signals, but they are not outcomes. This free 74-page report assesses ten technology domains where India depends on others, with a companion Excel data workbook.',
  accent: '#38E1C4',
  access: 'free',
  price: undefined,
  currency: 'INR',
  hasPdf: true,
  hasDeck: false,
  pages: 74,
  cover: 'https://library.techadyant.com/covers/10_Technologies_Report.webp',
  previewObject: 'https://library.techadyant.com/free%20reports/Techadyant-10-Technologies-India-Cannot-Afford-to-Depend-On.pdf',
  previewPages: 74,
  hasData: true,
  priceWithData: undefined,
  dataFilename: 'Techadyant-10-Technologies-Data-Workbook.xlsx',
  keywords: ['India critical technologies', 'technology dependence India', 'industrial capability', 'rare earth magnets', 'semiconductor fabs', 'ACC battery', 'machine tools', 'aero engines', 'Semicon 2.0', 'strategic technology India'],
  faq: [{
  a: 'In FY2024-25, China accounted for 81.3% of India\'s metallic permanent-magnet imports by value and 90.4% by quantity (HS 85051190). This represents a sharp increase from 70.9% by value in FY2022-23.',
  q: 'What is India\'s import dependence on rare-earth permanent magnets?'
}, {
  a: 'As of 30 June 2026, only 1.4 GWh of cell capacity has been commissioned against a 50 GWh programme target. This represents 2.8% of the target and belongs to a single beneficiary.',
  q: 'How much ACC battery capacity is actually commissioned in India?'
}, {
  a: 'The Semicon 2.0 outlay is ₹1,27,500 crore (approved July 2026). The National Quantum Mission has an approved outlay of ₹6,003.65 crore for the period 2023-24 to 2030-31, funding four thematic hubs.',
  q: 'What is the total outlay for India\'s semiconductor and quantum missions?'
}, {
  a: 'Not established from public evidence. Current capability consists of licensed manufacture and overhaul (e.g., AL-31FP), while indigenous design (e.g., Kaveri) remains in the testing phase without full flight qualification data disclosed.',
  q: 'Does India have indigenous design authority for fighter aero engines?'
}, {
  a: 'Imports represent approximately 59.4% of domestic consumption by value in FY2025-26. While domestic production is broad, high-end segments like five-axis machining and CNC controls show probable import dependence.',
  q: 'What percentage of machine tools does India import?'
}],
  sources: [],
  dateModified: '2026-11-24',
  seo: {
  entities: ['Techadyant Labs', 'India', 'Semicon 2.0', 'ACC PLI', 'REPM scheme'],
  metaTitle: '10 Technologies India Cannot Afford to Depend on Others For | Techadyant Labs',
  schemaType: 'Report',
  focusKeyword: 'technologies India cannot afford to depend on others for',
  workbookPrice: 4999,
  metaDescription: 'Free 74-page report on 10 strategic technology domains where India depends on others: capability assessments, programme pipelines and evidence. Excel data workbook available.'
}
}, {
  slug: 'india-grid-scale-bess-supply-chain-2026-2035',
  title: 'India Grid-Scale Battery Storage Supply Chain 2026–2035',
  subtitle: 'Market outlook, cell dependence, industrial capability and supplier economics',
  domain: 'Clean Energy & Industrial Systems',
  edition: 'Edition 1 · November 2026',
  published: '2026-11-14',
  publishedLabel: 'November 2026',
  readingTime: '~ 65 min read',
  status: 'published',
  summary: 'India can procure and integrate grid-scale battery storage faster than it can build a competitive domestic cell industry. As of June 2026, the Ministry of Power reported a 46.69 GW / 148.53 GWh pipeline across tendering, awarded and under-construction stages against CEA\'s 47.24 GW / 236.22 GWh 2031–32 requirement. Under the ₹18,100 crore ACC PLI programme, 40 GWh has been awarded but installed plant capacity stood at 1.4 GWh in July 2026. This 68-page report maps the BESS supply chain, models pipeline conversion, project economics and three 2035 scenarios, and evaluates domestic value capture across integration, power electronics, and lifecycle services while electrochemical production scales.',
  accent: '#14b8a6',
  access: 'paid',
  price: 6999,
  currency: 'INR',
  hasPdf: true,
  hasDeck: false,
  pages: 68,
  cover: 'https://library.techadyant.com/covers/BESS.webp',
  previewObject: 'https://library.techadyant.com/free%20reports/India_Grid-Scale_BESS_Supply_Chain_2026-2035_Free.pdf',
  previewPages: 16,
  hasData: true,
  priceWithData: 11999,
  dataFilename: 'India-Grid-Scale-BESS-Data-Workbook-2026-2035-Techadyant-Labs.xlsx',
  keywords: ['grid-scale BESS India', 'battery energy storage supply chain', 'ACC PLI battery', 'CEA National Electricity Plan storage', 'BESS tender pipeline', 'LFP cell manufacturing India', 'Storage Sovereignty Index', 'BESS project economics', 'SECI battery storage', 'clean energy storage India'],
  faq: [{
  a: 'CEA estimates 47.24 GW and 236.22 GWh of BESS in the 2031–32 base case. Total storage is 73.93 GW and 411.4 GWh when pumped storage is included.',
  q: 'How much battery storage does India need by 2031–32?'
}, {
  a: 'The Advanced Chemistry Cell PLI programme has an ₹18,100 crore outlay and a 50 GWh target. MHI reported 40 GWh awarded in February 2025 across four beneficiary consortia.',
  q: 'What is the ACC PLI scheme outlay and target?'
}, {
  a: 'The Ministry of Power reported 15,754 MW and 42,530 MWh under construction as of 30 June 2026. These represent sequential project development stages rather than operating grid assets.',
  q: 'How much BESS capacity is under construction?'
}, {
  a: 'This review found no operative national notification establishing a blanket July 2027 requirement. CEA issued a co-location advisory, and the ESO follows a separate trajectory.',
  q: 'Is battery storage mandatory for all renewable projects from July 2027?'
}, {
  a: 'The workbook uses ₹32,000/kWh as an illustrative turnkey system cost for a 100 MW/400 MWh example, producing a nominal capex of ₹1,280 crore.',
  q: 'What is the illustrative turnkey system cost used in the model?'
}],
  sources: ['CEA National Electricity Plan 2022–32, Volume I: Generation (notified May 2023)', 'Ministry of Power, National Framework for Promoting Energy Storage Systems (Aug 2023)', 'Ministry of Heavy Industries, ACC PLI scheme progress replies (Mar & Jul 2026)', 'Ministry of Power, Rajya Sabha replies on BESS pipeline & safety regulations (Jul & Aug 2026)', 'International Energy Agency, Global Critical Minerals Outlook 2025'],
  dateModified: '2026-11-14',
  seo: {
  entities: ['grid-scale BESS', 'battery energy storage', 'ACC PLI', 'CEA NEP', 'LFP cells', 'power conversion systems', 'Storage Sovereignty Index', 'VGF battery storage'],
  metaTitle: 'India Grid-Scale Battery Storage Supply Chain 2026–2035 | Techadyant Labs',
  schemaType: 'Report',
  focusKeyword: 'India grid-scale BESS supply chain',
  metaDescription: 'Analysis of India\'s grid-scale BESS market, cell localization, ACC PLI progress, and project economics to 2035. 68 pages, 3 scenarios, and companion data workbook.'
}
}, {
  slug: 'closing-the-magnet-gap-india-rare-earth-ecosystem-2026-2035',
  title: 'Closing the Magnet Gap',
  subtitle: 'India\'s rare-earth permanent-magnet and critical-materials processing ecosystem, 2026–2035 — demand to 2035, the REPM scheme, and where to build first',
  domain: 'Critical Minerals & Strategic Materials',
  edition: 'Edition 1 · November 2026',
  published: '2026-11-06',
  publishedLabel: 'November 2026',
  readingTime: '~ 70 min read',
  status: 'published',
  summary: 'India has the rare-earth resource but not the magnet. It mined roughly 2,900 tonnes of REO in 2025 yet operates no commercial-scale sintered NdFeB line, while China holds 60% of mined, 91% of refined and 94% of sintered magnet rare earths. This 73-page report maps the full permanent-magnet value chain, sizes Indian NdFeB demand to 2035 (a near-tripling to ~12,960 tpa in the Base case, ~US$1.0bn), and scores fifteen opportunity surfaces against the ₹7,280 crore REPM scheme and the four Rare Earth Corridors. Its counter-intuitive finding: the magnet line is not where India should move first — a NABL magnet testing and qualification lab, magnet sub-components and NdPr-oxide separation all out-rank it. Every exhibit carries a [V] / [V1] / [Modelled] verification label.',
  accent: '#F97316',
  access: 'paid',
  price: 6999,
  currency: 'INR',
  hasPdf: true,
  hasDeck: false,
  pages: 73,
  cover: 'https://library.techadyant.com/covers/Closing_the_Magnet_Gap.webp',
  previewObject: 'https://library.techadyant.com/free%20reports/closing-the-magnet-gap-india-rare-earth-ecosystem-2026-2035-Free.pdf',
  previewPages: 12,
  hasData: true,
  priceWithData: 11999,
  dataFilename: 'Closing-the-Magnet-Gap-Data-Pack-Techadyant-Labs.xlsx',
  keywords: ['rare earth magnets', 'NdFeB permanent magnets', 'REPM scheme', 'India critical minerals', 'rare earth processing', 'NdPr separation', 'IREL', 'magnet supply chain', 'Rare Earth Corridors', 'magnet qualification'],
  faq: [{
  a: 'Resource is not the constraint. India holds about 6.9 Mt of rare-earth reserves (USGS MCS 2025) and roughly 7.23 Mt of REO locked in 13.15 Mt of monazite (AMD/DAE). The gap is midstream — separation, metal-making and sintering — not the ground. India mined only ~2,900 t of REO in 2025, under 1% of world output, because the conversion chain downstream of mining barely exists.',
  q: 'Does India have enough rare earths to build a magnet industry?'
}, {
  a: 'Three reasons compound. Monazite is thorium-bearing, so its processing sits under atomic-energy control and has been slow to open to private players. Separating individual rare-earth oxides (notably NdPr) is chemically hard, capital-heavy and historically uneconomic against Chinese scale. And no commercial sintered-NdFeB line has yet been commissioned — the final, highest-value step — so even separated oxide would have nowhere domestic to go.',
  q: 'Why doesn\'t India already make permanent magnets if it has the resource?'
}, {
  a: 'The Rare Earth Permanent Magnet (REPM) scheme is a ₹7,280 crore production-linked incentive run by the Ministry of Heavy Industries to build domestic NdFeB magnet capacity — a stated target of about 6,000 tpa — supported by four designated Rare Earth Corridors. The report scores fifteen opportunity surfaces against the scheme and finds the headline magnet line is not the highest-return first move.',
  q: 'What is the REPM scheme?'
}, {
  a: 'The report\'s opportunity-surface scoring (OSS) ranks a NABL-accredited magnet testing and qualification lab first (score 4.20, roughly ₹40–120 crore), ahead of magnet sub-components (4.10), NdPr-oxide separation (4.05) and the full sintered-magnet line (3.85). The logic: testing and sub-components are lower-capital, faster-to-revenue and de-risk every downstream investment, while separation secures the feedstock a magnet line would otherwise import.',
  q: 'If not the magnet line, what should India build first?'
}, {
  a: 'In the Base case, demand roughly triples from about 2,900 tpa in 2026 to 7,740 tpa in 2030 and 12,960 tpa in 2035 — worth around US$1.0bn at US$78/kg. The Bull case reaches ~18,200 tpa and the Bear case ~7,800 tpa by 2035. The report\'s probability-weighted 2035 figure is about 9,500 tpa (scenario weights 20/50/30). NdPr prices are a live risk: roughly US$55/kg in 2024, high-60s in 2025, with a 2026 spike toward ~US$119/kg.',
  q: 'How large will Indian NdFeB magnet demand be by 2035?'
}],
  sources: ['USGS Mineral Commodity Summaries 2025 / 2026 — reserves and production', 'AMD / DAE — India monazite resources (13.15 Mt; 7.23 Mt REO)', 'IEA 2026 — global magnet-rare-earth concentration by stage', 'Ministry of Heavy Industries / PIB — REPM scheme and 2030 demand projection', 'IREL, Nexon Geochem, ARCI and REPM-bid disclosures; CSIS / FDD China export-control timeline'],
  dateModified: '2026-11-06',
  seo: {
  entities: ['rare earth permanent magnets', 'NdFeB', 'REPM scheme', 'Rare Earth Corridors', 'NdPr oxide separation', 'IREL', 'monazite', 'India critical minerals', 'sintered magnet', 'magnet qualification'],
  metaTitle: 'India Rare-Earth Permanent Magnet Ecosystem 2026–2035',
  schemaType: 'Report',
  focusKeyword: 'India rare earth permanent magnets',
  metaDescription: 'India has the rare-earth resource but no commercial sintered NdFeB line. Demand to 2035, the ₹7,280 cr REPM scheme and where to build first. 73 pages.'
}
}, {
  slug: 'india-electronic-grade-chemicals-2026-2035',
  title: 'India’s Electronic-Grade Chemicals and Process Materials, 2026–2035',
  subtitle: 'Market size, import dependence and entry options for Indian suppliers to semiconductor, packaging and solar plants — recurring demand reaches USD 264 million by 2035, led by solar and packaging, not wafer fabs.',
  domain: 'Semiconductor Ecosystems',
  edition: 'Edition 2.2 · October 2026',
  published: '2026-10-22',
  publishedLabel: 'October 2026',
  readingTime: '~ 60 min read',
  status: 'published',
  summary: 'India will buy about USD 86 million of electronic-grade process chemicals, gases and related consumables in 2026, rising to USD 196 million in 2030 and USD 264 million in 2035 on the base case (scenario range USD 154–396 million). The market is smaller, later and more solar-led than the public conversation assumes: in 2035 solar cell lines buy 63% of it, packaging plants 19% and wafer fabs 18%, with fab demand starting only when Dholera reaches volume in 2028. Import dependence falls from 57% to 45% on a location basis, but counting only molecules made in India it is still 62% in 2035. The binding constraint for Indian suppliers is customer qualification and its infrastructure — certified packaging, trace-metal analytics, chain of custody — not plant capital, and Semicon 2.0\'s 30% capex support does not yet pay for it. This 55-page report rebuilds the market bottom-up, facility by facility, maps six categories and 16 product families, tests the Tanfac contract anchor, screens entry routes for contestable revenue, scores twelve Indian companies and sets out seven risk cases and an implementation roadmap; every figure traces to a formula-driven model with 53 validation tests.',
  accent: '#22D3EE',
  access: 'paid',
  price: 10000,
  currency: 'INR',
  hasPdf: true,
  hasDeck: false,
  pages: 55,
  cover: 'https://library.techadyant.com/covers/India_Electronic-Grade_Chemicals_Report.webp',
  previewObject: 'https://library.techadyant.com/free%20reports/India_Electronic-Grade_Chemicals_Report_Free.pdf',
  previewPages: 10,
  hasData: true,
  priceWithData: 15000,
  dataFilename: 'India-Electronic-Grade-Chemicals-2026-2035-Data-Pack-Techadyant-Labs.xlsx',
  keywords: ['electronic-grade chemicals India', 'semiconductor chemicals', 'high-purity chemicals', 'specialty gases', 'HF DHF BOE', 'solar cell chemicals', 'OSAT ATMP consumables', 'Semicon 2.0', 'Dholera fab', 'import dependence', 'Tanfac', 'photoresists'],
  faq: [{
  a: 'Base-case recurring demand reaches USD 264 million in 2035 (scenario range USD 154–396 million), up from USD 86 million in 2026 — about 13% a year. Moving consumption intensities to their bounds gives USD 181–381 million. All future-year figures are modelled.',
  q: 'How large is India’s electronic-grade chemicals market by 2035?'
}, {
  a: 'In 2035 solar cell lines buy 63% of base-case demand (USD 167 million), packaging plants (OSAT/ATMP) 19% and wafer fabs 18%. Fab demand starts only when Tata-PSMC’s Dholera fab reaches volume in 2028.',
  q: 'Who buys electronic-grade chemicals in India?'
}, {
  a: 'About 57% of 2026 demand is imported, falling to 45% by 2035 on the base case. Excluding on-site bulk gases the 2035 figure is 52%; counting only molecules made in India it is 62%.',
  q: 'How import-dependent is India for electronic-grade chemicals?'
}, {
  a: 'HF/DHF/BOE upgrades (about USD 18 million contestable in 2035), specialty-gas filling (USD 30 million) and packaging-plant consumables (USD 18 million). None requires a fab qualification first; a Dholera-only acid line is too small to stand alone.',
  q: 'Where can Indian chemical firms enter first?'
}, {
  a: 'Semicon 2.0 (Rs 1,27,500 crore, approved 15 July 2026) makes materials, chemicals and gases eligible for 30% capital support. No instrument that pays for sampling, supplier audits, split-lot trials or analytical certification was identified.',
  q: 'Does Semicon 2.0 fund customer qualification of chemical suppliers?'
}],
  sources: ['Union Cabinet decisions and government statements on Semicon 2.0 (15 July 2026) and ISM-approved semiconductor units', 'Minister statements on Tata-PSMC Dholera timing (July and September 2026)', 'Tanfac Industries BSE filings — solar-grade DHF contracts (November 2025)', 'Company disclosures — Gujarat Fluorochemicals, Linde India, INOX Air Products, Fujifilm and others', 'SEMI fab-capacity data; TECHCET market estimates via Semiconductor Digest; photoresist market research [MR]', 'Techadyant Labs bottom-up demand model v2.6 (facility × utilisation × intensity; 53 validation tests)'],
  dateModified: '2026-10-22',
  seo: {
  entities: ['Tata-PSMC Dholera', 'Semicon 2.0', 'India Semiconductor Mission', 'Tanfac Industries', 'Gujarat Fluorochemicals', 'Linde India', 'INOX Air Products', 'Tata TSAT'],
  metaTitle: 'India Electronic-Grade Chemicals Market 2026–2035 | Techadyant Labs',
  schemaType: 'Report',
  description: 'India electronic-grade chemicals 2026–2035: demand USD 86m→264m, solar 63% vs fabs 18%, imports 57%→45% (62% molecular), entry routes and Semicon 2.0 gaps.',
  focusKeyword: 'India electronic-grade chemicals market',
  metaDescription: 'India buys about USD 86 million of electronic-grade chemicals in 2026, rising to USD 264 million by 2035 (base case), led by solar and packaging. 55 pages.'
}
}, {
  slug: 'governing-logistics-s3-logic',
  title: 'Governing Logistics Under Systemic Disruption',
  subtitle: 'The S³-LOGIC framework as a governance diagnostic for India’s multimodal infrastructure system',
  domain: 'Industrial Infrastructure',
  edition: 'Guest Research Paper · October 2026',
  published: '2026-10-09',
  publishedLabel: 'October 2026',
  readingTime: '~ 75 min read',
  status: 'published',
  summary: 'An author-led research paper proposing the S³-LOGIC framework for assessing governance conditions across India’s Western and Eastern Dedicated Freight Corridors and coastal maritime logistics. It examines sustainability, sovereignty and shock-resilience as mutually necessary conditions, and sets out a governance reform agenda for multimodal infrastructure. The methodology, scores and conclusions are those of the named authors.',
  accent: '#2B7BBB',
  access: 'free',
  price: undefined,
  currency: 'INR',
  hasPdf: true,
  hasDeck: false,
  pages: 53,
  cover: 'https://library.techadyant.com/covers/Governing%20Logistics%20Under%20Systemic%20Disruption.webp',
  previewObject: 'https://labs.techadyant.com/previews/governing-logistics-s3-logic.pdf',
  previewPages: 53,
  hasData: false,
  priceWithData: undefined,
  dataFilename: undefined,
  keywords: ['India logistics governance', 'multimodal infrastructure', 'Dedicated Freight Corridor', 'ULIP', 'logistics data governance', 'coastal shipping', 'freight resilience', 'S3-LOGIC'],
  faq: [{
  a: 'A governance diagnostic for multimodal logistics that scores three non-substitutable pillars (Sustainability, Sovereignty, Shock-Resilience) on a 1 to 5 scale, with a composite band set by the weakest pillar.',
  q: 'What is the S3-LOGIC framework?'
}, {
  a: 'All three assessed corridors are Fragile: the Western Dedicated Freight Corridor scores 2.30, the Eastern 2.20 and the Coastal Maritime Corridor 2.10. Sustainability is near 3.0 to 3.2, but sovereignty (1.6 to 1.8) and shock-resilience (1.7 to 1.9) are the binding constraints.',
  q: 'How do India freight corridors score on governance?'
}, {
  a: 'India logistics digitalisation, notably the Unified Logistics Interface Platform (ULIP), is advancing faster than the institutions needed to govern logistics-data stewardship, platform accountability and sovereign control of freight information. The DPDP Act 2023 covers personal data but not operational logistics data.',
  q: 'Why is sovereignty the weakest governance pillar?'
}, {
  a: 'Seven prescriptions, led by a National Logistics Data Sovereignty Act, MSME-accessible ULIP APIs and a National Freight Corridor Resilience Authority, plus a coastal freight governance programme, a freight demand-moderation instrument, annual platform governance audits and port data-sovereignty clauses.',
  q: 'What governance reforms does the paper recommend?'
}, {
  a: 'An author-led guest research paper by B. Rama Rao and K. V. Ramakrishna, published by Techadyant Labs. Free to read and download as a 53-page PDF.',
  q: 'Who wrote this report and is it free to read?'
}],
  sources: ['Rama Rao, B. and Ramakrishna, K. V. — Governing Logistics Under Systemic Disruption (2026)', 'NITI Aayog, DPIIT, Ministry of Railways, Ministry of Ports Shipping and Waterways, World Bank and OECD material cited by the authors'],
  dateModified: '2026-10-09',
  seo: {
  author: 'B. Rama Rao and K. V. Ramakrishna',
  authors: ['B. Rama Rao', 'K. V. Ramakrishna'],
  entities: ['India logistics governance', 'Western Dedicated Freight Corridor', 'Eastern Dedicated Freight Corridor', 'Coastal Maritime Corridor', 'Unified Logistics Interface Platform (ULIP)', 'S3-LOGIC framework', 'National Logistics Data Sovereignty Act', 'Sagarmala Programme', 'Digital Personal Data Protection Act 2023', 'National Logistics Policy 2022'],
  includes: ['Full 53-page research paper (PDF)', 'The S3-LOGIC governance diagnostic and band-classification criteria', 'Corridor-level governance scores for the Western DFC, Eastern DFC and Coastal Maritime corridor', 'Seven-point governance reform programme (G1 to G7)', 'India, China and EU comparative context', 'Full bibliography supplied by the authors'],
  metaTitle: 'Governing Logistics Under Systemic Disruption | Free Research Paper',
  schemaType: 'Report',
  focusKeyword: 'India logistics governance',
  metaDescription: 'A free author-led research paper on governance risks in India’s freight corridors: sustainability, logistics-data sovereignty and shock resilience.',
  externalPublication: true
}
}, {
  slug: 'india-electronic-warfare-market-2026-2035',
  title: 'India Electronic Warfare Market 2026–2035',
  subtitle: 'Market size, forecast, key players and defence programmes across the EW, SIGINT and counter-UAS base — demand is locked in after Operation Sindoor; the binding constraints are now RF component sovereignty, cognitive-EW software and procurement velocity.',
  domain: 'Defence & Dual-Use',
  edition: 'Edition 1 · October 2026',
  published: '2026-10-07',
  publishedLabel: 'October 2026',
  readingTime: '~ 95 min read',
  status: 'published',
  summary: 'India\'s electronic-warfare and SIGINT industrial base is the most strategically consequential — and least documented — segment of its defence ecosystem. After Operation Sindoor, over ₹70,000 crore has been committed to EW line items in twelve months, so demand is locked in; the binding constraints are now GaN MMIC fabrication (still ~75% imported, with SiC substrate and MOCVD reactors 95–100% imported), cognitive-EW software (India at TRL 4–5 against the PLA\'s TRL 6–7), and a 9.5-year procurement cycle running at 2.4× the peer average. This 98-page report is the first sub-component-level map of the RF base — import-dependency and capability-gap matrices, BEL and Astra Microwave order-book analysis, the space-SIGINT gap versus China, and three 2026–2035 market-sizing scenarios from ₹9,200 crore (Stagnant Continuity) to ₹22,000 crore (Strategic Breakout). Every exhibit carries a [V] / [V1] / [Modelled] verification label.',
  accent: '#38BDF8',
  access: 'paid',
  price: 6999,
  currency: 'INR',
  hasPdf: true,
  hasDeck: false,
  pages: 98,
  cover: 'https://library.techadyant.com/covers/india-electronic-warfare-market-2026-2035.webp',
  previewObject: 'https://library.techadyant.com/free%20reports/india-electronic-warfare-market-2026-2035-Free.pdf',
  previewPages: 28,
  hasData: true,
  priceWithData: 11999,
  dataFilename: 'India-Electronic-Warfare-Market-2026-2035-Data-Pack-Techadyant-Labs.xlsx',
  keywords: ['electronic warfare', 'EW SIGINT', 'counter-UAS', 'GaN MMIC', 'cognitive EW', 'BEL', 'Astra Microwave', 'DRDO Pragyashakti', 'RF component sovereignty', 'defence electronics'],
  faq: [{
  a: 'The committed-programme baseline values the Indian EW market at ₹3,200 crore in FY24, rising to ₹9,200 crore by FY35 under Stagnant Continuity, ₹15,000 crore under Constrained Acceleration, and ₹22,000 crore under Strategic Breakout. These are Techadyant modelled scenarios, not forecasts of certainty.',
  q: 'How big is India\'s electronic warfare market?'
}, {
  a: 'GaN-on-SiC HEMT MMICs remain approximately 75% import-dependent as of FY26, even after DRDO\'s SSPL and GAETEC cleared functionality tests placing India among roughly seven nations with deployment-ready GaN HEMT MMICs. Upstream is worse: SiC substrate 95%, MOCVD reactors 100%, specialty gases 95% imported.',
  q: 'What share of GaN MMICs does India still import?'
}, {
  a: 'Pakistani Chinese-origin CHL-906 jammers defeated roughly 70% of indigenous Indian drones in the first 48 hours, and a September 2025 Dehradun trial of 46 indigenous UAV vendors under GPS-denied conditions produced zero qualifying passes — prompting a ₹10,000 crore EW-hardened prototype fund.',
  q: 'Why did Operation Sindoor change Indian EW planning?'
}, {
  a: 'Launched by DRDO on 30 October 2025, Pragyashakti is a common EW software framework unifying American, Russian, French (SPECTRA) and indigenous (Samyukta) EW assets across the three services via AI, structured around 8 CSCIs on a 25-month timeline.',
  q: 'What is Project Pragyashakti?'
}, {
  a: 'India\'s Acceptance-of-Necessity-to-first-delivery cycle averages 9.5 years, about 2.4 times the peer-country average of roughly 4.0 years (US 3.5, France 4.2, Israel 3.0, South Korea 4.0, China 2.5). Cycle compression is identified as the single highest-leverage reform.',
  q: 'How long is India\'s defence procurement cycle?'
}],
  sources: ['Ministry of Defence — Annual Reports 2024-25 / 2025-26; DAC/AoN disclosures', 'Bharat Electronics Limited — Annual Reports FY22–FY26 (turnover ₹26,750 Cr, order book ₹74,000 Cr)', 'Astra Microwave Products — Annual Reports FY24/FY25; Q1 FY27 investor presentation', 'DRDO — SAMANVAY 2025 disclosures; SSPL/GAETEC publications; Project Pragyashakti', 'IISS — The Military Balance 2025; CSIS China Power Project (Yaogan-30)', 'Jane\'s — Radar and Electronic Warfare Systems; DGFT / Wassenaar / MTCR (SCOMET); WPC NFAP; Tracxn / BSE/NSE filings'],
  dateModified: '2026-10-07',
  seo: {
  metaTitle: 'India Electronic Warfare Market 2026–2035: Size and Players',
  schemaType: 'Report',
  description: 'India electronic warfare market 2026–2035: ₹3,200 Cr (FY24) to ₹9,200–22,000 Cr (FY35), GaN MMIC 75%+ imported, cognitive EW at TRL 4–5 vs PLA 6–7, a 9.5-year procurement cycle, and the RF-component sovereignty, SIGINT and counter-UAS map of India\'s EW industrial base.',
  focusKeyword: 'india electronic warfare market',
  metaDescription: 'After Operation Sindoor, over ₹70,000 crore has been committed to EW line items in twelve months. 98-page report on India\'s EW and SIGINT base.'
}
}, {
  slug: 'india-private-strategic-weapons-industrial-base',
  title: 'India’s Private Strategic Weapons Industrial Base',
  subtitle: 'Market intelligence, technology sovereignty, and commercial capability across the missile, rocket, and precision-munitions ecosystem — 2026–2035.',
  domain: 'Defence & Dual-Use',
  edition: 'Edition 1 · October 2026',
  published: '2026-10-01',
  publishedLabel: 'October 2026',
  readingTime: '~ 75 min read',
  status: 'published',
  summary: 'India’s strategic weapons industrial base has shifted structurally from a state monopoly to a distributed public–private ecosystem. A ₹2.45 lakh crore decadal addressable market (2026–2035) and DRDO’s Development-cum-Production Partner (DcPP) framework have pulled private primes to 24% of national defence production, with five industrial houses — L&T, Tata Advanced Systems, Kalyani, Adani and Solar — now holding end-to-end integration or critical prime sub-assembly capability. The transition is real but uneven: an 85–90% import dependency for terminal missile seekers and zero private-sector dynamic testing ranges remain the chokepoints that decide how much of the opportunity Indian industry captures. This 78-page report maps the capability matrix, the localisation-gap and value-chain structure, the industrial-corridor and geographic build-out, and three 2030–2035 scenarios — every exhibit carrying a [V] / [V1] / [Modelled] verification label.',
  accent: '#F59E0B',
  access: 'paid',
  price: 6999,
  currency: 'INR',
  hasPdf: true,
  hasDeck: false,
  pages: 78,
  cover: 'https://library.techadyant.com/covers/india-private-strategic-weapons-industrial-base.webp',
  previewObject: 'https://library.techadyant.com/free%20reports/india-private-strategic-weapons-industrial-base-Free.pdf',
  previewPages: 13,
  hasData: true,
  priceWithData: 11999,
  dataFilename: 'Indias-Private-Strategic-Weapons-Industrial-Base-Data-Pack-Techadyant-Labs.xlsx',
  keywords: ['India defence', 'strategic weapons', 'missiles', 'DRDO DcPP', 'private defence primes', 'indigenisation', 'terminal seekers', 'defence exports', 'defence industrial corridors', 'precision munitions'],
  faq: [{
  a: 'The private-sector contribution to national defence production reached 24% (approximately ₹42,000 crore) in FY 2025-26, up from 15% in FY 2017-18, driven by growth in artillery, rocket propellants and munitions manufacturing.',
  q: 'What is the private-sector share in India’s defence production?'
}, {
  a: 'Between 2026 and 2035, the Indian private sector is estimated to address a cumulative market of ₹2.45 lakh crore (approximately USD 29 billion) across missiles, rockets, precision munitions and advanced subsystem electronics. This is a Techadyant modelled estimate, not a forecast of certainty.',
  q: 'What is the addressable market for private strategic weapons in India?'
}, {
  a: 'India has zero private-sector missile testing ranges. All dynamic firing must queue through DRDO-controlled facilities such as ITR Chandipur and Pokhran, creating 6–18 month scheduling backlogs that threaten private qualification timelines.',
  q: 'How many private missile testing ranges exist in India?'
}, {
  a: 'Terminal guidance seekers (imaging infrared and active millimetre-wave) remain the single greatest vulnerability, with an 85–90% import dependency on Israel, Russia and France — representing a decadal ₹35,000 crore domestic-substitution opportunity.',
  q: 'What is India’s import dependency for missile terminal seekers?'
}, {
  a: 'DRDO transferred over 950 technologies to domestic industry in FY24, including 256 formal licensing agreements — an eightfold increase over seven years that reframes DRDO’s role toward R&D architect.',
  q: 'How many technologies did DRDO transfer to private industry recently?'
}],
  sources: ['Ministry of Defence — Union Budget documents, Demands for Grants (FY 2018-19 to FY 2026-27)', 'Department of Defence Production (DDP) — annual defence-production statistics and export authorisations', 'DRDO — DIITM Compendium of Technologies (2020–2026)', 'Department of Military Affairs — 1st–5th Positive Indigenisation List notifications (2020–2024)', 'Corporate disclosures — Bharat Dynamics, L&T, Tata Advanced Systems, Bharat Forge/Kalyani, Solar Industries, Adani Defence & Aerospace (FY20–FY26)', 'Techadyant Strategic Weapons Database (v2026.3) and proprietary TAM/SAM econometric modelling'],
  dateModified: '2026-10-04',
  seo: {
  metaTitle: 'India Private Strategic Weapons Industrial Base 2026–2035',
  schemaType: 'Report',
  description: 'India’s private strategic weapons industrial base, 2026–2035: the ₹2.45 lakh crore decadal private addressable market, DRDO’s DcPP framework, private-prime capability, the terminal-seeker localisation gap, defence-corridor build-out and three 2035 scenarios.',
  focusKeyword: 'india private strategic weapons industry',
  metaDescription: 'A ₹2.45 lakh crore decadal addressable market and DRDO\'s DcPP framework are reshaping missiles and munitions. 78-page report on private industry.'
}
}, {
  slug: 'india-ai-data-centre-cooling-2026-2035',
  title: 'India AI Data Centre Cooling 2026–2035',
  subtitle: 'Market evidence, technology choices, and domestic supplier capability — from audited capacity inventories and verified transaction records.',
  domain: 'AI Infrastructure & Cooling',
  edition: 'Edition 1 · September 2026',
  published: '2026-09-27',
  publishedLabel: 'September 2026',
  readingTime: '~ 90 min read',
  status: 'published',
  summary: 'India\'s AI data-centre cooling opportunity is real but frequently overstated. This report replaces uncalibrated market forecasts with an audited H1 2026 capacity inventory — 1,789 MW operational, 509 MW under construction and 3,351 MW planned (Cushman & Wakefield) — and attributed external benchmarks rather than a single proprietary TAM. It shows that cooling architecture follows the whole system design, not a chip-power threshold (NVIDIA documents an air-cooled DGX B200), and that India\'s domestic capability is broader than assumed: Schneider\'s Bengaluru liquid-cooling factory, Vertiv\'s Pune manufacturing and rack-level co-engineering with Netweb. Global liquid-cooling revenue runs at roughly $3 billion (2025) toward about $7 billion by 2029 (Dell\'Oro), and liquid-cooled builds carry a 7–10% construction premium (Turner & Townsend) — a whole-facility figure, not an India equipment quote. Across 59 pages, 22 tables and 43 sourced records, it separates observed stock from conditional pipeline, distinguishes India presence from indigenous IP, and frames the real execution risks — power, water, qualification and service support — for the policymakers, operators and investors deciding where domestic value can actually be captured.',
  accent: '#14B8A6',
  access: 'paid',
  price: 4900,
  currency: 'INR',
  hasPdf: true,
  hasDeck: false,
  pages: 59,
  cover: 'https://library.techadyant.com/covers/India_AI_Data_Centre_Cooling.webp',
  previewObject: 'https://library.techadyant.com/free%20reports/India_AI_Data_Centre_Cooling_free.pdf',
  previewPages: 12,
  hasData: false,
  priceWithData: undefined,
  dataFilename: undefined,
  keywords: ['India data centre cooling', 'liquid cooling', 'immersion cooling', 'direct liquid cooling', 'AI data centre', 'thermal management', 'data centre capacity', 'domestic manufacturing'],
  faq: [{
  a: 'An audited H1 2026 inventory shows 1,789 MW operational, 509 MW under construction and 3,351 MW planned (Cushman & Wakefield).',
  q: 'How much AI data centre capacity does India have?'
}, {
  a: 'The report shows cooling architecture follows whole-system design, not a chip-power threshold. NVIDIA documents an air-cooled DGX B200.',
  q: 'Do AI data centres always need liquid cooling?'
}, {
  a: 'The report cites Schneider\'s Bengaluru liquid-cooling factory, Vertiv\'s Pune manufacturing and rack-level co-engineering with Netweb.',
  q: 'What domestic cooling capability does India have?'
}, {
  a: 'Turner & Townsend put the construction premium at 7–10%. That is a whole-facility figure, not an India equipment quote.',
  q: 'How much more do liquid-cooled builds cost?'
}],
  sources: [],
  dateModified: '2026-09-27',
  seo: {
  metaTitle: 'India AI Data Centre Cooling Market 2026–2035',
  schemaType: 'Report',
  focusKeyword: 'india data centre cooling market',
  metaDescription: 'Audited H1 2026 inventory: 1,789 MW operational, 509 MW under construction, 3,351 MW planned. 59-page report on cooling choices and suppliers.'
}
}, {
  slug: 'india-military-aerospace-manufacturing-ecosystem',
  title: 'India’s Military Aerospace Manufacturing Ecosystem',
  subtitle: 'From aircraft assembly to industrial sovereignty — propulsion, subsystems, IP and exports, and the choice that decides 2035',
  domain: 'Industrial & Deep Tech',
  edition: 'Flagship Edition',
  published: '2026-09-16',
  publishedLabel: 'September 2026',
  readingTime: '~ 55 min read',
  status: 'published',
  summary: 'India’s military aerospace industry has reached an inflection point: a 1,500+ aircraft-and-helicopter procurement pipeline worth roughly ₹2,50,000 crore over 2025–2035, a private-sector prime layer that can now build (TASL’s C-295, HAL’s Tejas and rotorcraft, Mahindra, L&T), and policy tailwinds from the 75% domestic capital earmark and five positive-indigenisation lists. Yet the sovereignty question is unresolved below the airframe: India imports 85–90% of aircraft-engine value and depends on foreign supply for single-crystal turbine blades, FADEC, aerospace-grade semiconductors, AESA T/R modules and superalloys. This report maps the full ecosystem — the 16-subsystem architecture, the prime and Tier-1/2/3 supplier network, eleven ₹1,000 crore-plus opportunity surfaces, the critical-dependency chain, and a three-scenario 2035 outlook (Assembly Nation, Deep Localisation, Indigenous Stack) separated by whether India invests in the layers it does not yet own. It prescribes the capital, the certification capacity and the engine programme required to move from assembly to genuine industrial sovereignty.',
  accent: '#60A5FA',
  access: 'paid',
  price: 6999,
  currency: 'INR',
  hasPdf: true,
  hasDeck: false,
  pages: 158,
  cover: 'https://library.techadyant.com/covers/Indian_Military_Aerospace.webp',
  previewObject: 'https://library.techadyant.com/free%20reports/India_Military_Aerospace_Manufacturing_Ecosystem_Free.pdf',
  previewPages: 15,
  hasData: true,
  priceWithData: 11999,
  dataFilename: 'India-Military-Aerospace-Manufacturing-Ecosystem-Data-Pack-Techadyant-Labs.xlsx',
  keywords: ['India military aerospace', 'India aerospace manufacturing', 'aircraft engine dependency India', 'AMCA', 'Tejas Mk1A Mk2', 'C-295 India', 'MRFA', 'aerospace indigenisation India', 'single-crystal turbine blade', 'FADEC India', 'AESA radar India', 'India aerospace 2035', 'defence aerospace ecosystem', 'aerospace Tier-2 suppliers India'],
  faq: [{
  a: 'The report estimates approximately ₹2,50,000 crore of cumulative industrial value over 2025-2035 across major aerospace programmes.',
  q: 'How large is India’s military aerospace opportunity?'
}, {
  a: 'The report estimates aircraft engine dependency at approximately 85-90% by value across major programmes.',
  q: 'How dependent is India on foreign aircraft engines?'
}, {
  a: 'Scenario B, Deep Localisation, has a 45% likelihood and projects 60-75% indigenous content and $8-12 billion annual exports by 2035.',
  q: 'What indigenous content scenario is considered most likely?'
}, {
  a: 'The report estimates ₹25,000-30,000 crore of private capital deployment over 2025-2035.',
  q: 'How much private capital could Indian aerospace require?'
}, {
  a: 'The report identifies ₹50,000-75,000 crore of focused industrial investment over 10 years and a ₹30,000 crore indigenous 110 kN engine programme as strategic capability requirements.',
  q: 'What investment is proposed for India’s indigenous aerospace stack?'
}],
  sources: ['Union Budget documents (MoD, MoCA)', 'Ministry of Defence Annual Reports & DAC clearances', 'DPIIT FDI statistics', 'PIB releases (MoD Year End Review, positive indigenisation lists)', 'CAG audit reports', 'HAL, BEL and company disclosures', 'Techadyant Labs Company Database, Programme Tracker and Capability Assessment Framework'],
  dateModified: '2026-09-16',
  seo: {
  metaTitle: 'India Military Aerospace Manufacturing Ecosystem 2026–2035',
  focusKeyword: 'india military aerospace manufacturing',
  metaDescription: 'India’s military aerospace ecosystem faces a strategic choice: assembly-led growth or deeper control of propulsion, subsystems, IP and exports by 2035.'
}
}, {
  slug: 'india-cloud-question',
  title: 'The Cloud Question',
  subtitle: 'India\'s Dependence on Foreign Hyperscalers and the Sovereign Cloud Challenge',
  domain: 'Cloud & Enterprise Sovereignty',
  edition: 'Edition 2026',
  published: '2026-09-12',
  publishedLabel: 'September 2026',
  readingTime: '~ 2h read',
  status: 'published',
  summary: 'India\'s public cloud spend reaches $17.5 billion in 2026 and heads toward $30 billion by 2029 (IDC) — yet 63% of the global market sits with three American hyperscalers (AWS 29%, Azure 20%, Google 13%), and India\'s enterprises are structurally bound to them. This report measures that dependence with a composite Enterprise Dependency Index of 0.63/1.00 and, across 14 parts, 150 chapters and 52 exhibits, separates the 2–4% of workloads (T1) that genuinely require sovereignty from the ~96% that do not. It maps the $45 billion+ of announced hyperscaler FDI (AWS $12.7B, Microsoft $17.5B, Google $15B), the ₹10,372-crore IndiaAI compute mission and its 38,000+ GPUs, the ~1.6 GW of live data-centre capacity against a 6–12 GW 2030 band, and the legal seam the US CLOUD Act opens against India\'s DPDP regime (Rules notified 13 Nov 2025). A switching-cost model, the Techadyant Cloud Opportunity Score and a four-scenario 2030/2035 forecast trace where a credible Indian sovereign-cloud alternative can realistically be built — and where it cannot. The central finding: sovereignty is not a wholesale exit from the hyperscalers but a targeted, tiered strategy, priced against genuine risk rather than rhetoric.',
  accent: '#818CF8',
  access: 'paid',
  price: 6999,
  currency: 'INR',
  hasPdf: true,
  hasDeck: false,
  pages: 119,
  cover: 'https://library.techadyant.com/covers/Indias%20cloud%20question.webp',
  previewObject: 'https://library.techadyant.com/free%20reports/Techadyant_Cloud_Question_2026_2035_PublishReady_Free.pdf',
  previewPages: 25,
  hasData: true,
  priceWithData: 11999,
  dataFilename: 'The-Cloud-Question-Data-Pack-Techadyant-Labs.xlsx',
  keywords: ['India cloud sovereignty', 'hyperscaler dependence', 'sovereign cloud', 'DPDP Act', 'enterprise cloud India', 'data localisation', 'Enterprise Dependency Index'],
  faq: [],
  sources: [],
  dateModified: '2026-09-12',
  seo: {
  metaTitle: 'India Cloud Dependence: Hyperscalers and Sovereign Cloud',
  schemaType: 'Report',
  focusKeyword: 'india sovereign cloud',
  metaDescription: 'India\'s public cloud spend reaches $17.5 billion in 2026 (IDC), yet 63% of the global market sits with three US hyperscalers. 119-page report.'
}
}, {
  slug: 'india-tech-transfer-ecosystem',
  title: 'India\'s Industrial Technology Transfer Ecosystem',
  subtitle: '52 DRDO labs, 37 CSIR labs, 23 IITs, IISc and nine defence PSUs - why India\'s public R&D converts only ~1.1% of projects into products, and the five-pillar reform agenda that can move it from 5% to 12% of global deep-tech output.',
  domain: 'Technology Sovereignty Opportunity',
  edition: 'Strategic Intelligence · 2026 Edition · v1.0',
  published: '2026-09-07',
  publishedLabel: 'September 2026',
  readingTime: '~ 2h read',
  status: 'published',
  summary: 'India has built one of the developing world\'s largest public research apparatuses - 52 DRDO laboratories, 37 CSIR laboratories, 23 IITs, IISc and nine Defence PSUs generating ~₹65,000 crore in revenue - yet converts it poorly: DRDO\'s project-to-product rate is an estimated ~1.1%, the DPSUs invest 1.4% of revenue in R&D against a 5-8% global benchmark, and the IITs convert ~7.7% of patents into spin-offs. R&D intensity stands at 0.65% of GDP, one-fifth the OECD average. With no Bayh-Dole-equivalent law, under-built technology licensing offices and a TRL 7-9 valley of death, the report maps where value leaks across DRDO, CSIR, IITs/IISc, DPSUs, TLOs, patents and spin-offs - and sets out a five-pillar reform agenda (legislative, institutional, capital, capacity, talent) with a $5 billion National Deep-Tech Fund, moving India from 5% (Incremental) toward 12% of global deep-tech output by 2035 (Accelerated base case).',
  accent: '#0B2545',
  access: 'paid',
  price: 6999,
  currency: 'INR',
  hasPdf: true,
  hasDeck: false,
  pages: 129,
  cover: 'https://library.techadyant.com/covers/Tech_Transfer_Ecosystem.webp',
  previewObject: 'https://library.techadyant.com/free%20reports/Techadyant_India_Tech_Transfer_Ecosystem_Free.pdf',
  previewPages: 28,
  hasData: true,
  priceWithData: 10999,
  dataFilename: 'Techadyant-India-Tech-Transfer-Ecosystem-Data-Pack-Techadyant-Labs.xlsx',
  keywords: ['india technology transfer ecosystem', 'DRDO technology transfer', 'CSIR lab to market', 'IIT tech transfer office', 'defence R&D commercialisation india', 'india patent commercialisation', 'Bayh-Dole India equivalent', 'publicly funded research IP india', 'india deep tech spin-offs', 'DPSU R&D intensity', 'National Deep-Tech Fund india', 'india contract R&D'],
  faq: [{
  a: 'India\'s R&D intensity is 0.65% of GDP (2023) - about one-fifth the OECD average of 2.73% and one-eighth Israel\'s 5.44%. DRDO\'s project-to-product conversion is an estimated ~1.1% (cumulative proxy since 1958), the nine defence PSUs invest ~1.4% of revenue in R&D vs a 5-8% global benchmark, and the IITs convert ~7.7% of patents filed into spin-offs.',
  q: 'How big is India\'s technology transfer gap?'
}, {
  a: 'The absence of a Bayh-Dole-equivalent law. The 1980 US Bayh-Dole Act gave universities title to inventions from federally funded research; India\'s Public Funded R&D Bill (2010) was never enacted, and the ANRF Act 2023 addresses research funding, not IP ownership. Without clarity on who owns IP in publicly funded research, licensing and spin-off conversion stay structurally depressed.',
  q: 'What is India\'s biggest structural weakness in tech transfer?'
}, {
  a: 'The commercial layer is led by a four-institution core - IIT-Bombay, IIT-Madras, IISc and ISRO - which traces to ~85% of deep-tech spin-off capital. IIT-Madras leads the report\'s TLO maturity heatmap. More than 40 deep-tech spin-offs (Skyroot, Agnikul, Pixxel, IdeaForge, Ather Energy) have raised over $1.5 billion in the past decade.',
  q: 'Which institutions transfer the most technology?'
}, {
  a: 'A five-pillar 2026-2028 agenda: (1) a Bayh-Dole-equivalent Indian Publicly-Funded Research IP Act by 2028; (2) ANRF operationalisation plus DRDO Cadre Reform Phase 2; (3) a $5 billion National Deep-Tech Fund as a fund-of-funds; (4) a National TLO Capacity Building Mission to bring eight strategic TLOs to global parity; (5) a Defence & Deep-Tech Talent Retention Incentive Scheme. Twelve recommendations carry owners, timelines and KPIs.',
  q: 'What does the report recommend?'
}, {
  a: 'Three: Incremental (5% of global deep-tech output by 2030, GERD/GDP 0.9%, no Bayh-Dole law), Accelerated - the base case at 50% probability (12% by 2035, GERD/GDP 1.4%, 1,000 spin-offs a year, law enacted ~2028) and Transformational (22% by 2047, GERD/GDP 2.5%, 5,000 spin-offs a year, $20 billion fund). The data workbook carries the live scenario drivers.',
  q: 'What scenarios does the report model?'
}],
  sources: ['DRDO Annual Report 2023-24', 'CSIR Annual Report 2023-24', 'IIT Council and institute annual reports', 'DPSU Annual Reports FY2023 and CAG audit', 'UNESCO UIS, OECD MSTI 2024, DST India', 'WIPO 2024, IPO India, USPTO', 'MoD / PIB releases and parliamentary testimony', 'Tracxn, Inc42, VCCircle funding data', 'Stanford OTL and MIT TLO benchmarks', 'Techadyant Labs proprietary frameworks and scoring'],
  dateModified: '2026-09-07',
  seo: {
  entities: ['DRDO', 'CSIR', 'IITs', 'IISc', 'Defence PSUs', 'Technology Licensing Offices', 'Bayh-Dole Act', 'ANRF', 'iDEX', 'National Deep-Tech Fund', 'ISRO', 'Skyroot Aerospace', 'IdeaForge'],
  aiSummary: 'Assesses why India\'s world-scale public research apparatus (DRDO, CSIR, IITs, IISc, DPSUs) converts so little into products and companies - 1.1% DRDO project-to-product conversion, 1.4% DPSU R&D intensity, 7.7% IIT patent-to-spin-off - and the five-pillar reform agenda (Bayh-Dole-equivalent law, ANRF, $5B National Deep-Tech Fund, TLO capacity mission, talent retention) to reach 12% of global deep-tech output by 2035.',
  metaTitle: 'India Technology Transfer Ecosystem: DRDO, CSIR and IITs',
  schemaType: 'Report',
  focusKeyword: 'india technology transfer ecosystem',
  metaDescription: 'India\'s public R&D (52 DRDO labs, 37 CSIR labs, 23 IITs, 9 DPSUs) converts only ~1.1% of projects to products. Where it leaks and the five-pillar reform path.',
  related_reports: ['the-opportunity-beyond-the-fab', 'india-critical-manufacturing-dependencies']
}
}, {
  slug: 'india-aerospace-supply-chain-missing-links',
  title: 'India’s Aerospace Supply Chain: Missing Links',
  subtitle: 'Missing Links Between Components and Complete Aircraft — Why India Has the Parts but Not the Platforms, and the Industrial Architecture That Closes the Gap',
  domain: 'Industrial & Deep Tech',
  edition: 'Volume I · Flagship Edition',
  published: '2026-08-25',
  publishedLabel: 'August 2026',
  readingTime: '~ 40 min read',
  status: 'published',
  summary: 'India’s aerospace industry is structurally bifurcated: it has built a globally competitive Tier-2/3 component base, yet still lacks the Tier-1 sub-system integration, unified type certification and serial final-assembly capability required to produce complete aircraft. This strategic-intelligence report identifies three "missing links" — integration, certification and final assembly — and shows why component capability does not automatically aggregate into aircraft capability. Against a $42B total addressable market in 2025, India’s serviceable obtainable market spans a 5× spread by 2035: $21.0B (bull), $11.7B (base) or $4.2B (bear), decided almost entirely by domestic execution inside the 2025–2027 policy window rather than by exogenous demand. The report scores India’s capability across ten dimensions (civil propulsion 1.5/10 vs a 9.5 global frontier), maps an 85%-concentrated engine supply chain, quantifies a 4.2-year average policy-implementation latency, and prescribes eight priority interventions — a National Aerospace Certification Authority, a $1.5B Tier-2/3 Supplier Development Fund, propulsion JVs and five domestic Tier-1 integrators — requiring ~$16.7B of coordinated capital. It also reads India’s emerging space-sector R&D-to-industrialisation model as an institutional analogue, without extending the report’s scope into space.',
  accent: '#818CF8',
  access: 'paid',
  price: 6999,
  currency: 'INR',
  hasPdf: true,
  hasDeck: false,
  pages: 116,
  cover: 'https://library.techadyant.com/covers/indias_aerospace_supply_chain.webp',
  previewObject: 'https://library.techadyant.com/free%20reports/Aerospace_Strategic_Intelligence_Report_Free.pdf',
  previewPages: 15,
  hasData: true,
  priceWithData: 11999,
  dataFilename: 'Indias-Aerospace-Supply-Chain-Missing-Links-Data-Pack-Techadyant-Labs.xlsx',
  keywords: ['India aerospace supply chain', 'India aerospace manufacturing', 'aircraft integration India', 'Tier-1 aerospace integrator India', 'aerospace type certification India', 'India aero-engine dependency', 'India MRO market', 'UAV eVTOL India', 'aerospace missing links', 'India aerospace 2035 forecast', 'National Aerospace Certification Authority', 'aerospace supplier development fund'],
  faq: [{
  a: 'India’s aerospace Serviceable Obtainable Market (SOM) is projected to reach $21.0 billion in the bull case, $11.7 billion in the base case, or $4.2 billion in the bear case by 2035 — a 5× spread that is dependent almost entirely on domestic policy execution and capital allocation, not on exogenous market size.',
  q: 'What is the projected size of India’s aerospace market by 2035?'
}, {
  a: 'India lacks three structural "missing links": Tier-1 sub-system integration capability, a unified type certification authority, and serial final-assembly lines. Component manufacturing capability does not automatically aggregate into complete-aircraft capability without these integrating institutions.',
  q: 'Why can’t India produce complete aircraft despite having a component base?'
}, {
  a: 'Implementation latency averages 4.2 years from policy notification to first procurement impact, based on Techadyant Labs’ analysis of twelve major policy actions between 2001 and 2025 — the principal execution challenge for the 2035 outlook.',
  q: 'What is the average policy implementation latency in India’s aerospace sector?'
}, {
  a: 'The eight top-priority recommendations require approximately $16.7 billion (₹1.39 lakh crore) of coordinated capital deployment over 36 to 60 months, spanning a certification authority, a Tier-2/3 supplier fund, propulsion JVs and five domestic Tier-1 integrator entities.',
  q: 'How much capital is required to achieve the bull-case scenario?'
}, {
  a: 'Civil propulsion scores 1.5 out of 10 for India compared to 9.5 for the global frontier — an 8.0-point gap. Geared-turbofan technology shows a similar 8.0-point gap, making it the single deepest capability deficit in the value chain.',
  q: 'What is the current capability gap in aerospace propulsion?'
}],
  sources: ['Union Budget documents (MoD, MoCA)', 'Ministry of Defence & Ministry of Civil Aviation Annual Reports', 'DPIIT FDI statistics', 'SIDM / CAPA industry forecasts', 'CAG audit reports', 'Techadyant Labs Supplier Directory, Capital Tracker and Capability Assessment Framework'],
  dateModified: '2026-08-25',
  seo: {
  metaTitle: 'India’s Aerospace Supply Chain: Missing Links 2026–2035 | Techadyant Labs',
  metaDescription: 'Why India has aerospace components but not complete aircraft: the three missing links — integration, certification, final assembly — and a $21B vs $4.2B 2035 outcome.'
}
}, {
  slug: 'india-ai-compute-corridor-economics',
  title: 'India AI Data Center & Compute Infrastructure 2026–2035',
  subtitle: 'Where to build India\'s next 2 GW of hyperscale AI — an 8-corridor viability index (T-ACVI), power-grid headroom, water risk and 100 MW project economics',
  domain: 'AI & Edge AI',
  edition: 'Volume I · Flagship Edition',
  published: '2026-08-19',
  publishedLabel: 'August 2026',
  readingTime: '~ 45 min read',
  status: 'published',
  summary: 'Where should India site 500 MW to 1 GW of AI compute? This report ranks eight Indian corridors on the Techadyant AI Compute Viability Index (T-ACVI) — a nine-dimension framework weighted by infrastructure bindingness: power, water, transmission, land, connectivity, expansion, policy and AI ecosystem. Hyderabad (81.5), Gujarat (77.2), Andhra Pradesh (71.6) and Chennai (71.1) clear the investment-grade threshold, while NCR (63.7) — despite unmatched enterprise demand — suffers a 1.42× water-stress adjustment and a 640-basis-point IRR penalty versus Hyderabad on an identical 100 MW campus (22.8% vs 16.4% base-case IRR). India\'s AI compute demand reaches 1,960 MW by 2035 (28% CAGR), driving a USD 199 billion industrial TAM across compute, power, construction, cooling, connectivity and water. 101 pages, four analytical figures, three proprietary models and a live-formula data pack.',
  accent: '#2BC5B4',
  access: 'paid',
  price: 6999,
  currency: 'INR',
  hasPdf: true,
  hasDeck: false,
  pages: 101,
  cover: 'https://library.techadyant.com/covers/AI_Compute_Corridor_Package.webp',
  previewObject: 'india-ai-compute-corridor-economics-preview.pdf',
  previewPages: 12,
  hasData: true,
  priceWithData: 11999,
  dataFilename: 'India-AI-Compute-Corridor-Economics-2026-2035-Data-Pack-Techadyant-Labs.xlsx',
  keywords: ['India AI compute corridor', 'AI data centre location India', 'hyperscale data centre India', 'India GPU infrastructure', 'India sovereign AI compute', 'data centre water stress India', 'AI compute investment viability', 'Hyderabad data centre hub', 'India AI infrastructure 2035', 'data centre power evacuation India', 'India AI compute TAM', 'T-ACVI index'],
  faq: [{
  a: 'Hyderabad leads India\'s AI compute corridors with a T-ACVI score of 81.5 and a base-case IRR of 22.8% on a 100 MW AI campus, producing USD 620 million NPV over 10 years. Gujarat ranks second at 77.2 with 21.2% IRR and the strongest greenfield fundamentals — the lowest power tariff (₹5.8/kWh) and lowest water stress (WSI 1.8) among assessed corridors.',
  q: 'Which Indian city is best for AI data centre investment in 2026?'
}, {
  a: 'NCR scores 63.7 on the T-ACVI (CAUTION band) due to a Water Stress Index of 4.6 (severe), a 1.42 Water Stress Adjustment Factor (42% water OPEX penalty), 30–36 month substation lead times, and industrial land at USD 1.85 million per acre (4.4× Hyderabad’s USD 0.42 million). Its 100 MW campus IRR is 16.4%, barely above the 15% hurdle rate, and falls to 4.5% under GPU price-collapse scenarios.',
  q: 'Why is NCR not viable for hyperscale AI data centres?'
}, {
  a: 'The Techadyant AI Compute Viability Index scores Indian corridors 0–100 across nine dimensions weighted by infrastructure bindingness: Power Availability (20%), Power Economics (15%), Water/Cooling (15%), Transmission (10%), Land (10%), Connectivity (10%), Expansion Potential (10%), Policy (5%), and AI Ecosystem (5%). The investment-grade threshold is 70+; Hyderabad (81.5), Gujarat (77.2), Andhra Pradesh (71.6) and Chennai (71.1) clear it.',
  q: 'What is the T-ACVI framework used to rank Indian AI corridors?'
}, {
  a: 'Under the Techadyant Labs base case, India\'s AI compute demand grows at 28% CAGR from ~180 MW in 2026 to 1,960 MW by 2035. The conservative scenario (23% CAGR) reaches 1,210 MW; the acceleration scenario (35% CAGR) reaches 4,600 MW — implying the announced 2,200 MW for 2024–2030 will be insufficient within 3–4 years.',
  q: 'How much AI compute capacity will India need by 2035?'
}, {
  a: 'A USD 199 billion industrial opportunity through 2030 across six layers: compute hardware (USD 84B), power infrastructure (USD 38B), construction (USD 28B), cooling (USD 22B), digital (USD 16B) and water systems (USD 11B). ~USD 78 billion (40% of TAM) is serviceable by Indian suppliers, anchored by the ₹3,000 crore PLI for IT Hardware and the India Semiconductor Mission.',
  q: 'What is the total addressable market for India\'s AI compute industrial supply chain?'
}],
  sources: ['WRI Aqueduct 4.0 Water Stress Index', 'Central Ground Water Board (CGWB)', 'Central Electricity Authority (CEA)', 'POWERGRID / POSOCO', 'TGIIC, GIDC, MIDC and NOIDA land filings', 'India Semiconductor Mission (ISM)', 'Production-Linked Incentive (PLI) for IT Hardware'],
  dateModified: '2026-10-18',
  seo: {
  metaTitle: 'India AI Data Center & Compute Infrastructure 2026–2035',
  focusKeyword: 'india ai data center market',
  metaDescription: 'Eight Indian AI compute corridors ranked on the T-ACVI index: Hyderabad 81.5, Gujarat 77.2 vs NCR 63.7. 1,960 MW demand by 2035. 101 pages.'
}
}, {
  slug: 'industrial-ai-in-indian-manufacturing',
  title: 'Industrial AI in Indian Manufacturing',
  subtitle: 'Where, how and in what sequence Indian manufacturers should deploy industrial AI — priced against the loss base, not the vendor slide.',
  domain: 'Edge AI & Industrial Automation',
  edition: 'Strategic Intelligence Report · First Edition · January 2026',
  published: '2026-08-17',
  publishedLabel: 'August 2026',
  readingTime: '~ 2.5h read',
  status: 'published',
  summary: 'The strategic question for Indian manufacturing in 2026 is no longer whether to deploy industrial AI, but where, in what sequence, and against what governance. This playbook sizes the Indian industrial-AI market at $4.8–6.2B by 2030 (32–38% CAGR), locates ~70% of addressable value in three operational levers — downtime, yield/scrap and energy — and quantifies the economics: a 2.4–3.2× TCO multiple over software cost, a 58% base-case three-year ROI for SMEs with a 14-month median payback, and a 35–45% pilot scale-up failure rate driven overwhelmingly by data (28%) and strategic (22%) failures rather than algorithms. 137 pages, 36 exhibits and a companion workbook with parameterised financial models.',
  accent: '#38e1c4',
  access: 'paid',
  price: 9900,
  currency: 'INR',
  hasPdf: true,
  hasDeck: false,
  pages: 137,
  cover: 'https://library.techadyant.com/covers/industrial-ai-in-indian-manufacturing.webp',
  previewObject: 'https://library.techadyant.com/free%20reports/Techadyant_Industrial_AI_Report_Free.pdf',
  previewPages: 11,
  hasData: true,
  priceWithData: 14900,
  dataFilename: 'Industrial-AI-in-Indian-Manufacturing-Data-Pack-Techadyant-Labs.xlsx',
  keywords: ['industrial AI India', 'AI in manufacturing India', 'Industry 4.0 India', 'predictive maintenance manufacturing', 'industrial automation India', 'AI adoption manufacturing', 'smart manufacturing India', 'Edge AI manufacturing', 'manufacturing AI ROI', 'India AI mission manufacturing'],
  faq: [{
  a: 'The realistic 3-year ROI range for Indian SME manufacturers is 28% to 88%, with a base-case cumulative ROI of 58% and a median payback period of 14 months for mid-sized plants deploying focused use cases like vision quality and predictive maintenance.',
  q: 'What is the ROI of industrial AI for Indian SMEs?'
}, {
  a: 'Total cost of ownership (TCO) is 2.4 to 3.2 times the AI software cost. For a mid-sized Indian plant, the all-in 3-year TCO is typically ₹2.5 to ₹5 crore, with systems integration the largest single component at 20–26% of the total.',
  q: 'How much does an industrial AI deployment actually cost?'
}, {
  a: 'Automotive components, pharmaceuticals, electronics manufacturing and specialty chemicals are priority sectors combining high value pools with high readiness. Food processing and textiles have large value pools but require significant data-foundation investment first due to low instrumentation.',
  q: 'Which manufacturing sectors are most ready for AI adoption?'
}, {
  a: '35% to 45% of pilots that attempt scale-up underperform materially. The dominant failure modes are data-related (28%), strategic (22%) and organisational (19%) — technology and algorithm selection are rarely the primary cause of failure.',
  q: 'Why do industrial AI pilots fail to scale?'
}, {
  a: 'The Indian industrial AI market is projected to grow from a 2025 baseline of $1.1–$1.3 billion to $4.8–$6.2 billion by 2030, a 32–38% CAGR. In an accelerated policy and capital scenario it could reach $14–$18 billion by 2035.',
  q: 'What is the projected market size for industrial AI in India?'
}],
  sources: ['Techadyant Labs internal deployment and failure-mode database (2022–2025)', 'Ministry of Electronics and Information Technology (MeitY) – IndiaAI Mission documentation', 'Ministry of MSME & DPIIT – Udyam registration data and PLI scheme progress reports', 'Reserve Bank of India (RBI) – Industrial Outlook Surveys (2024–25)', 'FICCI Manufacturing Surveys (2024–25) on operational constraints', 'Bureau of Energy Efficiency (BEE) – PAT scheme energy intensity data'],
  dateModified: '2026-08-17',
  seo: {
  metaTitle: 'Industrial AI in Indian Manufacturing: Market and Playbook',
  schemaType: 'Report',
  focusKeyword: 'industrial ai india manufacturing',
  metaDescription: 'Sizes India\'s industrial-AI market at $4.8–6.2B by 2030 (32–38% CAGR) and shows where to deploy first. 137-page playbook for manufacturers.'
}
}, {
  slug: 'beyond-sea-drones-india-autonomous-maritime-systems',
  title: 'Beyond Sea Drones: India\'s Autonomous Maritime Systems Ecosystem 2026-2035',
  subtitle: 'Technologies, supply chains and industrial opportunities in India\'s USV/UUV ecosystem — three market scenarios to 2035, a 12-country Maritime Autonomy Readiness Index, 100 ranked opportunities and a 2026-2035 industrial roadmap.',
  domain: 'Defence & Dual-Use',
  edition: 'Strategic Intelligence · Edition 1 · v2.0',
  published: '2026-08-15',
  publishedLabel: 'August 2026',
  readingTime: '~ 3h read',
  status: 'published',
  summary: 'India\'s autonomous maritime systems (USV/UUV) market is projected to grow from a INR 2,200 crore 2026 baseline to INR 11,500 crore (Constrained), INR 35,000 crore (Baseline) or INR 55,000 crore (Accelerated) by 2035. This strategic intelligence report maps the ecosystem from primary sources, with every major claim numbered and verification-labelled [IN-XXX]. India ranks 9/12 on the proprietary Maritime Autonomy Readiness Index with a composite 4.5/10: fourteen active programmes and eight iDEX awards exist, but the subsystem base is only 15-70% indigenous (AI silicon ~15%, battery cells ~35%) and there is no certification authority. The report reframes the debate from platforms to subsystems, quantifies the MDA and ASW coverage gaps, benchmarks six countries (US, China, UK, Israel, South Korea, Singapore) with reconstructed 2024 budgets, and scores 100 opportunities on the 9-dimension Opportunity Priority Index (OPI) — 24 "Star" opportunities score 80+, led by an 11-metre ASW USV at 88. It closes with a three-phase 2026-2035 roadmap (INR 14,600 crore Phase I, 8-12x return on capital) and 45 recommendations across government (12), the Indian Navy (10), industry (10), startups (10) and investors (8). 136 pages, 29 chapters, 53 figures, 15 tables, 125 numbered sources and full appendices A-L, mirrored in a 17-sheet data workbook.',
  accent: '#16425B',
  access: 'paid',
  price: 6999,
  currency: 'INR',
  hasPdf: true,
  hasDeck: false,
  pages: 136,
  cover: 'https://library.techadyant.com/covers/beyond_sea-drones-indian-navy.webp',
  previewObject: 'https://library.techadyant.com/free%20reports/Techadyant_BeyondSeaDrones_Report%20_Free.pdf',
  previewPages: 27,
  hasData: true,
  priceWithData: 9999,
  dataFilename: 'Techadyant_BeyondSeaDrones_Workbook.xlsx',
  keywords: ['beyond sea drones india', 'india autonomous maritime systems', 'indian navy USV', 'unmanned surface vehicles india', 'underwater unmanned vehicles india', 'maritime autonomy market india 2035', 'indian navy MDA gap', 'autonomous ASW India', 'USV UUV startups india', 'naval drone ecosystem india', 'maritime autonomy readiness index', 'Make in India naval drones'],
  faq: [{
  a: 'INR 11,500 crore (Constrained), INR 35,000 crore (Baseline) or INR 55,000 crore (Accelerated) by 2035, from a INR 2,200 crore 2026 baseline. The Accelerated case assumes a 2026-27 anchor-programme decision; the report sizes the INR 20,000 crore gap recoverable through early decisions.',
  q: 'How big is India\'s autonomous maritime systems market by 2035?'
}, {
  a: 'Rank 9/12 on the Maritime Autonomy Readiness Index with a composite 4.5/10. Fourteen active programmes and eight iDEX awards exist, but the subsystem base is 15-70% indigenous and there is no certification authority. The gap is industrial, not technological.',
  q: 'Where does India stand in maritime autonomy today?'
}, {
  a: 'AI silicon (~15% indigenous), battery cells (~35%), certification, and a 36-60 month procurement cycle versus 12-24 months for the US. The Dependency Index scores 40+ subsystems for sovereignty to separate strategic chokepoints from manageable ones.',
  q: 'What are India\'s critical gaps in USV/UUV subsystems?'
}, {
  a: 'One hundred opportunities scored on the 9-dimension Opportunity Priority Index (OPI); 24 "Star" opportunities score 80+, led by an 11-metre ASW USV at 88. Twenty-five hidden opportunity surfaces sit in the supporting ecosystem — subsystems, test ranges, certification — not platforms.',
  q: 'What is the biggest autonomous maritime opportunity for India?'
}, {
  a: 'Every major claim is a numbered, verification-labelled citation [IN-XXX] against 125 sources across six source tiers. Fact, estimate, inference and forecast are visibly separated, and the full dataset ships in a 17-sheet Excel workbook mirroring appendices D-K.',
  q: 'Why is this report different from other market studies?'
}],
  sources: [],
  dateModified: '2026-08-15',
  seo: {
  entities: ['USV', 'UUV', 'Indian Navy', 'maritime autonomy', 'ASW', 'MDA', 'Opportunity Priority Index', 'Make in India', 'Indo-Pacific', 'autonomous maritime systems'],
  metaTitle: 'India Autonomous Maritime Systems Market 2026–2035',
  schemaType: 'Report',
  focusKeyword: 'india autonomous maritime systems market',
  metaDescription: 'India\'s USV/UUV market to 2035 in three scenarios (INR 11,500–55,000 crore), a 12-country readiness index and 100 ranked opportunities. 136 pages.',
  related_reports: ['indian-navy-autonomous-maritime']
}
}, {
  slug: 'iaf-autonomous-air-power',
  title: 'IAF Autonomous Air Power Roadmap 2026–2035',
  subtitle: 'What industrial substrate must India build for autonomous air power — and how the IAF closes a 34/100 readiness gap against the USAF\'s 88 benchmark by 2035.',
  domain: 'Defence & Dual-Use',
  edition: 'Strategic Intelligence · Edition 1 · v1.0',
  published: '2026-08-14',
  publishedLabel: 'August 2026',
  readingTime: '~ 2h read',
  status: 'published',
  summary: 'India enters 2026–2035 with an assessed Air Autonomy Readiness Index of 34/100 — less than half the USAF benchmark of 88 — and the gap is concentrated in the AI software stack (-56 vs USAF) rather than aircraft. This strategic-intelligence assessment argues that the decade\'s defining task is the industrial substrate beneath autonomous air power: four critical-risk dependencies — semiconductors, AI compute, jet engines and carbon fibre — each scored 20/25 on the Strategic Dependency Matrix, none fully mitigable before 2030. The cost-exchange ratio has flipped nearly three orders of magnitude (1.5:1 in 1990 to a projected ~750:1 for autonomous swarms vs exquisite SAMs by 2035), making exquisite-heavy air defence structurally unaffordable against autonomous mass. If India holds the intervention path, the report models AARI 58–62 by 2035 (42–46 under no intervention); a 31-squadron IAF in MUM-T configuration delivers the combat mass of a 60+ squadron legacy force. The IOSM ranks 75 opportunity surfaces; recommendation R2 proposes a $5B/10-year Autonomous Aerospace Fund. Twelve chapters, six appendices, six proprietary frameworks.',
  accent: '#5B8DB8',
  access: 'paid',
  price: 5900,
  currency: 'INR',
  hasPdf: true,
  hasDeck: false,
  pages: 142,
  cover: 'https://library.techadyant.com/covers/IAF_Autonomous_Air_Power_Roadmap_2026-2035.webp',
  previewObject: 'https://library.techadyant.com/free%20reports/IAF_Autonomous_Air_Power_Roadmap_2026-2035_Free.pdf',
  previewPages: 29,
  hasData: true,
  priceWithData: 8900,
  dataFilename: 'IAF-Autonomous-Air-Power-Data-Pack-Techadyant-Labs.xlsx',
  keywords: ['india autonomous air power', 'IAF unmanned combat aerial vehicle', 'india UCAV roadmap', 'CATS Warrior india', 'air autonomy readiness index', 'india AI software defense', 'india jet engine dependency', 'autonomous air defence india', 'IAF 2035 roadmap', 'india strategic dependency defence', 'PLAAF AI swarm threat india', 'india drone cost exchange ratio'],
  faq: [{
  a: 'India scores 34/100 on the Air Autonomy Readiness Index vs USAF 88, PLAAF 72, RAF 71 and RAAF 66. The largest absolute gaps are AI Software Stack (-56 vs USAF) and Platform Maturity (-54). The report models AARI 58-62 by 2035 under intervention scenarios and 42-46 under no intervention.',
  q: 'How ready is India for autonomous air power?'
}, {
  a: 'Four vectors score 20/25 (Critical) on the Strategic Dependency Matrix: semiconductors (advanced node ≤28nm), AI compute (H100/H200-class GPUs), jet engines (UCAV/AMCA-class) and carbon fibre (PAN precursor). A further four — IR detector arrays, IMU/INS, AESA T/R modules and rare-earth magnets — score 16/25 (High). None of the four critical vectors is fully mitigable before 2030.',
  q: 'What are India\'s most critical strategic dependencies in autonomous air?'
}, {
  a: 'The ratio of defender cost to attacker cost has moved from ~1.5:1 (1990) to ~12:1 for fifth-generation fighters, ~90:1 for cheap drones (Bayraktar vs Pantsir) and a projected ~750:1 for autonomous swarms vs exquisite SAMs by 2035 — nearly three orders of magnitude. It implies an exquisite-heavy air-defence architecture (S-400, Patriot, MR-SAM, Akash) faces acute affordability pressure against sustained autonomous mass.',
  q: 'What is the cost-exchange ratio and why does it matter?'
}, {
  a: 'The report assesses the CATS Warrior IOC of 2030 as the single most consequential programme date in the IAF\'s decade: a slip to 2032 cascades force-structure crossover past 2035. Three subsystems determine it — the small turbofan engine, electronic warfare and the tactical data link. In MUM-T configuration, a 31-squadron IAF delivers the combat mass of a 60+ squadron legacy force.',
  q: 'Why is the CATS Warrior 2030 IOC so important?'
}, {
  a: 'The Industrial Opportunity Surface Matrix ranks 75 opportunity surfaces across eight clusters; the Top-25 is concentrated in AI Software (10), Avionics (5) and Sensors/EW (4). Recommendation R2 proposes a $5B/10-year Autonomous Aerospace Fund mirroring that cluster distribution. The Excel companion workbook carries live, formula-driven IOSM scoring.',
  q: 'Where should Indian industry build in autonomous air?'
}],
  sources: ['IISS Military Balance', 'US DoD China Military Power Report', 'CSIS and RUSI analyses', 'MoD / PIB releases and parliamentary testimony', 'USAF CCA programme documents; Boeing F-47 announcement (March 2025)', 'Ukraine, Red Sea and Israel-Lebanon engagement data (Techadyant Labs analysis)', 'Techadyant Labs proprietary frameworks and scoring'],
  dateModified: '2026-08-14',
  seo: {
  entities: ['Indian Air Force', 'AARI', 'CATS Warrior', 'Ghatak', 'UCAV', 'MUM-T', 'GJ-11', 'NGAD', 'F-47', 'AI Software Stack', 'Strategic Dependency Matrix', 'IOSM', 'Autonomous Aerospace Fund'],
  metaTitle: 'IAF Autonomous Air Power Roadmap 2026–2035',
  schemaType: 'Report',
  focusKeyword: 'india autonomous air power roadmap',
  metaDescription: 'India\'s autonomous-air readiness scores 34/100 against the USAF\'s 88. The 2035 projection, key dependencies and opportunity surfaces for Indian industry.',
  related_reports: ['indias-unmanned-warfare-transformation', 'indian-navy-autonomous-maritime']
}
}, {
  slug: 'kalpasar-economic-impact',
  title: 'Kalpasar Economic Impact Assessment',
  subtitle: 'A platform-infrastructure lens on India’s unsanctioned multi-billion-dollar bay project',
  domain: 'Industrial & Deep Tech',
  edition: 'Assessment',
  published: '2026-08-09',
  publishedLabel: 'Live',
  readingTime: '~ 60 min read',
  status: 'published',
  summary: 'This strategic assessment examines the Kalpasar bay project through a platform-infrastructure lens, evaluating why a project conceived as a national game-changer has remained in discussion for decades without construction, financial close or binding environmental clearance. The report maps the engineering dependency surfaces — dam engineering, marine works, power evacuation, coastal-zone clearance and water-rights allocation — and explains why fragmented agency accountability has prevented a credible implementation sequence. It reviews the financing pathways that would be required for a project of this scale, from central budget and public-private partnership variants to blended multilateral and commercial debt structures, and explains why lenders require conditions that have not yet been met. The analysis also traces the milestone dependencies: detailed project report, independent peer review, inter-state agreement, land acquisition, long-lead marine procurement and financing close. Across six chapters the report provides a structured pre-project roadmap, dependency mapping, implementation risk analysis and a clear verdict: Kalpasar is defensible as a strategic idea, but it is not yet ready to build.',
  accent: '#C9A84C',
  access: 'free',
  price: undefined,
  currency: 'INR',
  hasPdf: true,
  hasDeck: false,
  pages: undefined,
  cover: 'https://library.techadyant.com/covers/kalpasar_economic_impact_assessment.webp',
  previewObject: 'https://library.techadyant.com/free%20reports/Kalpasar_Economic_Impact_Assessment.pdf',
  previewPages: 0,
  hasData: true,
  priceWithData: 9900,
  dataFilename: 'Kalpasar_Economic_Impact_Workbook.xlsx',
  keywords: ['Kalpasar', 'bay project', 'economic impact', 'India infrastructure', 'platform assessment'],
  faq: [],
  sources: [],
  dateModified: '2026-08-09',
  seo: {
  metaTitle: 'Kalpasar Project Economic Impact Assessment (Free Report)',
  schemaType: 'Report',
  focusKeyword: 'kalpasar project',
  metaDescription: 'Why the Kalpasar bay project has been discussed for decades without construction, financial close or binding environmental clearance. Free assessment.'
}
}, {
  slug: 'india-green-hydrogen',
  title: 'The Hydrogen Mirage or Machine?',
  subtitle: 'India’s green-hydrogen industrial reality — electrolysers, catalysts, and whether the molecule can be made without importing the machine.',
  domain: 'Solar & Clean-Energy Manufacturing',
  edition: 'Strategic Intelligence Series · Q1 2026 · Volume I',
  published: '2026-08-08',
  publishedLabel: 'August 2026',
  readingTime: '~ 2h read',
  status: 'published',
  summary: 'Green hydrogen has moved in thirty months from the margins of Indian energy policy to its centre: the National Green Hydrogen Mission committed ₹19,744 crore in January 2023, and the SIGHT scheme (₹17,490 crore — about ₹4,440 crore for electrolyser manufacturing and ~₹13,050 crore for production) targets 5 MMT of green hydrogen and 60 GW of electrolysers by 2030. This strategic-intelligence report argues India has built its policy around the molecule but not the machine. Green hydrogen is a molecule; the electrolyser is the machine that makes it — and the machine depends on catalysts (iridium and platinum, of which India produces zero), PFSA membranes (IP held by three Western firms), and critical materials India barely processes. India’s effective electrolyser output is under 1 GW against China’s ~45 GW, and China holds ~60% of global manufacturing capacity. Across eighteen chapters the report maps the six supply-side vulnerabilities, the LCOH economics, the SIGHT programme, demand across refining/steel/fertiliser, the strategic control points, and three 2035 scenarios — Mirage, Muddle or Machine — with the base case (Muddle) missing the 5 MMT target by ~30%. Fifty-plus data tables, ~24 figures, and a companion data workbook.',
  accent: '#3DD68C',
  access: 'paid',
  price: 4900,
  currency: 'INR',
  hasPdf: true,
  hasDeck: false,
  pages: 133,
  cover: 'https://library.techadyant.com/covers/Green_Hydrogen_Report.webp',
  previewObject: 'https://library.techadyant.com/free%20reports/Green_Hydrogen_Report_Freey.pdf',
  previewPages: 33,
  hasData: true,
  priceWithData: 7900,
  dataFilename: 'Green-Hydrogen-Mirage-or-Machine-Data-Pack-Techadyant-Labs.xlsx',
  keywords: ['india green hydrogen', 'electrolyser manufacturing india', 'national green hydrogen mission', 'SIGHT scheme', 'green hydrogen LCOH india', 'iridium PEM electrolyser', 'PFSA membrane nafion', 'green hydrogen policy india', 'green ammonia india', 'hydrogen steel H2-DRI', 'india hydrogen supply chain', 'hydrogen mirage or machine'],
  faq: [{
  a: 'That India has built its green-hydrogen policy around the molecule but not the machine. Green hydrogen is a molecule; the electrolyser is the machine that makes it — and India has a credible programme for the molecule (targets, mission money, offtake) but not yet for the machine (electrolyser manufacturing, catalysts, membranes and critical materials).',
  q: 'What is the report’s central argument?'
}, {
  a: 'The National Green Hydrogen Mission committed ₹19,744 crore (January 2023). Within it, the SIGHT scheme is ₹17,490 crore — about ₹4,440 crore for electrolyser-manufacturing incentives (Component I) and ~₹13,050 crore for green-hydrogen production incentives (Component II) — alongside ₹1,466 crore for pilots and ₹400 crore for R&D.',
  q: 'How much money has India committed to green hydrogen?'
}, {
  a: 'Because the machine depends on layers India does not own: iridium and platinum catalysts (India produces zero of either; global iridium supply is only ~7 tonnes/yr), PFSA (Nafion) membranes whose IP sits with three Western firms, and critical materials India processes at 0–3%. India’s effective electrolyser output is under 1 GW versus China’s ~45 GW.',
  q: 'Why is the electrolyser the binding constraint?'
}, {
  a: 'On the report’s base case — the ‘Muddle’ scenario (55% probability) — India reaches ~3.5 MMT by 2030, about 30% below the 5 MMT target. Only the ‘Machine’ scenario (25%), contingent on four supply-side interventions by 2027, hits ~5.5 MMT on time; the ‘Mirage’ scenario (20%) locks India into grey hydrogen and imports.',
  q: 'Will India hit its 2030 green-hydrogen targets?'
}, {
  a: 'The value-capture layer is in catalysts, membranes, AEM/SOEC deep-tech, and midstream compression and storage — not in commoditised AWE/PEM stack assembly. The report’s explicit ‘avoid’ list is pure-play stack assemblers without differentiated IP and hydrogen-mobility pure-plays.',
  q: 'Where should investors and builders focus?'
}],
  sources: ['National Green Hydrogen Mission / MNRE and PSA documentation (Jan 2023)', 'MNRE SIGHT scheme guidelines', 'IEA Global Hydrogen Review 2025', 'PGM-market pricing sources; BNEF/IRENA hydrogen data', 'Techadyant Labs analysis'],
  dateModified: '2026-08-08',
  seo: {
  entities: ['green hydrogen', 'electrolyser', 'National Green Hydrogen Mission', 'SIGHT scheme', 'iridium', 'PEM', 'PFSA membrane', 'LCOH', 'green ammonia', 'MNRE'],
  metaTitle: 'India Green Hydrogen: Mirage or Machine? Electrolyser & Policy Reality (2026)',
  schemaType: 'Report',
  focusKeyword: 'india green hydrogen',
  metaDescription: 'India’s green-hydrogen industrial reality — the NGHM and SIGHT money, electrolyser manufacturing, iridium/platinum catalysts, PFSA membranes, LCOH, and three 2035 scenarios (Mirage, Muddle, Machine).'
}
}, {
  slug: 'beyond-solar-panels',
  title: 'Beyond Solar Panels',
  subtitle: 'India built the world’s largest solar-deployment machine — but value and vulnerability live upstream of the panel. Mapping the hidden industrial stack: polysilicon, wafers, cells, glass, gases, chemicals and manufacturing equipment.',
  domain: 'Solar & Clean-Energy Manufacturing',
  edition: 'Strategic Opportunity · Edition 1 · v1.0',
  published: '2026-08-02',
  publishedLabel: 'August 2026',
  readingTime: '~ 2h read',
  status: 'published',
  summary: 'India has built one of the world’s largest solar-deployment machines — 162.15 GW of installed solar capacity by 30 June 2026 (MNRE), against a 2030 objective of 280 GW of solar within 500 GW of non-fossil capacity. But deployment has outrun manufacturing depth. This report reframes the question away from module assembly toward the industrial system beneath it: capability inverts value across the stack — India is strongest downstream in modules (~172 GW of ALMM-listed capacity) and materially weaker upstream in cells, wafers, polysilicon, specialty chemicals, industrial gases, solar glass and production equipment, where China holds roughly 85% of solar supply-chain capacity and about 95% of wafer capacity (IEA 2026). Across thirteen chapters it maps the manufacturing stack, the hidden material and equipment foundations, localisation economics, the industrial opportunity surfaces, state-level clusters, technology transitions and a roadmap to solar-manufacturing sovereignty — with an investment-intelligence playbook. Fifty-three tables, twenty-two figures and seven appendices; a companion data workbook is available with the data tier.',
  accent: '#E8A33D',
  access: 'paid',
  price: 6999,
  currency: 'INR',
  hasPdf: true,
  hasDeck: false,
  pages: 144,
  cover: 'https://library.techadyant.com/covers/Beyond-Solar-Panels-Indian-Industrial-Intelligence.webp',
  previewObject: 'https://library.techadyant.com/free%20reports/Beyond-Solar-Panels-Indian-Industrial-Intelligence-Free.pdf',
  previewPages: 22,
  hasData: true,
  priceWithData: 9999,
  dataFilename: 'Beyond-Solar-Panels-Data-Pack-Techadyant-Labs.xlsx',
  keywords: ['india solar manufacturing', 'solar polysilicon india', 'solar wafer manufacturing india', 'india solar cell manufacturing', 'solar manufacturing equipment india', 'ALMM india', 'solar PLI india', 'solar supply chain china dependence', 'solar glass india', 'india solar sovereignty', 'solar manufacturing opportunity india', 'beyond solar panels'],
  faq: [{
  a: 'India’s module-assembly base has scaled fast (~172 GW of ALMM-listed capacity), but the value and the vulnerability sit upstream — in cells, wafers, polysilicon, specialty chemicals, industrial gases, solar glass and manufacturing equipment, where domestic depth is materially weaker. The report maps that hidden industrial stack.',
  q: 'Why does India need to look beyond solar panels?'
}, {
  a: 'Structurally. The IEA’s 2026 estimates place China at roughly 85% of solar supply-chain production capacity and about 95% of PV wafer capacity. India’s dependence is deepest in the upstream layers — polysilicon, wafers, cells and production equipment.',
  q: 'How dependent is India on China for solar manufacturing?'
}, {
  a: 'India had 162.15 GW of installed solar capacity as at 30 June 2026 (MNRE). The national 2030 objective is 280 GW of solar within 500 GW of non-fossil capacity.',
  q: 'What is India’s installed solar capacity and 2030 target?'
}, {
  a: 'The report ranks industrial opportunity surfaces across the stack — upstream materials (polysilicon, wafers, specialty chemicals, industrial gases, solar glass), cells, and manufacturing equipment — with localisation economics, state-level clusters and an investment-intelligence playbook.',
  q: 'Where are the biggest industrial opportunities in solar manufacturing?'
}, {
  a: 'The edition uses the latest official releases — MNRE physical-progress data to 30 June 2026, the ALMM manufacturing-capacity update, the PLI tranche outlays (Tranche I ₹4,500 crore / 8,737 MW; Tranche II ₹19,500 crore / 39,600 MW) and the 2025 BCD/AIDC duty structure. Modelled value-share figures are labelled as Techadyant Labs illustrative models.',
  q: 'How current are the figures in this report?'
}],
  sources: ['MNRE physical-progress data (30 June 2026)', 'PIB / Government of India releases on ALMM and PLI', 'IEA 2026 solar supply-chain estimates', 'Techadyant Labs analysis'],
  dateModified: '2026-08-02',
  seo: {
  entities: ['solar manufacturing', 'polysilicon', 'solar wafer', 'solar cell', 'ALMM', 'PLI', 'solar glass', 'IEA', 'MNRE', 'photovoltaics'],
  metaTitle: 'Beyond Solar Panels: India’s Solar Manufacturing Stack & Opportunity (2026)',
  schemaType: 'Report',
  focusKeyword: 'india solar manufacturing',
  metaDescription: 'India’s solar manufacturing beyond module assembly — polysilicon, wafers, cells, glass, equipment. Localisation economics, China dependence, opportunity surfaces and a roadmap to solar-manufacturing sovereignty.'
}
}, {
  slug: 'q-day-india',
  title: 'Q-Day India',
  subtitle: 'India’s post-quantum cryptography readiness and migration architecture',
  domain: 'Strategic Technology',
  edition: 'Strategic Risk · 2026 Free Edition',
  published: '2026-08-02',
  publishedLabel: 'August 2026',
  readingTime: '~ 90 min read',
  status: 'published',
  summary: 'Q-Day is not a date on a calendar; it is a migration problem. This free strategic-risk report maps how India can inventory cryptography, protect long-life data, build crypto-agility and sequence post-quantum migration across public infrastructure, BFSI, telecom and critical systems — before a cryptographically relevant quantum computer arrives. It covers the harvest-now-decrypt-later threat, the NIST post-quantum standards, global migration mandates, vendor concentration risk, and a five-action agenda for Indian organisations in 2026.',
  accent: '#38E1C4',
  access: 'free',
  price: undefined,
  currency: 'INR',
  hasPdf: true,
  hasDeck: false,
  pages: 152,
  cover: 'https://library.techadyant.com/covers/Techadyant_Labs_QDay_Report.webp',
  previewObject: 'https://library.techadyant.com/free%20reports/Techadyant_Labs_QDay_Report.pdf',
  previewPages: 152,
  hasData: false,
  priceWithData: undefined,
  dataFilename: undefined,
  keywords: ['Q-Day India', 'post-quantum cryptography India', 'PQC migration', 'quantum-safe cryptography', 'harvest now decrypt later', 'crypto-agility', 'NIST PQC', 'India cybersecurity', 'quantum computing threat', 'cryptographic inventory'],
  faq: [{
  a: 'Q-Day is the point at which a cryptographically relevant quantum computer can break the public-key cryptography used in today’s digital systems. Its timing is uncertain, but migration must begin earlier for long-life data and complex infrastructure.',
  q: 'What is Q-Day?'
}, {
  a: 'Start with a cryptographic inventory, prioritise long-life and high-consequence data, build crypto-agility into procurement, and test post-quantum migration before large-scale rollout.',
  q: 'What should Indian organisations do first?'
}, {
  a: 'Because of ‘harvest now, decrypt later’ — adversaries can capture encrypted data today and decrypt it once quantum capability exists. Any data that must stay confidential beyond Q-Day is already at risk.',
  q: 'Why migrate before Q-Day arrives?'
}, {
  a: 'Public digital infrastructure, BFSI, telecom and critical systems carry the most long-life, high-consequence data, and are the priority starting points for post-quantum migration.',
  q: 'Which sectors are most exposed in India?'
}],
  sources: ['NIST post-quantum cryptography standards and implementation guidance', 'Public Indian regulatory, standards and cybersecurity material', 'Techadyant Labs analysis'],
  dateModified: '2026-08-02',
  seo: {
  entities: ['post-quantum cryptography', 'Q-Day', 'NIST PQC', 'crypto-agility', 'harvest now decrypt later', 'quantum computing', 'BFSI', 'telecom'],
  metaTitle: 'Q-Day India: Post-Quantum Cryptography Readiness & Migration (Free Report)',
  schemaType: 'Report',
  focusKeyword: 'post-quantum cryptography India',
  metaDescription: 'A free Techadyant Labs report on India’s post-quantum cryptography readiness — crypto-agility, long-life data, harvest-now-decrypt-later, sector priorities and a migration architecture for Q-Day.'
}
}, {
  slug: 'indian-navy-autonomous-maritime',
  title: 'The Indian Navy’s Autonomous Maritime Transformation 2026–2035',
  subtitle: 'Platforms are downstream of ecosystems. What industrial substrate must India build to field an autonomous fleet — and who captures the ₹1.1 lakh crore market beneath USVs, UUVs, XLUUVs and naval UAVs?',
  domain: 'Defence & Dual-Use',
  edition: 'Strategic Intelligence · Version 2.0',
  published: '2026-08-02',
  publishedLabel: 'August 2026',
  readingTime: '~ 2h read',
  status: 'published',
  summary: 'India’s naval autonomous transformation over 2026–2035 is technically feasible and strategically necessary, but its pace will be set less by platform decisions than by the industrial base underneath. Three constraints bind: trusted chip access, the speed of test and certification, and an estimated shortfall of 12,000–18,000 engineers and technicians by 2030. If they are addressed, the recommended ‘Autonomous Power’ scenario reaches 80+ USVs, 25+ UUVs including XLUUVs, about 130 larger naval UAVs and 200+ swarm drones by 2035, with ₹15,000+ crore in annual revenue (₹5,000+ crore export) and a ten-year market of about ₹1.1 lakh crore. Version 2.0 ranks 58 opportunity surfaces (three Strategic Anchors and a Top 10 list), tracks where Indian programmes stand in December 2026, shows how the main estimates are calculated and adds a guide to selling to the Navy.',
  accent: '#2E6497',
  access: 'paid',
  price: 5900,
  currency: 'INR',
  hasPdf: true,
  hasDeck: false,
  pages: 149,
  cover: 'https://library.techadyant.com/covers/Indian_Navy_Autonomous_Maritime.webp',
  previewObject: 'https://library.techadyant.com/free%20reports/Indian_Navy_Autonomous_Maritime_Free.pdf',
  previewPages: 15,
  hasData: true,
  priceWithData: 10900,
  dataFilename: 'Indian-Navy-Autonomous-Maritime-Data-Pack-Techadyant-Labs.xlsx',
  keywords: ['india naval autonomous systems market', 'indian navy USV', 'unmanned underwater vehicle india', 'XLUUV india', 'naval UAV india', 'maritime autonomy india', 'indian navy unmanned roadmap', 'autonomous maritime market india', 'MUM-T india navy', 'naval defence industrial base india', 'DGQA certification autonomous systems', 'india naval drone opportunity'],
  faq: [{
  a: 'About ₹1.1 lakh crore of Indian spending and export orders over 2026–2035 in the recommended scenario, with ₹15,000+ crore in annual revenue by 2035 (₹5,000+ crore of it export). These are Techadyant estimates built on stated assumptions.',
  q: 'How big is India’s naval autonomous systems market by 2035?'
}, {
  a: 'In the recommended scenario: 80+ unmanned surface vessels, 25+ unmanned underwater vehicles including 4–6 extra-large UUVs, about 130 larger naval UAVs and 200+ swarm drones. Other scenarios field materially less.',
  q: 'What autonomous fleet can the Indian Navy realistically field by 2035?'
}, {
  a: 'Trusted chip access, the speed of test, assurance and certification, and an estimated shortfall of 12,000–18,000 engineers and technicians by 2030.',
  q: 'What are the binding constraints on India’s naval autonomy?'
}, {
  a: 'DRDO laboratories (NSTL, NPOL, NMRL, ADE and others), public sector firms (BEL, Cochin Shipyard), private majors (L&T Defence) and startups such as Sagar Defence Engineering and NewSpace Research & Technologies.',
  q: 'Who are the key players in India’s naval autonomous ecosystem?'
}, {
  a: 'The report ranks 58 opportunity surfaces. The three Strategic Anchors are XLUUV hull and energy systems, naval autonomy middleware and marine lithium-ion cells.',
  q: 'Where are the biggest industrial opportunities?'
}],
  sources: [],
  dateModified: '2026-12-24',
  seo: {
  entities: ['USV', 'UUV', 'XLUUV', 'naval UAV', 'MUM-T', 'Indian Navy', 'DRDO', 'autonomous maritime', 'DGQA', 'semiconductor'],
  metaTitle: 'India Naval Autonomous Systems Market 2026–2035: USV, UUV, XLUUV & Naval UAV',
  schemaType: 'Report',
  focusKeyword: 'india naval autonomous systems market',
  metaDescription: 'India’s naval autonomous transformation to 2035 — fleet forecasts, the industrial substrate constraints, 58 opportunity surfaces and a ₹1.1 lakh crore market across USVs, UUVs, XLUUVs and naval UAVs.',
  related_reports: ['beyond-sea-drones-india-autonomous-maritime-systems', 'indias-unmanned-warfare-transformation', 'iaf-autonomous-air-power']
}
}, {
  slug: 'india-critical-manufacturing-dependencies',
  title: 'India’s Critical Manufacturing Dependencies',
  subtitle: 'What should India manufacture domestically over the next decade — why, where, how, and who should build it? 312 strategic import surfaces scored across twelve mega-sectors on the Critical Manufacturing Dependency Index, with twelve executable opportunity zones.',
  domain: 'Critical Manufacturing Dependencies',
  edition: 'Strategic Intelligence · Edition I · v1.0',
  published: '2026-08-01',
  publishedLabel: 'August 2026',
  readingTime: '~ 2h read',
  status: 'published',
  summary: 'India does not have an import problem; it has an industrial-capability problem disguised as one. This inaugural edition treats the customs ledger as a diagnostic signal, identifying, scoring and decomposing 312 strategic opportunity surfaces across twelve mega-sectors on the proprietary Critical Manufacturing Dependency Index and nine companion indices. India’s manufacturing value added is about $470 billion — 2.9% of the global total — while roughly $506 billion of its $672 billion merchandise imports are strategic. Two imperatives govern the response: localise the single-source chokepoints before the volume (a $400 million EUV-photoresist import is more urgent than a $4 billion commodity), and descend the industrial stack from final assembly toward components, materials, machinery and test-and-certification. The report concentrates capital on twelve executable opportunity zones — from semiconductors in Dholera to Li-ion cells in the Chennai corridor — within a roughly $480 billion, largely private, phased localisation envelope over 2026–2035, set against $5.6 trillion of strategic imports if nothing changes. Thirteen chapters, 46 tables, 30 figures, the underlying CMDD database and full appendices.',
  accent: '#1F5C8C',
  access: 'paid',
  price: 6999,
  currency: 'INR',
  hasPdf: true,
  hasDeck: false,
  pages: 132,
  cover: 'https://library.techadyant.com/covers/india-critical-manufacturing-dependencies.webp',
  previewObject: 'https://library.techadyant.com/free%20reports/India-Critical-Manufacturing-Dependencies-2026-Free-Edition.pdf',
  previewPages: 16,
  hasData: true,
  priceWithData: 11999,
  dataFilename: 'India-Critical-Manufacturing-Dependencies-Data-Pack-Techadyant-Labs.xlsx',
  keywords: ['india critical manufacturing dependencies', 'india import dependency', 'critical manufacturing dependency index', 'india import substitution 2035', 'india manufacturing localisation', 'semiconductor import dependency india', 'india supply chain sovereignty', 'india manufacturing value added', 'india chokepoint imports', 'PLI scheme performance india', 'india manufacturing opportunity zones', 'india industrial capability gap'],
  faq: [{
  a: 'The Critical Manufacturing Dependency Index (CMDI) is a 0–100 score of how strategically import-dependent India is for a product, weighting import value, supply risk, strategic importance, industrial multiplier and substitutability. It is designed to rank by strategic danger rather than by import value, so single-source chokepoints surface above large commodities.',
  q: 'What is the Critical Manufacturing Dependency Index?'
}, {
  a: 'The report identifies, scores and decomposes 312 strategic opportunity surfaces across twelve mega-sectors, drawn from roughly $506 billion of strategic imports within India’s $672 billion annual merchandise import bill.',
  q: 'How many products does the report cover?'
}, {
  a: 'The deepest dependencies combine high import value, concentrated foreign supply and near-zero domestic capability — EUV photoresist, leading-edge logic chips (7nm and below), combat aero-engines, and DRAM and NAND memory. Every one is effectively single-source.',
  q: 'What are India’s deepest manufacturing dependencies?'
}, {
  a: 'The full localisation envelope is roughly $480 billion of largely private, phased capital over 2026–2035, concentrated on twelve executable opportunity zones — set against about $5.6 trillion of strategic imports over the same period if current trajectories continue.',
  q: 'How much capital would localisation require?'
}, {
  a: 'Two disciplines govern every target: cost-parity (a localised product that cannot reach competitive cost is a permanent subsidy, not sovereignty) and a subsidy-exit condition. The report scores 312 surfaces precisely so capital concentrates where the return is defensible, not everywhere.',
  q: 'Does the report address the risk of protectionism?'
}],
  sources: [],
  dateModified: '2026-08-01',
  seo: {
  entities: ['Critical Manufacturing Dependency Index', 'import substitution', 'India Semiconductor Mission', 'PLI scheme', 'manufacturing value added', 'EUV photoresist', 'supply chain sovereignty', 'Dholera', 'Make in India', 'DGCIS'],
  metaTitle: 'India’s Critical Manufacturing Dependencies 2026: 312 Import Surfaces, Scored',
  schemaType: 'Report',
  focusKeyword: 'india critical manufacturing dependencies',
  metaDescription: 'India’s strategic import dependencies scored on the Critical Manufacturing Dependency Index — 312 surfaces across twelve sectors, the deepest chokepoints, twelve opportunity zones and a $480 billion localisation map to 2035.'
}
}, {
  slug: 'dholera-semiconductor-supplier-ecosystem',
  title: 'India\'s Semiconductor Supplier Ecosystem: The Dholera Play',
  subtitle: 'Mapping the supplier stack, anchor investments and build-ready parts for Dholera as a fab-led industrial node.',
  domain: 'Semiconductor Ecosystems',
  edition: 'Edition 01',
  published: '2026-07-26',
  publishedLabel: 'July 2026',
  readingTime: '~ 30 min read',
  status: 'published',
  summary: 'Dholera is being positioned as India\'s anchor fab-led industrial node, but supplier ecosystem readiness is only partially mapped. This report moves from announcement-stage coverage to component-level readiness assessment across wafer fabrication equipment, bulk gases and chemicals, photoresists and substrates, packaging-and-testing infrastructure, materials handling, power and water utilities, and the policy levers that determine whether a project becomes a production node rather than a land-and-incentive headline. It maps India\'s existing semiconductor manufacturing base—Tata Electronics fab at Dholera, ISM-approved projects, OSAT/ATMP facilities, compound-semiconductor units, packaging clusters and downstream electronics demand—against the actual supplier presence in Gujarat and the broader domestic base. The core finding is that localisation is uneven: packaging-and-testing and mature-node backend segments show more buildable supplier depth than front-end wafer fab materials, equipment subcomponents and high-purity consumables. Industrial policy, continuous power, ultrapure water, logistics connectivity and skills availability are now the binding constraints, not capital commitment alone. The report scores supplier readiness by segment, identifies the highest-value localisation opportunities, names the import-dependent chokepoints, and lays out a phased industrial-policy and infrastructure agenda for converting Dholera from a fab site into a self-reinforcing semiconductor supplier ecosystem. 96 pages, 34 figures, 18 tables, 5 appendices with supplier, policy, infrastructure and investment reference tables.',
  accent: '#F5B544',
  access: 'paid',
  price: 5900,
  currency: 'INR',
  hasPdf: true,
  hasDeck: false,
  pages: 28,
  cover: 'https://library.techadyant.com/covers/Dholera%20Semiconductor%20ecosystem.webp',
  previewObject: 'dholera-semiconductor-supplier-ecosystem-preview.pdf',
  previewPages: 14,
  hasData: true,
  priceWithData: 9900,
  dataFilename: 'Dholera-Semiconductor-Supplier-Ecosystem-Data-Pack-Techadyant-Labs.xlsx',
  keywords: [],
  faq: [],
  sources: [],
  dateModified: '2026-07-26',
  seo: {
  ogImage: 'https://library.techadyant.com/covers/Dholera%20Semiconductor%20ecosystem.webp',
  ogTitle: 'India\'s Semiconductor Supplier Ecosystem: The Dholera Play',
  entities: ['Dholera', 'semiconductor supply chain', 'Gujarat', 'OSAT', 'wafer fab equipment', 'industrial policy'],
  metaTitle: 'India\'s Semiconductor Supplier Ecosystem: The Dholera Play',
  schemaType: 'Report',
  focusKeyword: 'Dholera semiconductor ecosystem',
  ogDescription: 'Mapping the supplier stack, anchor investments and policy levers for Dholera as a fab-led industrial node.',
  metaDescription: 'A supplier ecosystem assessment for Dholera covering wafer fab equipment, materials, chemicals, packaging, testing and policy levers.'
}
}, {
  slug: 'india-industrial-waste-recycling-economy',
  title: 'India\'s Industrial Waste & Recycling Economy',
  subtitle: 'Battery metals, e-waste, chemical recovery and the secondary-industrial opportunity across Indian recycling corridors',
  domain: 'Industrial Waste & Recycling',
  edition: 'Edition 01',
  published: '2026-07-26',
  publishedLabel: 'July 2026',
  readingTime: '26 min read',
  status: 'published',
  summary: 'India is sitting on a secondary-industrial frontier: industrial waste and recycling is rapidly shifting from downstream disposal to upstream industrial infrastructure, and the agencies, investors and manufacturers that map it first will capture the corridor-level value. This report provides a strategic intelligence read across India\'s emergent recycling economy — battery metals, e-waste streams, black mass, chemical recovery and the investment logic of secondary industrial corridors. It maps import dependencies, policy levers, technology readiness and capital formation in the recycling stack, and names the specific recycling corridors where value actually accrues through 2030.',
  accent: '#C9A84C',
  access: 'paid',
  price: 4900,
  currency: 'INR',
  hasPdf: true,
  hasDeck: false,
  pages: 120,
  cover: 'https://library.techadyant.com/covers/recycle%20economy.webp',
  previewObject: 'https://library.techadyant.com/free reports/India-Industrial-Waste-Recycling-Economy-Free.pdf',
  previewPages: 20,
  hasData: false,
  priceWithData: undefined,
  dataFilename: undefined,
  keywords: ['India industrial waste recycling economy', 'battery metals India', 'e-waste recycling India', 'black mass India', 'chemical recovery India', 'critical minerals recycling India', 'secondary industrial India', 'recycling corridors India'],
  faq: [{
  a: 'The report sizes the secondary-industrial opportunity across battery metals, e-waste recovery and chemical recycling corridors, with a serviceable market estimate through 2030.',
  q: 'What is the addressable market for India’s recycling economy?'
}],
  sources: ['CPCB e-waste data', 'Ministry of Environment circular-economy notifications', 'Battery recycling industry surveys 2025-2026'],
  dateModified: '2026-07-27',
  seo: {
  entities: ['Industrial Waste & Recycling', 'battery metals', 'e-waste', 'black mass', 'chemical recovery', 'critical minerals recycling'],
  includes: ['26 chapters and 31 figures', 'Full report PDF', 'Primary-source citations with verification labels'],
  canonical: 'https://labs.techadyant.com/reports/india-industrial-waste-recycling-economy/',
  metaTitle: 'India\'s Industrial Waste & Recycling Economy | Techadyant Labs',
  schemaType: 'Report',
  focusKeyword: 'India industrial waste recycling economy',
  metaDescription: 'Strategic intelligence on India\'s industrial waste and recycling economy — battery metals, e-waste, black mass, chemical recovery and secondary-industrial corridors.'
}
}, {
  slug: 'quantum-supply-chain',
  title: 'The Hidden Supply Chain of Quantum Computing',
  subtitle: 'Cryogenics, Control Electronics, Photonics and India\'s Missing Industrial Base',
  domain: 'Strategic Technology',
  edition: 'Strategic Intelligence Report · Edition 3 · 2026',
  published: '2026-07-19',
  publishedLabel: 'July 2026',
  readingTime: '~ 2h read',
  status: 'published',
  summary: 'The world watches the qubit; the value, the margin and the dependency sit everywhere else. This report maps the hidden supply chain beneath quantum computing — cryogenics, control electronics, photonics, packaging and high-purity materials — where a 100-qubit machine\'s cost actually accrues (the qubit chip is under 8%; the hidden stack is about 63% of a ~$5.15M system). It scores India\'s capability layer by layer against the global frontier, finds near-total import dependency and single-source chokepoints across every critical component, sizes the patent, funding and talent gaps, and sets out a ten-year, ~$5.25 billion industrial roadmap to build a defensible position. 150+ pages, 100 figures, 20 tables, seven appendices with company, startup, policy and funding databases, and a 17-sheet data workbook.',
  accent: '#2BC5B4',
  access: 'paid',
  price: 6999,
  currency: 'INR',
  hasPdf: true,
  hasDeck: false,
  pages: 150,
  cover: 'https://library.techadyant.com/covers/quantum%20supply%20chain.webp',
  previewObject: 'https://library.techadyant.com/free%20reports/Techadyant_Quantum_SupplyChain%20-%20free.pdf',
  previewPages: 15,
  hasData: true,
  priceWithData: 11999,
  dataFilename: 'The-Hidden-Supply-Chain-of-Quantum-Computing-Data-Pack-Techadyant-Labs.xlsx',
  keywords: ['quantum computing supply chain', 'quantum computing india', 'dilution refrigerator', 'cryogenics quantum', 'quantum control electronics', 'QKD india', 'national quantum mission', 'quantum hardware supply chain', 'quantum photonics', 'quantum computing components', 'india quantum industrial base', 'quantum patents india'],
  faq: [{
  a: 'The layers beneath the qubit — cryogenics (dilution refrigerators), control electronics, photonics, packaging and high-purity materials. On a 100-qubit superconducting computer costing ~$5.15M, the qubit chip is under 8% of cost; the hidden stack is about 63%.',
  q: 'What is the hidden supply chain of quantum computing?'
}, {
  a: 'Effectively 100% on critical components. Every quantum-critical component category exceeds an HHI of 2500 (single-source concentration), and India lags the global frontier by 2–4 TRL levels across the stack.',
  q: 'How dependent is India on imports for quantum components?'
}, {
  a: 'The report models a ten-year, ~$5.25 billion industrial roadmap across cryogenics, control electronics and photonics, with a talent build-out to close a ~21,000-FTE gap by 2030.',
  q: 'What would it cost India to build a quantum industrial base?'
}, {
  a: 'Not in the qubit. Software and QKD hold ~70% of the margin pool, and value migrates toward control and integration — the report forecasts software\'s share of value rising from 42% to 62%.',
  q: 'Where does the value in quantum computing actually sit?'
}, {
  a: 'India\'s National Quantum Mission commits ~Rs 6,003 crore (~$720M) over eight years — roughly 5% of China\'s estimated cumulative quantum spend and 40% of the US National Quantum Initiative. China files ~41% of global quantum patents; India\'s share is below 0.5%. Cumulative global quantum funding 2018–2025 is ~$30 billion; India\'s share is 0.8%.',
  q: 'How does India compare on quantum funding and patents?'
}],
  sources: ['https://dst.gov.in/', 'https://pib.gov.in/'],
  dateModified: '2026-07-19',
  seo: {
  entities: ['quantum computing', 'dilution refrigerator', 'cryogenics', 'QKD', 'control electronics', 'National Quantum Mission', 'quantum supply chain'],
  aiSummary: 'Maps the hidden supply chain beneath quantum computing — cryogenics, control electronics, photonics, packaging and materials — where ~63% of a quantum computer\'s cost and most of the margin sit. Scores India\'s capability layer by layer, finds ~100% import dependency and single-source chokepoints across every critical component, and sets out a ten-year, ~$5.25B industrial roadmap.',
  metaTitle: 'The Hidden Quantum Supply Chain: India\'s Missing Industrial Base (2026)',
  schemaType: 'Report',
  focusKeyword: 'quantum computing supply chain',
  metaDescription: 'The qubit is under 8% of a quantum computer\'s cost. This report maps the hidden supply chain — cryogenics, control electronics, photonics — India\'s import dependency and chokepoints, and a ten-year $5.25B industrial roadmap.'
}
}, {
  slug: 'critical-minerals-strategic-roadmap',
  title: 'Securing India\'s Industrial Future',
  subtitle: 'A Strategic Roadmap for Critical Minerals and Materials Dependency, 2026–2035',
  domain: 'Critical Minerals & Strategic Materials',
  edition: 'Strategic Risk Report · Volume I · 2026–2035',
  published: '2026-07-18',
  publishedLabel: 'July 2026',
  readingTime: '~ 3h read',
  status: 'published',
  summary: 'India has secured access to critical minerals but not the capability to process them. This report maps India\'s dependency on critical minerals and advanced materials across the full value chain — upstream exploration, the midstream processing and refining bottleneck where China holds an estimated 60–90% of global capacity, and downstream demand from EVs, defence and net-zero energy — and quantifies it through a multi-dimensional Critical Mineral Vulnerability Matrix. It reads the National Critical Mineral Mission (₹16,300 crore) and the ₹1,500 crore Critical Mineral Recycling Incentive Scheme against the scale of the gap, and sets out a three-phase strategic roadmap to 2035 across policy, midstream capacity, circular economy and downstream integration. 169 pages, 16 figures, 29 tables, a 12-sheet workbook and an executive edition; verified to primary government sources, with all modelled estimates labelled.',
  accent: '#C9A84C',
  access: 'free',
  price: undefined,
  currency: 'INR',
  hasPdf: true,
  hasDeck: false,
  pages: 174,
  cover: 'https://library.techadyant.com/covers/Critical-Minerals-Strategic-Roadmap.webp',
  previewObject: 'https://library.techadyant.com/free%20reports/Critical-Minerals-Strategic-Roadmap.pdf',
  previewPages: 174,
  hasData: false,
  priceWithData: undefined,
  dataFilename: undefined,
  keywords: ['india critical minerals strategy', 'national critical mineral mission', 'NCMM', 'critical minerals processing india', 'rare earth india', 'lithium india', 'critical minerals recycling india', 'midstream refining india', 'critical minerals supply chain india', 'india rare earth magnets', 'critical minerals roadmap 2035', 'mineral security india'],
  faq: [{
  a: 'Not reserves — processing. China controls an estimated 60–90% of global midstream separation, refining and magnet-making capacity, and India has almost none. Securing mines abroad does little if the refined material and magnets still come from a single country.',
  q: 'What is India\'s biggest critical-minerals vulnerability?'
}, {
  a: 'A Government of India programme approved in January 2025 with a ₹16,300 crore outlay (plus an expected ~₹18,000 crore of PSU and other investment) spanning exploration, overseas acquisition, processing and recycling of critical minerals across the value chain.',
  q: 'What is the National Critical Mineral Mission?'
}, {
  a: 'Through the National Critical Mineral Mission, the ₹1,500 crore Critical Mineral Recycling Incentive Scheme (September 2025), rare-earth magnet incentives and dedicated rare-earth corridors. The report sets out a three-phase roadmap to 2035 to build refining and alloy-conversion capacity.',
  q: 'How does India plan to close the midstream processing gap?'
}, {
  a: 'Electric vehicles, defence and net-zero energy. EV retail penetration crossed 11% in mid-2026, renewable capacity reached ~150 GW solar and ~56 GW wind, and the FY2026-27 defence budget rose to ₹7.85 lakh crore — each pulling on lithium, cobalt, nickel and rare earths India largely imports.',
  q: 'Which sectors drive India\'s critical-minerals demand?'
}, {
  a: 'A three-phase 2026–2035 plan sequencing policy and fiscal architecture, midstream processing and refining capacity, a circular-economy and recycling layer, and downstream integration — prioritised through a vulnerability matrix that ranks which minerals and sectors to act on first.',
  q: 'What does the strategic roadmap recommend?'
}],
  sources: ['https://www.pib.gov.in/Pressreleaseshare.aspx?PRID=2097309&lang=2&reg=48', 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=2163454&lang=2&reg=3', 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=2221612&lang=1&reg=3'],
  dateModified: '2026-07-18',
  seo: {
  entities: ['National Critical Mineral Mission', 'critical minerals', 'rare earths', 'lithium', 'midstream processing', 'NdFeB magnets', 'critical minerals recycling'],
  aiSummary: 'India has secured access to critical minerals but not the capability to process them. This roadmap maps India\'s dependency across upstream, midstream and downstream, quantifies it through a Critical Mineral Vulnerability Matrix, reads the National Critical Mineral Mission (₹16,300 crore) and the ₹1,500 crore recycling scheme against the midstream gap (China 60–90% of processing), and sets out a three-phase strategic roadmap to 2035.',
  metaTitle: 'India Critical Minerals Strategy & Roadmap 2026–2035',
  schemaType: 'Report',
  focusKeyword: 'india critical minerals strategy',
  metaDescription: 'India imports most of its critical minerals and nearly all midstream processing. A strategic roadmap for 2026–2035 — the vulnerability matrix, the refining and magnet gap, the National Critical Mineral Mission, recycling, and a three-phase plan.'
}
}, {
  slug: 'semicon-2-0-opportunity-map',
  title: 'The Semicon 2.0 Opportunity Map',
  subtitle: 'India funds the fab — but 65% of semiconductor value, and 78% of the margin, sits in the eight upstream streams it still imports. A stream-by-stream map of the Rs 95,500 crore obtainable (SOM) opportunity beyond fabrication — materials, chemicals, equipment, precision manufacturing, packaging, testing, automation and industrial software — ranked and sorted into three capital-allocation tiers.',
  domain: 'Semiconductors',
  edition: 'Strategic Opportunity · Edition 1 · v2.0',
  published: '2026-07-16',
  publishedLabel: 'July 2026',
  readingTime: '~ 3h read',
  status: 'published',
  summary: 'In July 2026 the Union Cabinet approved the second phase of the India Semiconductor Mission — a roughly Rs 1.27 lakh crore, six-pillar programme that, for the first time, extends state support beyond fabrication into materials, equipment, chemicals and the wider component ecosystem. This report maps that shift. The fab is only about 35% of the semiconductor value chain; the eight upstream streams beyond it — materials, chemicals, equipment, precision manufacturing, packaging, testing, automation and industrial software — hold roughly 65% of the value and 78% of the gross-margin pool, and India imports almost all of it (an estimated 99% of lithography equipment, 95% of photoresists, 92% of specialty gases). Techadyant Labs sizes the ten-year geographic addressable market (TAM) at about Rs 427,500 crore, India\'s serviceable available market (SAM) at Rs 217,600 crore, and the realistically obtainable market (SOM) at about Rs 95,500 crore by 2035, ranks all eight streams, and sorts them into three capital-allocation tiers — what to speed up now, what to invest in with government co-investment, and what needs sovereign patience. Fifteen chapters, twenty-six figures, a ten-sheet data workbook and full appendices; all market-sizing is Techadyant Labs\' own modelling and load-bearing external facts are traced to source.',
  accent: '#C9A84C',
  access: 'paid',
  price: 6999,
  currency: 'INR',
  hasPdf: true,
  hasDeck: false,
  pages: 180,
  cover: 'https://library.techadyant.com/covers/semicon%202.0%20opportunity%20map.webp',
  previewObject: 'https://library.techadyant.com/free%20reports/semicon%202.0%20opportunity%20map%20-%20free.pdf',
  previewPages: 25,
  hasData: true,
  priceWithData: 11999,
  dataFilename: 'The-Semicon-2-0-Opportunity-Map-Data-Pack-Techadyant-Labs.xlsx',
  keywords: ['india semiconductor mission 2.0', 'semicon 2.0', 'india semiconductor opportunity', 'semiconductor materials india', 'semiconductor equipment india', 'photoresist india', 'specialty gases semiconductor india', 'advanced packaging OSAT india', 'semiconductor supply chain india', 'ISM 2.0 outlay', 'india chip ecosystem investment', 'semiconductor value chain india'],
  faq: [{
  a: 'Techadyant Labs defines Semicon 2.0 as the coordinated build-out of the eight-stream semiconductor ecosystem beyond fabrication and OSAT — materials, chemicals, equipment, precision manufacturing, packaging, testing, automation and industrial software. It follows the ~Rs 1.27 lakh crore India Semiconductor Mission 2.0 approved by the Union Cabinet in July 2026, whose second pillar covers machines, materials, chemicals and gases.',
  q: 'What is Semicon 2.0?'
}, {
  a: 'The report models about Rs 427,500 crore of ten-year geographic addressable market across the eight streams, of which India\'s serviceable available market (SAM) is about Rs 217,600 crore and the realistically obtainable market (SOM) is about Rs 95,500 crore by 2035 — larger than the combined market capitalisation of India\'s listed semiconductor-ecosystem companies today. These are Techadyant Labs\' own modelled scenario estimates, not forecasts.',
  q: 'How big is the Semicon 2.0 opportunity?'
}, {
  a: 'The fab is only about 35% of the semiconductor value chain. The eight upstream streams beyond it hold roughly 65% of the value and 78% of the gross-margin pool — and India imports almost all of it, including an estimated 99% of lithography equipment, 95% of photoresists and 92% of specialty gases.',
  q: 'Why isn\'t building fabs enough?'
}, {
  a: 'Photoresist. A handful of Japanese firms control the overwhelming majority of global supply — roughly 87–91%, rising toward 91% for advanced EUV grades — and India has effectively zero domestic capability. A joint venture with a Korean or European player is, on the report\'s analysis, the highest-leverage single intervention in the materials domain.',
  q: 'What is India\'s biggest semiconductor supply-chain vulnerability?'
}, {
  a: 'The report sorts the eight streams into three tiers: Tier 1 (speed up) — industrial software, packaging, testing and automation, with 1–3 year time-to-revenue; Tier 2 (invest now) — specialty gases, precision components, CMP slurries and sputtering targets, needing government co-investment; and Tier 3 (long horizon) — a photoresist JV, wafer manufacturing, metrology and sub-14nm lithography, requiring sovereign commitment.',
  q: 'Where should capital go first in Semicon 2.0?'
}],
  sources: [],
  dateModified: '2026-07-16',
  seo: {
  entities: ['India Semiconductor Mission', 'ISM 2.0', 'Tata Electronics', 'Micron', 'photoresist', 'OSAT', 'ATMP', 'MeitY', 'advanced packaging', 'semiconductor materials'],
  aiSummary: 'The Semicon 2.0 Opportunity Map argues India\'s ~Rs 1.27 lakh crore ISM 2.0 (approved July 2026) targets only the fab, which is ~35% of the semiconductor value chain. The other 65% of value and 78% of margin sits in eight upstream streams — materials, chemicals, equipment, precision manufacturing, packaging, testing, automation, industrial software — which India overwhelmingly imports. Techadyant Labs sizes India\'s realistically obtainable market (SOM) at ~Rs 95,500 crore by 2035, flags photoresist (87–91% Japanese-controlled) as the key chokepoint, and sorts the streams into three capital-allocation tiers.',
  metaTitle: 'Semicon 2.0 Opportunity Map: India\'s Chip Ecosystem Play',
  schemaType: 'Report',
  focusKeyword: 'india semiconductor mission 2.0',
  metaDescription: 'India\'s ISM 2.0 commits ~Rs 1.27 lakh crore, but the fab is only 35% of the value chain. A ranked map of the Rs 95,500 crore opportunity beyond fabs.'
}
}, {
  slug: 'the-sme-playbook-for-indias-drone-economy',
  title: 'The SME Playbook for India\'s Drone Economy',
  subtitle: 'A commercially actionable guide for investors with ₹50 lakh–₹5 crore. Eight opportunity segments scored on investment, gross margin, payback and SME suitability — from MRO and training to software, inspection and component manufacturing — plus a decision matrix, per-segment entry roadmaps and 24-month action agenda.',
  domain: 'Defence & Dual-Use',
  edition: 'Strategic Opportunity · Edition 1 · v1.0',
  published: '2026-07-12',
  publishedLabel: 'July 2026',
  readingTime: '~ 2.5h read',
  status: 'published',
  summary: 'India\'s drone economy has matured into a regulated, commercially viable industry — 38,500+ registered drones, 39,890 certified pilots, 244 DGCA-approved RPTOs. This playbook is written for the ₹50 lakh–₹5 crore investor: it scores eight business segments on capital, gross margin, payback and SME suitability, identifies where value actually accrues (components not assembly; the aftermarket and services layer over the airframe), and gives each segment a step-by-step entry roadmap, an investment decision matrix and a 24-month action agenda.',
  accent: '#2BC5B4',
  access: 'paid',
  price: 4999,
  currency: 'INR',
  hasPdf: true,
  hasDeck: false,
  pages: 172,
  cover: 'https://library.techadyant.com/covers/SME%20Drone%20Playbook.webp',
  previewObject: 'https://library.techadyant.com/free%20reports/SME-Playbook-Indias-Drone-Economy-Free.pdf',
  previewPages: 16,
  hasData: false,
  priceWithData: undefined,
  dataFilename: undefined,
  keywords: ['india drone economy investment', 'drone business opportunity india', 'drone MRO business india', 'drone pilot training business india', 'drone inspection services india', 'drone software startup india', 'drone component manufacturing india', 'drone PLI scheme india', 'SME drone business india', 'how to start a drone business india', 'drone fleet operations india', 'drone investment 50 lakh to 5 crore'],
  faq: [{
  a: 'This playbook is built around the ₹50 lakh–₹5 crore capital band. The lowest-capital, highest-suitability entries are MRO (₹50 lakh–₹2 crore), pilot training (₹50 lakh–₹2 crore) and inspection services (₹50 lakh–₹3 crore); component manufacturing and payload systems sit at the higher ₹2–5 crore end.',
  q: 'How much does it cost to start a drone business in India?'
}, {
  a: 'On the report\'s eight-segment matrix, software carries the highest gross margins (60–85%) and training the highest among physical businesses (40–60%). MRO, training and inspection services all rate \'Very High\' SME suitability with 12–18 month payback windows.',
  q: 'Which drone business has the best margins and fastest payback for an SME?'
}, {
  a: 'India\'s drones market was valued at roughly USD 798 million in 2025 and is projected to reach about USD 3.9 billion by 2035 (Expert Market Research, ~17.3% CAGR); estimates across sources range from USD 1.39 billion to USD 3.93 billion depending on scope.',
  q: 'How big is India\'s drone market?'
}, {
  a: 'The existing PLI scheme (₹120 crore outlay, up to 20% of value addition) already benefits MSMEs, and Budget 2026 is expected to introduce a two-tier ~₹10,000 crore manufacturing incentive under the Drone Shakti banner with a 50–60% domestic-content requirement. Namo Drone Didi and DGCA\'s DigitalSky single-window platform lower entry barriers further.',
  q: 'What government schemes support drone entrepreneurs in India?'
}, {
  a: 'Not in airframe assembly. The playbook shows value concentrating upstream in components and downstream in the aftermarket and services layer — MRO, training, inspection, fleet operations and software — where SMEs can build defensible positions without competing head-on with capital-intensive OEMs.',
  q: 'Where does the value actually accrue in India\'s drone economy?'
}],
  sources: [],
  dateModified: '2026-07-12',
  seo: {
  entities: ['drone economy', 'MRO', 'BVLOS', 'DGCA', 'PLI scheme', 'Drone Shakti', 'Namo Drone Didi', 'DigitalSky', 'RPTO', 'MSME'],
  metaTitle: 'The SME Playbook for India\'s Drone Economy (2026): 8 Business Segments Scored',
  schemaType: 'Report',
  focusKeyword: 'india drone economy investment',
  metaDescription: 'How to invest ₹50 lakh–₹5 crore in India\'s drone economy. Eight business segments — MRO, training, inspection, software, fleet ops, components, payloads, infrastructure — scored on capital, margin, payback and SME suitability, with entry roadmaps and a decision matrix.'
}
}, {
  slug: 'india-industrial-water-opportunity-map',
  title: 'India\'s Industrial Water Opportunity Map',
  subtitle: 'India\'s Industrial Water and Wastewater Infrastructure Market, 2024–2030',
  domain: 'Industrial Infrastructure',
  edition: 'Strategic Opportunity · Edition 1 · v1.0',
  published: '2026-07-11',
  publishedLabel: 'July 2026',
  readingTime: '~ 2h read',
  status: 'published',
  summary: 'India\'s industrial water and wastewater infrastructure market is projected to grow from USD 2.87 billion in 2024 to USD 4.65 billion by 2030 (Frost & Sullivan) — an 8.3% CAGR driven not by choice but by regulatory enforcement and hydrological constraint. This opportunity map sizes the market across five solution tiers, eight industry verticals and six states, and locates where the returns actually sit: semiconductor-grade ultrapure water, digital and AI water platforms, operations-and-maintenance annuities, and zero-liquid-discharge with resource recovery. It carries decision-grade frameworks — a Policy Risk Matrix, Value Chain Economics, a Five-Forces read and an Investment Heat Map — three named scenarios to 2030, and stakeholder playbooks for investors, technology providers, policymakers and industrial buyers. Twelve chapters, 119 tables, 46 charts, verified company profiles and a full financing analysis, with every market figure attributed to its source.',
  accent: '#2BA6C6',
  access: 'paid',
  price: 4999,
  currency: 'INR',
  hasPdf: true,
  hasDeck: false,
  pages: 192,
  cover: 'https://library.techadyant.com/covers/India-Industrial-Water-Opportunity-Map.webp',
  previewObject: 'https://library.techadyant.com/free%20reports/India-Industrial-Water-Opportunity-Map%20-%20Free.pdf',
  previewPages: 15,
  hasData: false,
  priceWithData: undefined,
  dataFilename: undefined,
  keywords: ['india industrial water market', 'industrial water treatment india', 'zero liquid discharge india', 'ultrapure water semiconductor india', 'india wastewater treatment market', 'water reuse policy india', 'ZLD market india 2030', 'industrial water opportunity india', 'data centre water consumption india', 'green hydrogen water india', 'india water infrastructure investment', 'VA Tech Wabag Ion Exchange Thermax'],
  faq: [{
  a: 'India\'s industrial water and wastewater infrastructure market is estimated at USD 2.87 billion (2024), projected to reach USD 4.65 billion by 2030 at an 8.3% CAGR (Frost & Sullivan). The broader water and wastewater treatment technology market — municipal and industrial combined — is a differently-drawn USD 2.73 billion (2025) to USD 4.73 billion (2031) market (Mordor Intelligence).',
  q: 'How big is India\'s industrial water market?'
}, {
  a: 'Regulatory enforcement is the primary driver, not optionality: the MoEFCC Consent Guidelines 2025, the Maharashtra Safe Reuse Policy 2025, AMRUT 2.0 reuse targets and selective ZLD requirements convert compliance into non-discretionary CAPEX. Water scarcity and high-growth demand from semiconductors, data centres and green hydrogen compound it.',
  q: 'What is driving demand for industrial water treatment in India?'
}, {
  a: 'The Investment Heat Map ranks semiconductor-grade ultrapure water, digital and AI water platforms, data-centre water systems, O&M annuity portfolios and ZLD-with-resource-recovery highest on a combined growth, margin and barrier score.',
  q: 'Where are the best industrial water opportunities?'
}, {
  a: 'Maharashtra, Gujarat, Tamil Nadu and Karnataka account for roughly 69% of national spend; Karnataka and Uttar Pradesh are the fastest-growing by rate, driven by semiconductor fabs and municipal-industrial reuse respectively.',
  q: 'Which states dominate India\'s industrial water market?'
}, {
  a: 'Investors and financial institutions, water technology and EPC providers, policymakers and regulators, industrial end-users, and multilateral and development agencies — with a stakeholder-specific playbook for each.',
  q: 'Who is this report for?'
}],
  sources: [],
  dateModified: '2026-07-11',
  seo: {
  entities: ['industrial water', 'zero liquid discharge', 'ultrapure water', 'wastewater treatment', 'water reuse', 'VA Tech Wabag', 'Ion Exchange', 'Thermax', 'MoEFCC Consent Guidelines', 'AMRUT 2.0', 'semiconductor water', 'green hydrogen water'],
  metaTitle: 'India Industrial Water & Water Treatment Market 2024-2030: Opportunity Map',
  schemaType: 'Report',
  focusKeyword: 'india industrial water market',
  metaDescription: 'India\'s industrial water and wastewater treatment market to 2030 - Frost & Sullivan forecasts, ZLD and reuse policy, semiconductor and data-centre water demand, an Investment Heat Map, and where investors and technology providers capture value.'
}
}, {
  slug: 'india-cargo-drone-market',
  title: 'India’s Cargo Drone Demand Intelligence 2026–2035',
  subtitle: 'Which industries will fly India’s cargo drones, when, and who captures the ecosystem? Ten demand ecosystems, three scenarios to 2035, a proprietary Adoption Readiness Index™, and the 25 hidden opportunity surfaces from healthcare logistics to MRO.',
  domain: 'Logistics & Mobility',
  edition: 'Strategic Opportunity · Edition 1 · v1.0',
  published: '2026-07-09',
  publishedLabel: 'July 2026',
  readingTime: '~ 2h read',
  status: 'published',
  summary: 'India’s civil cargo drone fleet is projected to grow from roughly 850 units in 2026 to between 14,800 and 142,000 units by 2035. This market-intelligence report reframes the question away from “how many drones” toward which industries generate the demand, why, when, and what industrial ecosystems that demand creates. The Base Case places the 2035 fleet at 50,200 units and INR 18,400 crore (USD 2.2 billion) of annual revenue — a 63% CAGR — with an Accelerated case reaching 142,000 units and INR 46,500 crore. Demand concentrates in ten ecosystems, of which four — healthcare logistics, industrial-campus logistics, mining, and agriculture — score as Tier-1 lead adopters on the proprietary Cargo Drone Adoption Readiness Index™. The most valuable plays lie not in drone manufacturing but in the supporting ecosystem: twenty-five hidden opportunity surfaces are identified, the top five (UTM SaaS, MRO hubs, drone-port infrastructure, battery swapping, and motor/composite component manufacturing) representing an INR 5,250 crore addressable market by 2030. Seventeen chapters, twenty tables, twenty figures, three scenarios and full appendices.',
  accent: '#3E8EDE',
  access: 'paid',
  price: 4999,
  currency: 'INR',
  hasPdf: true,
  hasDeck: false,
  pages: 124,
  cover: 'https://library.techadyant.com/covers/indian-cargo-drone-civil-market-intellience.webp',
  previewObject: 'https://library.techadyant.com/free%20reports/India-Cargo-Drone-Market-Free-Edition.pdf',
  previewPages: 14,
  hasData: false,
  priceWithData: undefined,
  dataFilename: undefined,
  keywords: ['india cargo drone market', 'cargo drone demand forecast india', 'india drone logistics market 2035', 'BVLOS cargo drone india', 'drone delivery healthcare india', 'last-mile drone delivery india', 'cargo drone adoption readiness index', 'india drone logistics opportunity', 'UTM SaaS india', 'drone MRO india', 'medical drone delivery india', 'india cargo drone fleet forecast'],
  faq: [{
  a: 'In the Base Case the private-sector fleet reaches about 50,200 units generating INR 18,400 crore (USD 2.2 billion) a year — a 63% CAGR from 2026. Across scenarios the 2035 range is INR 3,700 crore (Conservative) to INR 46,500 crore / USD 5.6 billion (Accelerated).',
  q: 'How big is India’s cargo drone market by 2035?'
}, {
  a: 'Demand concentrates in ten ecosystems. Four score as Tier-1 lead adopters on the Cargo Drone Adoption Readiness Index™ — healthcare logistics, industrial-campus logistics, mining operations, and agriculture — together about 56% of the active fleet by 2030.',
  q: 'Which industries will drive cargo drone demand in India?'
}, {
  a: 'Not the drones themselves but the supporting ecosystem. The report identifies 25 hidden opportunity surfaces; the top five — UTM SaaS, MRO hubs, drone-port infrastructure, battery swapping, and motor/composite component manufacturing — represent an INR 5,250 crore addressable market by 2030.',
  q: 'What is the biggest cargo drone opportunity for startups and SMEs?'
}, {
  a: 'The New Drone Rules 2021, the Drone Airspace Map, the PLI scheme and the 2024 BVLOS certification pathway already make India one of the more liberalised regimes. The remaining pieces — national corridor policy, UTM licensing, drone-port standards and IRDAI insurance guidelines — are expected substantially complete by 2026.',
  q: 'Is BVLOS cargo drone delivery legal in India?'
}, {
  a: 'Blood, vaccine, organ and emergency-medicine delivery to tier-3 and tier-4 locations offers cost-per-delivery 30–70% better than motorbikes and 60–85% faster response. Rwanda’s Zipline validated the model over eight years; India’s demand surface is roughly twelve times larger by population.',
  q: 'Why is healthcare the strongest cargo drone use case in India?'
}, {
  a: 'Medical and healthcare delivery is one of the four Tier-1 lead-adopter ecosystems in the Cargo Drone Adoption Readiness Index. The report sizes healthcare logistics as a primary demand engine - blood, vaccine, organ and emergency-medicine delivery to tier-3 and tier-4 locations, where cost-per-delivery beats motorbikes by 30-70% and response is 60-85% faster - within a 2035 fleet range of 14,800 to 142,000 units across all scenarios.',
  q: 'How big is India\'s medical drone delivery market?'
}],
  sources: [],
  dateModified: '2026-07-09',
  seo: {
  entities: ['cargo drone', 'BVLOS', 'UTM', 'Drone Rules 2021', 'PLI scheme', 'Zipline', 'healthcare logistics', 'last-mile delivery', 'India logistics', 'DGCA'],
  metaTitle: 'India Cargo Drone Market 2026–2035: Logistics & Last-Mile',
  schemaType: 'Report',
  focusKeyword: 'india cargo drone market',
  metaDescription: 'Where cargo drones deploy first in India: defence logistics, e-commerce last-mile, medical supply chains and the regulatory bottlenecks. Forecast to 2035.'
}
}, {
  slug: 'india-loitering-munitions-market',
  title: 'India’s Loitering Munitions Market Intelligence 2026–2035',
  subtitle: 'Who arms India’s loitering-munition decade? Demand quantification, category specifications, the supplier map, and the subsystem chokepoints that decide sovereignty.',
  domain: 'Defence & Dual-Use',
  edition: 'Strategic Opportunity · Edition 1 · v1.0',
  published: '2026-07-08',
  publishedLabel: 'July 2026',
  readingTime: '~ 2h read',
  status: 'published',
  summary: 'India has entered a ten-year window in which loitering munitions move to the centre of its land-warfare doctrine. Operation Sindoor in 2025 turned the shift into a procurement fact — ₹9,100 crore of emergency powers, roughly 80% of the field-formation tranche directed to loitering and kamikaze systems, and a December-2025 DAC clearance of about ₹79,000 crore that named a Loiter Munition System for Artillery Regiments. This market-intelligence report argues India has a sovereignty problem, not a capability one: it can build world-class systems — Nagastra, ALS-50, SkyStriker, ULPGM-V3 — but depends on China for roughly 90% of its flight controllers and rare-earth magnets and about 84% of its lithium-ion cells. It models the ten-year demand bottom-up, maps the domestic and foreign supplier base, scores subsystem sovereignty across the value stack, and sets out a datable path to 2035 — with the Budget FY26-27 earmark of ₹1.39 lakh crore (75% of capital acquisition) for domestic procurement as the protected runway. Six parts, seventeen chapters, twenty-five figures and full appendices.',
  accent: '#2BC5B4',
  access: 'paid',
  price: 6999,
  currency: 'INR',
  hasPdf: true,
  hasDeck: false,
  pages: 115,
  cover: 'https://library.techadyant.com/covers/India%27s-loitering-munition-market-intelligence.webp',
  previewObject: 'https://library.techadyant.com/free%20reports/India-Loitering-Munitions-Market-Free-Edition.pdf',
  previewPages: 14,
  hasData: true,
  priceWithData: 11999,
  dataFilename: 'India-Loitering-Munitions-Market-Intelligence-Data-Pack-Techadyant-Labs.xlsx',
  keywords: ['india loitering munitions market', 'loitering munition manufacturers india', 'kamikaze drone india', 'Nagastra loitering munition', 'SkyStriker India', 'ALS-50 Tata', 'India drone warfare procurement', 'loitering munition subsystem imports', 'rare earth magnets drones india', 'Operation Sindoor drone procurement', 'India defence budget 2026 drones', 'attritable precision munitions'],
  faq: [{
  a: 'The report models a volume-led ten-year requirement in the low hundreds of thousands of units. Commercial studies size India’s loitering-munition market at roughly US$345m by 2030; programme value is larger because it counts replenishment. The verified budget frame is ₹1.85 lakh crore of capital acquisition in FY26-27, 75% earmarked for domestic procurement.',
  q: 'How big is India’s loitering-munitions market to 2035?'
}, {
  a: 'Economic Explosives/Solar (Nagastra-1/1R), Tata Advanced Systems (ALS-50), Alpha Design–Elbit (SkyStriker), DRDO/Bharat Dynamics/Adani (ULPGM-V3), NewSpace (Sheshnaag), and Zen Technologies (via TISA).',
  q: 'Who makes loitering munitions in India?'
}, {
  a: 'The critical ones: flight controllers (~90% from China), sintered NdFeB magnets with dysprosium and terbium (~90% China, export-licensed since April 2025), lithium-ion cells (~84% China), EO/IR detector cores, and edge-AI silicon.',
  q: 'What loitering-munition subsystems does India import?'
}, {
  a: 'It triggered ₹9,100 crore of emergency-procurement powers, directed about 80% of the field-formation tranche to loitering and kamikaze systems, and led to a December-2025 DAC clearance of about ₹79,000 crore that named a Loiter Munition System for Artillery Regiments.',
  q: 'What did Operation Sindoor change for loitering-munition procurement?'
}, {
  a: 'It is sovereign in warheads, airframe and integration, and NavIC navigation, but dependent on foreign subsystems upstream. The ₹7,280 crore REPM magnet scheme and ₹34,300 crore National Critical Mineral Mission address the gap, but scheme-scale sovereign magnets are unlikely before about 2028.',
  q: 'Is India self-reliant in loitering munitions?'
}],
  sources: [],
  dateModified: '2026-07-08',
  seo: {
  entities: ['Nagastra', 'ALS-50', 'SkyStriker', 'ULPGM-V3', 'Economic Explosives', 'Tata Advanced Systems', 'DRDO', 'Bharat Dynamics', 'Operation Sindoor', 'NdFeB magnets', 'REPM scheme', 'NavIC'],
  metaTitle: 'India Loitering Munitions Market 2026–2035: Suppliers & Sovereignty',
  schemaType: 'Report',
  focusKeyword: 'india loitering munitions market',
  metaDescription: 'India\'s loitering munitions window to 2035: the categories and suppliers that win, and the seeker, warhead and propulsion choke points.'
}
}, {
  slug: 'beyond-quantum-computing',
  title: 'Beyond Quantum Computing',
  subtitle: 'Hidden Industrial Opportunity Surfaces in India\'s Emerging Quantum Ecosystem',
  domain: 'Strategic Technology',
  edition: 'Strategic Opportunity · Edition 1 · v1.0',
  published: '2026-07-01',
  publishedLabel: 'July 2026',
  readingTime: '~ 2.5h read',
  status: 'published',
  summary: 'India\'s quantum conversation is dominated by the race to build a quantum computer. The larger story is the industrial ecosystem forming around it — computing, communication, sensing, cryogenics, photonics and post-quantum security — and where India can actually capture value. Backed by the ₹6,003 crore National Quantum Mission, India leads at the quantum-security and software layers (QKD, QRNG, full-stack systems) yet imports an estimated ~90% of the critical hardware beneath them. This report maps the emerging ecosystem layer by layer, scores the opportunity surfaces, and identifies where India\'s startups, MSMEs and investors can build beyond the quantum computer itself.',
  accent: '#818CF8',
  access: 'paid',
  price: 4999,
  currency: 'INR',
  hasPdf: true,
  hasDeck: false,
  pages: 135,
  cover: 'https://library.techadyant.com/covers/beyond-quantum-computing-1782909148721.webp',
  previewObject: 'https://library.techadyant.com/free%20reports/beyond-quantum-computing-free.pdf',
  previewPages: 15,
  hasData: false,
  priceWithData: undefined,
  dataFilename: undefined,
  keywords: ['India quantum ecosystem', 'National Quantum Mission', 'QKD India', 'quantum sensing India', 'post-quantum cryptography', 'quantum hardware supply chain', 'QpiAI', 'QNu Labs', 'cryogenics India', 'quantum opportunity India'],
  faq: [{
  a: 'The larger opportunity is the surrounding ecosystem — quantum communication and security (QKD/QRNG), sensing, cryogenics, photonics, materials and post-quantum software — where India can capture value without first winning the race to the largest quantum computer.',
  q: 'What is India\'s opportunity in quantum beyond building a quantum computer?'
}, {
  a: 'India imports an estimated ~90% of the critical quantum-computing subsystems — dilution refrigerators, control electronics, lasers, single-photon detectors and high-purity substrates — while leading at the security and software layers.',
  q: 'How dependent is India on imported quantum hardware?'
}, {
  a: 'A Rs 6,003.65 crore national programme (2023-2031) with four thematic hubs — computing, communication, sensing and metrology, and materials and devices — targeting 50-1000 qubit machines and long-range quantum communication.',
  q: 'What is the National Quantum Mission?'
}],
  sources: [],
  dateModified: '2026-07-01',
  seo: {
  entities: ['National Quantum Mission', 'QKD', 'quantum sensing', 'post-quantum cryptography', 'QpiAI', 'QNu Labs'],
  aiSummary: 'Beyond Quantum Computing maps India\'s emerging quantum ecosystem — computing, communication/security (QKD/QRNG), sensing, cryogenics, photonics, materials and post-quantum software. Backed by the Rs 6,003 crore National Quantum Mission, India leads at the security and software layers but imports ~90% of critical quantum hardware; the report scores the opportunity surfaces for startups, MSMEs and investors.',
  metaTitle: 'India Quantum Computing Market & Ecosystem: Where India Captures Value',
  schemaType: 'Report',
  focusKeyword: 'India quantum ecosystem',
  metaDescription: 'Beyond the race to build a quantum computer lies a market - QKD, sensing, cryogenics, photonics, post-quantum security. India\'s quantum ecosystem opportunity, backed by the Rs 6,003 crore National Quantum Mission.'
}
}, {
  slug: 'indias-unmanned-warfare-transformation',
  title: 'India’s Unmanned Warfare Transformation',
  subtitle: 'Reconstructing the Indian Army Roadmap for Unmanned Aerial Systems and Loitering Munitions, 2026–2035 — and Pricing the Industrial Opportunity Beneath It',
  domain: 'Defence & Dual-Use',
  edition: 'Strategic Intelligence · Edition 2 · v2.0',
  published: '2026-06-22',
  publishedLabel: 'June 2026',
  readingTime: '~ 2h read',
  status: 'published',
  summary: 'India’s Army is not buying drones — it is rebuilding the architecture of land warfare around unmanned, autonomous and attritable systems, a procurement signal of INR 1.0–1.9 lakh crore through 2035 against a INR 2–3 lakh crore economic footprint. This report reconstructs that roadmap and prices the opportunity beneath it, and its central finding is uncomfortable for an industry organised around airframes: the money, the margin and the sovereignty sit not in the platform the Army buys but in the subsystems it buys again with every unit — a roughly INR 40,000 crore import-substitution prize in sensors, seekers, propulsion, RF and silicon. Eighteen chapters, thirty-one figures and fifty-three tables; three proprietary frameworks (the Autonomous Warfare Stack, the Attritable Warfare Index and the Drone Industrial Sovereignty Matrix); a full market model (TAM/SAM/SOM, a procurement-wave model and an indigenous-content model); the competitive landscape and capability-gap map; strategic implications with playbooks for startups, MSMEs, large firms and venture investors; three quantified scenarios and a risk heat map. Every purchase includes a twenty-five-slide investor briefing deck (editable).',
  accent: '#C9A84C',
  access: 'paid',
  price: 7499,
  currency: 'INR',
  hasPdf: true,
  hasDeck: true,
  pages: 172,
  cover: 'https://library.techadyant.com/covers/indias-unmanned-warfare-transformation.webp',
  previewObject: 'https://library.techadyant.com/free%20reports/Unmanned-Warfare-Free-Edition.pdf',
  previewPages: 20,
  hasData: true,
  priceWithData: 12499,
  dataFilename: 'Indias-Unmanned-Warfare-Transformation-Data-Pack-Techadyant-Labs.xlsx',
  keywords: ['India unmanned warfare', 'Indian Army drone roadmap', 'loitering munitions India', 'counter-UAS India', 'drone subsystem opportunity', 'defence electronics India', 'rare-earth magnets drones', 'flight-control silicon India', 'India drone market 2035', 'attritable warfare', 'autonomous systems India', 'drone investment opportunity India'],
  faq: [{
  a: 'The reconstructed Indian Army roadmap implies a procurement pool of about INR 1.0–1.9 lakh crore through 2035 (a mid case near INR 1,45,000 crore), with a broader economic footprint of INR 2–3 lakh crore. Of that, roughly 78 per cent is policy-addressable by Indian industry and about INR 84,000 crore is realistically capturable. These are transparent reconstructions, not official figures.',
  q: 'How big is India’s military drone and loitering-munition market?'
}, {
  a: 'A loitering munition is bought and consumed once, but its seeker, flight-control silicon, radio and magnets are bought again across every variant, refresh and export order. Integration earns 8–12 per cent; the subsystem layers earn 30–70 per cent. The roughly INR 40,000 crore import-substitution prize sits almost entirely below the platform.',
  q: 'Why is the value in drone subsystems rather than the airframe?'
}, {
  a: 'The decisive ones. Rare-earth magnets are near-100 per cent imported and under Chinese export control; flight-control silicon is about 90 per cent Chinese-origin; cooled-infrared seekers and gallium-nitride RF are foreign-sourced. India is 45–55 per cent import-dependent on components, and the imported half is the militarily decisive half.',
  q: 'Which drone subsystems is India most dependent on imports for?'
}, {
  a: 'On the layer below the airframe. Autonomy and mission software and sensing are the clearest build-now calls — highest margins, strongest defensibility, shortest time to capability. Counter-UAS is the second market and the logical anchor for component sovereignty. The report scores each layer and sets out playbooks for startups, MSMEs, large firms and venture investors.',
  q: 'Where should investors and manufacturers focus in India’s drone economy?'
}, {
  a: 'Eighteen chapters, thirty-one figures and fifty-three tables, with three proprietary frameworks, a full market model, the competitive landscape, strategic implications, three scenarios and a risk register. Every purchase also includes an editable twenty-five-slide investor briefing deck for taking the thesis into a room.',
  q: 'What does the report include, and what comes with purchase?'
}],
  sources: [],
  dateModified: '2026-07-02',
  seo: {
  entities: ['Indian Army', 'UAS', 'loitering munitions', 'defence procurement', 'counter-UAS', 'drone subsystems'],
  metaTitle: 'India\'s Army Drone Roadmap: The Unmanned Warfare Transformation',
  schemaType: 'Report',
  focusKeyword: 'Indian Army drone procurement',
  metaDescription: 'The Indian Army\'s UAS and loitering-munition roadmap implies procurement of ₹1–1.9 lakh crore to 2035 — and a ₹40,000 crore subsystem import-substitution prize. Full analysis.',
  related_reports: ['iaf-autonomous-air-power', 'indian-navy-autonomous-maritime']
}
}, {
  slug: 'drone-electronics-flight-controllers',
  title: 'Who Controls India’s Drones?',
  subtitle: 'Flight Controllers, AI Autonomy, and India’s Strategic Dependency in the Drone Control Stack',
  domain: 'Defence & Dual-Use',
  edition: 'Strategic Opportunity · Edition 1 · v1.0',
  published: '2026-06-21',
  publishedLabel: 'June 2026',
  readingTime: '~ 2h read',
  status: 'published',
  summary: 'India assembles drones it cannot fully control. Official data placed before the Lok Sabha in April 2025 record 39% of flight controllers in DGCA-certified small drones as Chinese-sourced; across the whole fleet the effective figure is 70–80%, and the processors and MEMS inertial sensors at the base of the stack are roughly 100% imported. This report maps that control-stack dependency layer by layer and scores it on four proprietary frameworks — the Drone Autonomy Value Chain, the Strategic Vulnerability Index, the Import Vulnerability Matrix and a five-level Autonomy Maturity Model. It sizes the domestic substitution opportunity the new INR 2,000 crore PLI scheme unlocks (USD 500 million+ a year in addressable value), names the winners and losers across four policy levers (PLI, the Army 515 model, BVLOS and procurement preference), and sets out five costed recommendations and a selective-sovereignty path to 2035. Seventeen chapters, thirty-five figures, the Strategic Vulnerability Index and the Drone Autonomy Opportunity Map.',
  accent: '#2BC5B4',
  access: 'paid',
  price: 6999,
  currency: 'INR',
  hasPdf: true,
  hasDeck: false,
  pages: 130,
  cover: 'https://library.techadyant.com/covers/Drone-Electronics-Flight-Controllers.webp',
  previewObject: 'https://library.techadyant.com/free%20reports/Who-Controls-Indias-Drones-Free-Edition.pdf',
  previewPages: 14,
  hasData: false,
  priceWithData: undefined,
  dataFilename: undefined,
  keywords: ['who controls India’s drones', 'India flight controller', 'drone autonomy India', 'flight controller import dependence China', 'GPS-denied navigation', 'electronic warfare drones India', 'drone PLI scheme 40% localisation', 'indigenous flight controller', 'Zuppa Tsalla ideaForge', 'RISC-V flight controller', 'counter-UAS India', 'drone control stack', 'MEMS IMU India'],
  faq: [{
  a: 'Largely no. Official data placed before the Lok Sabha in April 2025 record 39% of flight controllers in DGCA-certified small drones as Chinese-sourced, and across the whole fleet the effective figure is 70–80%. The processors and MEMS inertial sensors at the base of the stack are roughly 100% imported, so even “indigenous” controllers are assembled on foreign silicon.',
  q: 'Does India make its own drone flight controllers?'
}, {
  a: 'The new INR 2,000 crore (about USD 240 million) scheme mandates 40% domestic value addition in flight controllers, navigation systems and communication modules by FY2027-28, and for the first time covers autonomy software. Continued reliance on imported Pixhawk-class boards risks both PLI eligibility and government-tender access.',
  q: 'What does the new drone PLI scheme require?'
}, {
  a: 'It is the brain of the drone — it decides where the aircraft goes and what it does. Electronic-warfare resilience and GPS-denied navigation depend on it, and Operation Sindoor in May 2025 showed that imported controllers lack the anti-jam and anti-spoof resilience contested environments demand.',
  q: 'Why is the flight controller so strategically important?'
}, {
  a: 'ideaForge (listed on the NSE and BSE since 2023) leads the integrated stack; Zuppa holds a patented flight-control architecture; Tsalla is building GPS-denied / EW-resilient autonomy; Inferigence Quotient and Yaanendriya are emerging; and defence primes BEL and Raphe mPhibr anchor the defence segment.',
  q: 'Which Indian companies lead drone flight control and autonomy?'
}, {
  a: 'The silicon. Flight-control processors and MEMS inertial sensors are roughly 100% imported and a credible indigenous alternative (a RISC-V flight-control system-on-chip) is a five-to-eight-year undertaking. Localisation plateaus near 40% unless the processor layer is addressed or deliberately exempted from the count.',
  q: 'What is the hardest part of localising flight controllers?'
}],
  sources: [],
  dateModified: '2026-07-02',
  seo: {
  entities: ['flight controllers', 'STM32', 'drone electronics', 'PCB manufacturing', 'trusted electronics', 'autopilot'],
  metaTitle: 'Drone Flight Controllers & Electronics: India\'s Localisation Play',
  schemaType: 'Report',
  focusKeyword: 'drone flight controller manufacturing India',
  metaDescription: 'Around 90% of small-drone flight controllers come from China. The market, the silicon, and how India builds a trusted flight-controller and drone-electronics stack.'
}
}, {
  slug: 'india-drone-sensors-payloads-imaging-market',
  title: 'India Drone Sensors, Payloads & Imaging Systems Market',
  subtitle: 'Market Size, Segmentation, Supply-Chain Dependence and 2026–2035 Forecast for the Sensing Layer Inside India’s Drones',
  domain: 'Defence & Dual-Use',
  edition: 'Strategic Opportunity · Edition 1 · v1.0',
  published: '2026-06-16',
  publishedLabel: 'June 2026',
  readingTime: '~ 2h read',
  status: 'published',
  summary: 'A drone is only as capable as what it can sense, and India imports most of that capability. The market for drone sensors, payloads and imaging systems is valued at roughly US$190–210 million in 2026 and modelled to reach US$1.1–1.5 billion by 2035 at a 22–26% CAGR — but 70–80% of high-grade sensor demand is met by imports: LiDAR is about 85% imported, thermal about 80%, and inertial measurement units about 70%, sourced mainly from China, Taiwan and the United States. This report sizes the market segment by segment (sensor type, end-use sector, UAV class, component tier and region), maps the import-dependence and localisation roadmap, profiles the competitive landscape — ideaForge, Eon Space Labs, Garuda Aerospace, BEL and the international suppliers — and runs a ten-year forecast across three scenarios. It tracks the structural shifts now reshaping value capture: the move from discrete sensors to integrated, pre-calibrated payloads, the rise of Drone-as-a-Service and data monetisation over hardware, and indigenous breakthroughs such as Eon Space Labs’ germanium-free thermal imaging that cuts system cost 60–70%. Thirteen chapters, 50 figures, 137 tables, and a full segmentation and forecast model.',
  accent: '#2BC5B4',
  access: 'paid',
  price: 4900,
  currency: 'INR',
  hasPdf: true,
  hasDeck: false,
  pages: 143,
  cover: 'https://library.techadyant.com/covers/India-Drone-Sensors-Payloads-Imaging-Market.webp',
  previewObject: 'https://library.techadyant.com/free%20reports/India-Drone-Sensors-Payloads-Imaging-Free-Edition.pdf',
  previewPages: 6,
  hasData: false,
  priceWithData: undefined,
  dataFilename: undefined,
  keywords: ['India drone sensors', 'drone payloads India', 'drone imaging systems India', 'LiDAR drones India', 'thermal imaging drones India', 'germanium-free thermal imaging', 'drone sensor market India', 'drone payload integration', 'Eon Space Labs', 'drone sensor import dependence', 'drone-as-a-service India', 'multispectral drone sensors'],
  faq: [{
  a: 'About US$190–210 million in 2026, modelled to reach US$1.1–1.5 billion by 2035 — a 22–26% CAGR. LiDAR is the fastest-growing category at over 35% CAGR, driven by infrastructure inspection, mining volumetrics and corridor mapping.',
  q: 'How big is India’s drone sensors and payloads market?'
}, {
  a: 'Heavily. Roughly 70–80% of high-grade drone-sensor demand is imported — about 85% of LiDAR, 80% of thermal cores and 70% of inertial measurement units — sourced mainly from China, Taiwan and the United States. The localisation gap, not the platform, is where the strategic exposure sits.',
  q: 'How dependent is India on imported drone sensors?'
}, {
  a: 'It is an indigenous thermal-imaging approach pioneered by Eon Space Labs that avoids germanium optics, whose 2024 supply crisis brought seven-month lead times and ten-fold cost spikes. The germanium-free architecture lowers system cost by 60–70% and reaches roughly 80% local manufacturing, proving import dependence can be engineered around rather than simply replicated.',
  q: 'What is germanium-free thermal imaging and why does it matter?'
}, {
  a: 'Drone-as-a-Service. Value is shifting from selling hardware to monetising the data the sensors capture, with DaaS margins of 50–65% against hardware margins of 25–35%. Buyers increasingly want actionable intelligence — orthomosaics, point clouds, NDVI layers — not raw sensors.',
  q: 'Which business model is winning in India’s drone-sensing market?'
}, {
  a: 'ideaForge leads on certification and integrated payload ecosystems; Eon Space Labs holds proprietary germanium-free thermal with about 80% localisation; Garuda Aerospace runs the largest agricultural DaaS fleet; and BEL brings defence-PSU radar capability. International suppliers still hold the high-spec LiDAR and thermal cores.',
  q: 'Who are the leading players in India’s drone sensor and payload market?'
}],
  sources: [],
  dateModified: '2026-07-02',
  seo: {
  entities: ['EO/IR sensors', 'LiDAR', 'thermal imaging', 'drone payloads', 'remote sensing', 'gimbals'],
  metaTitle: 'India Drone Sensors, Payloads & Imaging Systems Market 2026',
  schemaType: 'Report',
  focusKeyword: 'India drone sensors market',
  metaDescription: 'India\'s drone sensor and payload market mapped: EO/IR gimbals, LiDAR, thermal and multispectral imaging, remote-sensing payloads — market structure, import dependence and the localisation opportunity.'
}
}, {
  slug: 'the-end-of-the-application-era',
  title: 'Who Captures Computing When the Application Disappears?',
  subtitle: 'The End of the Application Era — How Agentic AI Forces the First Operating-System Redesign Since the Cloud, and Where India Can Capture the Next Layer',
  domain: 'AI Infrastructure',
  edition: 'Strategic Foresight · Technology Sovereignty Series · v1.0',
  published: '2026-06-16',
  publishedLabel: 'June 2026',
  readingTime: '~ 2.5h read',
  status: 'published',
  summary: 'Every fifteen-to-twenty years the operating system is redesigned, and agentic AI is the trigger for the next one. As work shifts from applications a human opens to goals an agent pursues, the three foundations of the modern OS — CPU-centric scheduling, human-login security and application-siloed state — break at once. This report argues that value migrates down from the application layer into four control primitives — accelerated inference, identity, memory and scheduling (AIMS) — and scores who is positioned to own them on a proprietary Agent-Native Capture Index (ANCI): in 2026 there is no Primitive Owner, and the leaders win on breadth, not depth. It maps the Post-Application Stack layer by layer, traces the hardware chokepoints (advanced packaging, HBM, export policy), and sets out where India — strong in public digital infrastructure and sovereign compute, dependent on the AIMS primitives — can capture the next layer rather than the last one. Eight parts, twenty-six chapters, eighteen figures and the PAS / AIMS / ANCI framework family. Free, and readable in full on this page.',
  accent: '#818CF8',
  access: 'free',
  price: undefined,
  currency: 'INR',
  hasPdf: true,
  hasDeck: false,
  pages: 151,
  cover: 'https://library.techadyant.com/covers/the%20end%20of%20application%20era.webp',
  previewObject: 'https://library.techadyant.com/free%20reports/The-End-of-the-Application-Era.pdf',
  previewPages: 151,
  hasData: false,
  priceWithData: undefined,
  dataFilename: undefined,
  keywords: ['end of the application era', 'agentic AI operating system', 'post-application stack', 'AIMS framework', 'agent-native capture index', 'future of computing', 'AI operating system', 'agent infrastructure', 'India AI sovereignty', 'sovereign compute India', 'advanced packaging chokepoint', 'operating system redesign AI'],
  faq: [{
  a: 'It means the application — the unit we install, trust and open — is becoming friction as work shifts to AI agents that pursue goals across many tools at once. Operating-system dominance has shifted roughly every one to two decades, always when the dominant workload rebalances rather than when features grow; agentic AI is that rebalancing, and it breaks CPU-centric scheduling, human-login security and application-siloed state simultaneously.',
  q: 'What does “the end of the application era” mean?'
}, {
  a: 'Four control primitives the report groups as AIMS — Accelerated inference, Identity, Memory and Scheduling. Value migrates down from the application layer into these primitives, which become the real operating system of the agent era. The report formalises them in an eight-layer Post-Application Stack (PAS).',
  q: 'What replaces the application as the unit of computing?'
}, {
  a: 'ANCI is the report’s 0–100 framework scoring who controls the AIMS primitives. Its headline finding for 2026 is that there is no Primitive Owner: today’s leaders win on breadth across the stack, not depth in any single primitive — which is precisely why the layer is still contestable.',
  q: 'What is the Agent-Native Capture Index (ANCI)?'
}, {
  a: 'It inverts it. Existing models secure human logins, but machine workloads are now using those logins. The report argues trust will move to capability tokens and delegation policy — securing what an agent is permitted to do, for whom, and for how long — rather than who is signed in.',
  q: 'How does agentic AI change operating-system security?'
}, {
  a: 'India is AIMS-dependent but sovereignty-strong: its public digital infrastructure (Aadhaar, UPI, MOSIP) and expanding sovereign compute give it a credible, time-limited advantage. The leapfrog runs through agent-aware design of that public infrastructure and through the identity and consent layer — not through trying to out-build hyperscalers on raw compute.',
  q: 'Where can India capture value in the post-application era?'
}],
  sources: [],
  dateModified: '2026-07-02',
  seo: {
  entities: ['AI agents', 'MCP', 'post-application stack', 'hyperscalers', 'NVIDIA', 'India Stack'],
  metaTitle: 'The End of the Application Era: India\'s Enterprise Software Shift',
  schemaType: 'Report',
  focusKeyword: 'AI agents replacing applications',
  metaDescription: 'As AI agents replace applications, value moves to inference, identity, memory and orchestration. IndiaAI compute, sovereign cloud and API-first infrastructure.'
}
}, {
  slug: 'india-drone-propulsion-opportunity',
  title: 'India’s Drone Propulsion Opportunity',
  subtitle: 'How Domestic Manufacturing, Defence Demand and Policy Tailwinds Are Building a $1 Billion Market for Motors, ESCs and Jet Propulsion by 2036',
  domain: 'Defence & Dual-Use',
  edition: 'Strategic Opportunity · Edition 1 · v1.0',
  published: '2026-06-14',
  publishedLabel: 'June 2026',
  readingTime: '~ 2h read',
  status: 'published',
  summary: 'India has localised drone assembly faster than almost any advanced-manufacturing sector — drone-component imports fell from over 80% in 2020 to below 40% by 2025 — but the dependency moved upstream rather than disappearing. This report puts the propulsion stack (motors, ESCs, propellers and the emerging jet/hybrid segment) under the lens: a US$95M market in 2025 growing to US$350M by 2030 at a 29.8% CAGR, where motors and ESCs are now assembled in India while the rare-earth magnets and ESC microcontrollers inside them remain 80–100% imported. It maps the supply chain layer by layer, scores margins and the competitive landscape, models defence demand (15,650+ propulsion units to 2030) and landed costs, and runs a ten-year forecast with three scenarios. Fifteen chapters, 45+ figures and tables, and a companion Excel data pack with a 50+ supplier directory and technical-specifications database.',
  accent: '#2BC5B4',
  access: 'paid',
  price: 4999,
  currency: 'INR',
  hasPdf: true,
  hasDeck: false,
  pages: 196,
  cover: 'https://library.techadyant.com/covers/drone-propulsion-opportunity.webp',
  previewObject: 'https://library.techadyant.com/free%20reports/Indias-Drone-Propulsion-Opportunity-Free-Edition.pdf',
  previewPages: 14,
  hasData: false,
  priceWithData: undefined,
  dataFilename: undefined,
  keywords: ['India drone propulsion', 'drone motor manufacturing India', 'BLDC drone motors India', 'drone ESC India', 'electronic speed controller India', 'drone propulsion market India', 'rare-earth magnet drones India', 'REPM scheme', 'drone propeller manufacturing', 'micro turbojet India', 'drone propulsion supply chain', 'Make in India drones', 'defence drone procurement India', 'drone propulsion investment'],
  faq: [{
  a: 'About US$95 million in 2025, modelled to reach roughly US$350 million by 2030 (a 29.8% CAGR) and US$600 million–1.3 billion by 2036 depending on scenario. Motors are the largest segment, ESCs hold the highest margins, and the jet/hybrid segment is the fastest-growing.',
  q: 'How big is India’s drone propulsion market?'
}, {
  a: 'It assembles them. Motor and ESC assembly have genuinely localised — Reflex Drive, Vector Technics and Zepco hold a combined ~65% domestic share — but the rare-earth magnets inside motors are roughly 80% Chinese and the microcontrollers and power MOSFETs inside ESCs are effectively 100% imported.',
  q: 'Does India manufacture its own drone motors and ESCs?'
}, {
  a: 'No longer. After customs duty, GST, freight and financing, Chinese motors, ESCs and propellers now land in India 5–10% more expensively than comparable domestic parts — a structural price inversion that saves OEMs roughly US$50–100 per propulsion set.',
  q: 'Are Chinese drone components still cheaper than Indian ones?'
}, {
  a: 'Every Indian ESC relies on imported microcontrollers (predominantly STMicroelectronics and Texas Instruments) and power MOSFETs. A global shortage or export restriction would halt domestic drone production within weeks, and a commercial domestic alternative is three to five years away.',
  q: 'What is the ESC semiconductor bottleneck in India’s drone industry?'
}, {
  a: 'The highest-risk, highest-return surface is fabless ESC semiconductor design; the moderate play is motor-assembly scaling for export; the lowest-risk is composite (CFRP) propeller manufacturing. Defence is the demand engine, with over 15,650 propulsion units projected for induction between 2025 and 2030.',
  q: 'Where are the best drone-propulsion opportunities in India?'
}],
  sources: [],
  dateModified: '2026-07-02',
  seo: {
  entities: ['BLDC motors', 'NdFeB magnets', 'ESC', 'propulsion', 'rare earths', 'drone components'],
  metaTitle: 'Drone Motor & Propulsion Manufacturing in India: The Opportunity',
  schemaType: 'Report',
  focusKeyword: 'drone motor manufacturing India',
  metaDescription: 'BLDC motors, ESCs and propellers sit on a rare-earth magnet chokepoint China controls. India\'s drone propulsion manufacturing opportunity, scored and sized.'
}
}, {
  slug: 'indias-drone-battery-ecosystem',
  title: 'India’s Drone Battery Ecosystem',
  subtitle: 'Flight Risk — Securing India’s Drone Battery Ecosystem from Strategic Dependencies to an Industrial Opportunity',
  domain: 'Defence & Dual-Use',
  edition: 'Strategic Opportunity · Edition 1 · v1.0',
  published: '2026-06-11',
  publishedLabel: 'June 2026',
  readingTime: '~ 2.5h read',
  status: 'published',
  summary: 'India is building a world-class drone industry on an imported energy core. Of every ₹100 of value an Indian drone OEM earns, more than ₹50 leaves the country for a concentrated, overwhelmingly Chinese, battery supply chain; India scores just 30/100 on the Drone Battery Sovereignty Index. The report maps the dependency layer by layer, quantifies the ~US$10.8bn opportunity by 2030, and shows why the fastest route to value is the intelligent layer — BMS, analytics, certification and recycling — where capture jumps from ~5% to 35–40% without first solving cell manufacturing. Two proprietary frameworks (the DBSI and the five-level Readiness Model), thirty-plus figures, a ten-chart CXO dashboard, four 2035 scenarios, six appendices and a companion Excel data pack.',
  accent: '#2BC5B4',
  access: 'paid',
  price: 6999,
  currency: 'INR',
  hasPdf: true,
  hasDeck: false,
  pages: 145,
  cover: 'https://library.techadyant.com/covers/drone%20battery%20ecosystem.webp',
  previewObject: 'https://library.techadyant.com/free%20reports/India-Drone-Battery-Ecosystem-Free-Edition.pdf',
  previewPages: 14,
  hasData: false,
  priceWithData: undefined,
  dataFilename: undefined,
  keywords: ['India drone batteries', 'drone battery supply chain', 'China battery dependency', 'high-C cells drones', 'BMS India', 'battery sovereignty India', 'lithium-ion imports India', 'sodium-ion drones', 'battery recycling India', 'drone certification India', 'Drone Battery Sovereignty Index', 'India drone battery market'],
  faq: [{
  a: 'China controls roughly 78–84% of the lithium-ion cells and permanent magnets India’s drone fleet depends on, by customs value. There is no domestic aviation-grade high-C cell manufacturer and almost no buffer stock, so a single export halt could idle commercial and defence drone lines within weeks.',
  q: 'How dependent is India on China for drone batteries?'
}, {
  a: 'Techadyant Labs estimates the India-addressable drone-battery market at about US$10.8 billion by 2030, across defence, agriculture, logistics and mapping.',
  q: 'How big is India’s drone battery market?'
}, {
  a: 'About 40%. The cell is roughly 60% of pack cost and ~100% imported, but the enclosure, thermal management, BMS firmware, analytics, integration and certification — the other ~40% — are capturable in India today, and carry the highest margins.',
  q: 'How much of a drone battery’s value can India capture?'
}, {
  a: 'A 0–100 index scoring a country across the six battery value-chain layers. India scores 30 — last among major battery nations — but leads at the pack and software layers where margin concentrates.',
  q: 'What is the Drone Battery Sovereignty Index?'
}, {
  a: 'Capture the intelligent layer now — smart BMS, analytics, certification and recycling — which lifts value capture from ~5% to 35–40% without first solving cell manufacturing. Cell and material sovereignty are a parallel, longer-horizon national programme.',
  q: 'What should India do first to build battery sovereignty?'
}],
  sources: [],
  dateModified: '2026-07-02',
  seo: {
  entities: ['lithium-ion cells', 'battery packs', 'BMS', 'ACC PLI', 'drone batteries', 'cell manufacturing'],
  metaTitle: 'India Drone Battery Ecosystem: Cells, Packs and BMS',
  schemaType: 'Report',
  focusKeyword: 'drone battery manufacturing India',
  metaDescription: 'India packs batteries but imports the cells — ~83% of lithium-ion cell imports come from China. The drone battery value chain and where India can build.'
}
}, {
  slug: 'who-builds-indias-drones',
  title: 'Who Builds India’s Drones?',
  subtitle: 'India’s Drone Manufacturing Ecosystem — Strategic Dependencies, Supply-Chain Gaps, and the Opportunity Surfaces Beyond Assembly',
  domain: 'Defence & Dual-Use',
  edition: 'Strategic Opportunity · Edition 1 · v1.0',
  published: '2026-06-09',
  publishedLabel: 'June 2026',
  readingTime: '~ 2.5h read',
  status: 'published',
  summary: 'India has built a drone assembly industry, not a drone manufacturing one — and its own customs data prove it: in FY2025-26 India imported about US$8 million of finished drones but roughly US$767 million of drone and aircraft parts. The 2022 import ban relocated the dependency upstream rather than removing it, into the rare-earth magnets, lithium-ion cells and flight-controller silicon that are 78–90% Chinese. This report maps that dependency layer by layer, scores 100 opportunity surfaces and 50 components on six proprietary frameworks (DLI, DSCDM, DCS, DIRM, DCRI, DOSF), quantifies the value India leaves on the table (≈43% captured today, ≈66% achievable — a reshoring prize of ~US$1.1bn a year by 2030), and sets out a selective-sovereignty path to 2035. Thirteen chapters, sixteen figures, a 100-opportunity registry, a 50-component Drone Sovereignty Index and thirteen reference appendices.',
  accent: '#2BC5B4',
  access: 'paid',
  price: 6999,
  currency: 'INR',
  hasPdf: true,
  hasDeck: false,
  pages: 150,
  cover: 'https://library.techadyant.com/covers/who-build-india%27s%20drones.webp',
  previewObject: 'https://library.techadyant.com/free%20reports/Who-Builds-Indias-Drones-Free-Edition.pdf',
  previewPages: 6,
  hasData: false,
  priceWithData: undefined,
  dataFilename: undefined,
  keywords: ['who builds India’s drones', 'India drone manufacturing', 'India drone supply chain', 'drone component import dependence', 'rare-earth magnets drones India', 'lithium-ion cells drones', 'flight controller silicon India', 'counter-UAS India', 'drone localization India', 'Make in India drones', 'drone opportunity India', 'selective sovereignty drones'],
  faq: [{
  a: 'Largely no — India assembles drones rather than manufacturing them. In FY2025-26 India imported only about US$8 million of finished drones but roughly US$767 million of drone and aircraft parts, about a hundred times more. The platforms are integrated in India; the components that decide what they can do are imported.',
  q: 'Does India manufacture its own drones?'
}, {
  a: 'The 2022 ban prohibited finished foreign drones but left components free to import. It created a protected market for assembly without building the component base beneath it, so the dependency moved upstream — from the finished drone to the magnets, cells and chips inside it — rather than disappearing.',
  q: 'Why did India’s 2022 drone import ban not build a domestic supply chain?'
}, {
  a: 'The critical ones. China supplies about 78% of India’s rare-earth permanent-magnet imports, about 84% of its lithium-ion cell imports, and the bulk of small-drone flight controllers and motors. China’s 2025 rare-earth export controls showed this dependency can be used as leverage.',
  q: 'Which drone components does India import from China?'
}, {
  a: 'By a value-weighted model of component localisation, India captures roughly 43% of its drone market’s value today and could reach about two-thirds if the upstream gaps were closed — a reshoring prize of roughly US$1.1 billion a year by 2030, concentrated in propulsion, sensors, electronics and power.',
  q: 'How much economic value does India capture from its drone industry?'
}, {
  a: 'On the report’s Drone Opportunity Surface Framework, four surfaces clear the Build-now bar: autonomy and mission software, counter-unmanned-systems, battery packs and management systems, and test-and-certification infrastructure — each combining real strategic value with capability India already has.',
  q: 'What are the best drone-economy opportunities in India?'
}],
  sources: [],
  dateModified: '2026-07-02',
  seo: {
  entities: ['drone manufacturing', 'DGCIS customs data', 'flight controllers', 'rare-earth magnets', 'PLI scheme', 'ideaForge'],
  metaTitle: 'India Drone Manufacturing Ecosystem: Who Builds India\'s Drones?',
  schemaType: 'Report',
  focusKeyword: 'India drone manufacturing ecosystem',
  metaDescription: 'India imported $8M of finished drones but $767M of drone parts in FY25-26. Customs-data analysis of India\'s drone manufacturing ecosystem: dependencies, supply-chain gaps and 100 scored opportunities.'
}
}, {
  slug: 'the-opportunity-beyond-the-fab',
  title: 'The Opportunity Beyond the Fab',
  subtitle: 'Startup and MSME Opportunities Emerging from India’s Technology Sovereignty Economy (2026–2035)',
  domain: 'Technology Sovereignty Opportunity',
  edition: 'Strategic Opportunity · Technology Sovereignty Series · v1.0',
  published: '2026-06-03',
  publishedLabel: 'June 2026',
  readingTime: '~ 3h read',
  status: 'published',
  summary: 'India has committed roughly ₹1.6 lakh crore to semiconductor manufacturing — thirteen projects across seven states. The fab gets the headlines, but it is the visible peak of a ten-layer industrial pyramid, and the layers around it are where most of the capturable value sits and where India’s existing MSME and talent base can actually compete. This report identifies, scores and ranks 100 startup and MSME opportunities across the full technology-sovereignty stack — materials, precision components, industrial software, AI, engineering software, cybersecurity and export — using five proprietary frameworks (TOMI, TSVI, IRR, GEM, SOE). 144 pages, 43 figures, 100 one-page scorecards, 10 state dashboards, a master opportunity map. The opportunity is around the fab, not instead of it.',
  accent: '#2BC5B4',
  access: 'paid',
  price: 6999,
  currency: 'INR',
  hasPdf: true,
  hasDeck: false,
  pages: 144,
  cover: 'https://library.techadyant.com/covers/the-opportunity-beyond-the-fab.webp',
  previewObject: 'https://library.techadyant.com/free%20reports/Opportunity-Beyond-Fab-Executive-Brief.pdf',
  previewPages: 20,
  hasData: false,
  priceWithData: undefined,
  dataFilename: undefined,
  keywords: ['India semiconductor opportunity', 'startup opportunities India semiconductors', 'MSME semiconductor supply chain', 'OSAT India', 'advanced packaging India', 'RISC-V India', 'chip design services export', 'technology sovereignty India', 'India Semiconductor Mission opportunity', 'beyond the fab'],
  faq: [{
  a: 'Not the fab. The two highest-scoring opportunities of the 100 we rank are engineering-R&D services export and chip-design services export — capabilities India already has at world scale. The strongest opportunities are where India brings an existing industrial or talent asset, not the most capital-intensive ones.',
  q: 'What is the biggest opportunity in India’s semiconductor push?'
}, {
  a: 'One hundred, each scored on a single reproducible system of five proprietary indices — TOMI (headline), with TSVI, IRR and GEM as diagnostics and the SOE engine sorting them into Strategic Quick Wins, National Bets, Cash Engines and Watch.',
  q: 'How many opportunities does the report cover, and how are they scored?'
}, {
  a: 'Yes — that is the central finding. A front-end fab costs USD 5–15bn; an OSAT line USD 200–800m; a precision-component line a fraction of that. The report maps the lower-capital entry points across materials, software, AI, security and services, with one-page scorecards for all 100.',
  q: 'Can an MSME or startup enter the semiconductor economy without building a fab?'
}],
  sources: [],
  dateModified: '2026-07-02',
  seo: {
  entities: ['semiconductor ecosystem', 'chip design services', 'RISC-V', 'precision manufacturing', 'ER&D exports', 'MSME'],
  metaTitle: 'India Semiconductor Opportunities Beyond the Fab: 100 Scored Plays',
  schemaType: 'Report',
  focusKeyword: 'India semiconductor opportunities',
  metaDescription: '100 scored startup, MSME and investor opportunities across India\'s technology-sovereignty economy — chip design services, precision machining, RISC-V, materials, test and more.'
}
}, {
  slug: 'the-sap-question',
  title: 'The SAP Question',
  subtitle: 'India’s Enterprise Technology Sovereignty Report 2026–2035 — Who Really Controls the Software India Runs On?',
  domain: 'Enterprise Software Sovereignty',
  edition: 'Strategic Risk Report · Edition 02 · 2026–2035 · v2.3',
  published: '2026-06-01',
  publishedLabel: 'June 2026',
  readingTime: '~ 3.5h read',
  status: 'published',
  summary: 'India built the world’s software workforce but imports the enterprise software its own economy runs on. More than 5,000 enterprises — the operational core of ONGC, IndianOil, NTPC, BHEL, SAIL, the PSU banks and the armed forces — run on foreign ERP. This report measures the dependency layer by layer with three proprietary frameworks (EDI, SSS, DIEM), maps where SAP runs India sector by sector, weighs it against Germany, China, South Korea and France, sets out the 2027 SAP deadline and the AI reset, and charts the sovereign-software opportunity to 2035. ~180 pages, 30+ figures, 21 data tables, eight appendices. Free.',
  accent: '#C9A84C',
  access: 'free',
  price: undefined,
  currency: 'INR',
  hasPdf: true,
  hasDeck: false,
  pages: 180,
  cover: 'https://library.techadyant.com/covers/the-sap-question.webp',
  previewObject: 'https://library.techadyant.com/free%20reports/the-sap-questions.pdf',
  previewPages: 180,
  hasData: false,
  priceWithData: undefined,
  dataFilename: undefined,
  keywords: ['SAP India', 'enterprise software sovereignty', 'India ERP dependency', 'foreign software dependence India', 'SAP ECC 2027 deadline', 'sovereign software India', 'Enterprise Dependency Index', 'India technology sovereignty', 'Zoho ERP', 'digital public infrastructure'],
  faq: [{
  a: 'A modelled ~59% of India’s software-operating formal-sector value-added depends, at the ERP, database and cloud layer, on software controlled by foreign-headquartered vendors. The dependency is deepest in public cloud and ERP.',
  q: 'How dependent is India on foreign enterprise software?'
}, {
  a: 'More than 5,000 Indian enterprises run SAP, including the operational core of ONGC, Indian Oil, NTPC, BHEL, SAIL, Bharat Electronics and the public-sector banks. The Indian Army runs one of the largest SAP ERP deployments in the Government of India.',
  q: 'Which Indian companies and institutions run on SAP?'
}, {
  a: 'SAP ECC mainstream support ends on 31 December 2027, forcing thousands of Indian enterprises to a migration decision — a moment that coincides with the AI reset and the emergence of credible Indian products.',
  q: 'What is the 2027 SAP deadline?'
}, {
  a: 'India has already built sovereign software at population scale through its digital public infrastructure (Aadhaar, UPI, MOSIP). The report sizes a ~USD 51 billion sovereign-software opportunity by 2035; the question is whether India extends that proven capability from its citizen rails to its enterprise core.',
  q: 'Can India build sovereign enterprise software?'
}],
  sources: [],
  dateModified: '2026-07-02',
  seo: {
  entities: ['SAP', 'ERP', 'enterprise software sovereignty', 'Zoho', 'Ramco', 'public sector IT'],
  metaTitle: 'India\'s SAP & ERP Dependence: The Sovereign Software Question',
  schemaType: 'Report',
  focusKeyword: 'India SAP dependence',
  metaDescription: 'India\'s public and private core systems run on foreign enterprise software. The SAP Question maps the dependence, the risks and the sovereign ERP opportunity. Free full report.'
}
}, {
  slug: 'india-battlefield-automation-gap',
  title: 'India’s Battlefield Automation Gap',
  subtitle: 'Industrial Readiness, Strategic Risks & Emerging Opportunities (2026–2035)',
  domain: 'Defence & Dual-Use',
  edition: 'Edition 01 · Strategic Intelligence · v1.0',
  published: '2026-05-30',
  publishedLabel: 'May 2026',
  readingTime: '~ 2h 30m read',
  status: 'published',
  summary: 'Battlefield automation is an industrial-capability race, not a procurement race. Using a proprietary Battlefield Automation Readiness Index (BARI), this report scores India against China and the United States across eight industrial layers — sensors, rugged electronics, batteries, tactical communications, autonomy software, testing and manufacturing — maps where the gap concentrates, reads it sector by sector, and identifies the startup, SME and policy opportunities that would close it. Published free, given its relevance to government-led initiatives.',
  accent: '#FB923C',
  access: 'free',
  price: undefined,
  currency: 'INR',
  hasPdf: true,
  hasDeck: false,
  pages: 130,
  cover: 'https://library.techadyant.com/covers/India%27s%20Battlefield%20Automation%20Gap.webp',
  previewObject: 'https://library.techadyant.com/free%20reports/india-battlefield-automation-gap-free.pdf',
  previewPages: undefined,
  hasData: false,
  priceWithData: undefined,
  dataFilename: undefined,
  keywords: ['battlefield automation India', 'military drones India', 'counter-drone systems India', 'loitering munitions India', 'Indian Army drones', 'defence autonomy India', 'unmanned systems India', 'counter-UAS India', 'drone warfare India', 'India defence technology'],
  faq: [{
  a: 'It is the distance between how modern battles are now fought — massed low-cost drones, loitering munitions, electronic warfare and increasingly autonomous systems — and what India\'s forces can field and sustain at scale from domestic industry. The report maps that gap layer by layer.',
  q: 'What is India\'s battlefield automation gap?'
}, {
  a: 'Ukraine and Operation Sindoor showed cheap unmanned systems deciding engagements against far more expensive platforms. India\'s post-Sindoor emergency procurement pushed a large share of field-formation budgets into drones, counter-drone and loitering-munition programmes, making automation the fastest-moving line in Indian defence spending.',
  q: 'Why do drones matter so much for India\'s defence?'
}, {
  a: 'India has credible drone integrators — ideaForge, NewSpace Research, Solar Industries and others — but the component base beneath them (flight controllers, motors and magnets, battery cells, sensors, RF links) remains heavily import-dependent, which is the vulnerability the report examines.',
  q: 'Does India build its own military drones?'
}],
  sources: [],
  dateModified: '2026-07-02',
  seo: {
  entities: ['Indian Army', 'drones', 'loitering munitions', 'counter-UAS', 'Operation Sindoor', 'electronic warfare'],
  aiSummary: 'Assesses India\'s readiness for automated warfare: the doctrine shift to massed drones and loitering munitions, post-Operation Sindoor procurement, the counter-UAS layer, and the import-dependent component base beneath India\'s drone integrators. Free to read.',
  metaTitle: 'India\'s Battlefield Automation Gap: Drones, Counter-UAS, Autonomy',
  schemaType: 'Report',
  focusKeyword: 'battlefield automation India',
  metaDescription: 'Why India\'s armed forces face an automation gap — drones, loitering munitions, counter-UAS and autonomous systems — and the industrial base needed to close it. Free report.'
}
}, {
  slug: 'who-actually-captures-the-india-us-minerals-alliance',
  title: 'Who Actually Captures the India–US Minerals Alliance?',
  subtitle: 'Why Separation and Magnets — Not Mines — Decide India’s Place in the Hardware Century',
  domain: 'Critical Minerals & Strategic Materials',
  edition: 'Edition 01 · Strategic Intelligence · v1.0',
  published: '2026-05-30',
  publishedLabel: 'May 2026',
  readingTime: '~ 2h 30m read',
  status: 'published',
  summary: 'The 26 May 2026 India–US critical-minerals framework is read as a mining deal. It is better understood as a midstream deal: the leverage sits in separation, refining and magnets — roughly 85–92% controlled by China — not in reserves. Using a proprietary four-chokepoint framework, this report scores India sector by sector — semiconductors, electronics, defence, EVs, energy and AI infrastructure — and asks who actually captures the value as the alliance moves from signature to execution.',
  accent: '#C9A84C',
  access: 'paid',
  price: 4900,
  currency: 'INR',
  hasPdf: true,
  hasDeck: false,
  pages: 125,
  cover: 'https://library.techadyant.com/covers/who-actually-captures-the-india-us-minerals-alliance.webp',
  previewObject: 'https://library.techadyant.com/free%20reports/who-actually-captures-the-india-us-minerals-alliance-free.pdf',
  previewPages: 14,
  hasData: false,
  priceWithData: undefined,
  dataFilename: undefined,
  keywords: ['India US critical minerals', 'critical minerals India', 'rare earth elements India', 'National Critical Mineral Mission', 'rare earth magnets India', 'mineral supply chain India', 'India mineral security', 'critical minerals partnership', 'rare earth processing India', 'lithium supply chain India'],
  faq: [{
  a: 'A widening set of agreements aligning Indian and American critical-mineral supply chains — exploration, processing, recycling and magnet manufacturing — as both countries reduce dependence on Chinese processing. The report maps which firms, states and layers of the chain actually capture the value.',
  q: 'What is the India–US critical minerals partnership?'
}, {
  a: 'India\'s National Critical Mineral Mission, approved in January 2025 with an outlay of about ₹34,300 crore over seven years, funds exploration, acquisition of overseas assets, processing capacity and recycling for minerals such as lithium, cobalt and rare earths.',
  q: 'What is the National Critical Mineral Mission?'
}, {
  a: 'India mines some rare earths through IREL but has no commercial sintered NdFeB magnet capacity today. A scheme approved in November 2025 — about ₹6,450 crore in sales-linked incentives plus ₹750 crore in capital subsidy for 6,000 MTPA — aims to create domestic capacity around 2028.',
  q: 'Does India produce rare earth magnets?'
}],
  sources: [],
  dateModified: '2026-07-02',
  seo: {
  entities: ['National Critical Mineral Mission', 'rare earths', 'IREL', 'NdFeB magnets', 'lithium', 'supply chains'],
  aiSummary: 'Maps the India–US critical minerals alliance from mine to magnet: where processing chokepoints sit, what the National Critical Mineral Mission (₹34,300 crore) and the rare-earth magnet scheme change, and which Indian firms and states are positioned to capture value.',
  metaTitle: 'India–US Critical Minerals Alliance: Who Captures the Value?',
  schemaType: 'Report',
  focusKeyword: 'India US critical minerals',
  metaDescription: 'The India–US minerals partnership mapped: critical-mineral supply chains, rare earths, processing chokepoints, and which firms and states actually capture the value.'
}
}, {
  slug: 'india-ai-industrial-transition-2026-2035',
  title: 'India’s AI Industrial Transition and Infrastructure Transformation',
  subtitle: 'A strategic-intelligence map of compute, semiconductors, power, water, regional corridors, and the second-order industrial reshaping of India',
  domain: 'AI Infrastructure',
  edition: 'Edition 01 · Baseline Architecture · v1.0',
  published: '2026-05-29',
  publishedLabel: 'May 2026',
  readingTime: '3h read',
  status: 'published',
  summary: 'A baseline architecture for India’s 2026–2035 AI industrial transition: ten anchor numbers, six theses, nine analytical frameworks, seven regional corridors, three scenarios, and eight failure-mode stress tests. The transition is treated as a re-layering of compute, semiconductors, power, water, fibre, real-estate and skilled labour — not as a workforce or careers story.',
  accent: '#6366F1',
  access: 'free',
  price: undefined,
  currency: 'INR',
  hasPdf: true,
  hasDeck: false,
  pages: undefined,
  cover: 'https://library.techadyant.com/covers/india-ai-industrial-transition-2026-2035.webp',
  previewObject: 'https://library.techadyant.com/free%20reports/India-ai-industrial-transition-2026-2035.pdf',
  previewPages: undefined,
  hasData: false,
  priceWithData: undefined,
  dataFilename: undefined,
  keywords: ['India AI infrastructure', 'India data centre capacity', 'AI data centres in India', 'IndiaAI Mission', 'India GPU imports', 'India Semiconductor Mission', 'AI power demand India', 'data centre power consumption India', 'India AI corridors', 'hyperscaler investment India', 'India compute build-out', 'AI infrastructure report India'],
  faq: [{
  a: 'India\'s operational data-centre capacity is roughly 1.5 GW as of 2026, concentrated in Mumbai–Navi Mumbai, Chennai, Hyderabad and the NCR. The report projects a build-out towards 9 GW by 2035, driven primarily by AI workloads.',
  q: 'How much data-centre capacity does India have?'
}, {
  a: 'The IndiaAI Mission is the Government of India\'s ₹10,372 crore programme to build sovereign AI capacity. Its common compute facility has deployed more than 34,000 GPUs offered at subsidised rates of roughly ₹115–150 per GPU-hour, with a stated target of around 100,000 GPUs.',
  q: 'What is the IndiaAI Mission?'
}, {
  a: 'Maharashtra (Mumbai–Navi Mumbai), Tamil Nadu (Chennai), Telangana (Hyderabad), Karnataka (Bengaluru) and Uttar Pradesh (NCR/Noida) host most announced capacity, while Gujarat anchors the semiconductor leg and Visakhapatnam is emerging as a coastal-AI candidate. The report scores seven regional AI corridors.',
  q: 'Which Indian states are leading the AI data-centre build-out?'
}, {
  a: 'The report models Indian data-centre electricity demand rising from roughly 13 TWh today towards about 57 TWh by 2035 in its baseline scenario — a grid-stress problem concentrated in a handful of states, compounded by cooling-water stress.',
  q: 'How much electricity will AI data centres in India consume?'
}, {
  a: 'No. AI accelerators are imported, overwhelmingly NVIDIA-designed, and the fabs approved under the India Semiconductor Mission target mature nodes and packaging rather than leading-edge AI silicon. The report maps this GPU dependency stack and what India can realistically localise by 2035.',
  q: 'Does India manufacture its own GPUs?'
}],
  sources: [],
  dateModified: '2026-10-01',
  seo: {
  entities: ['IndiaAI Mission', 'India Semiconductor Mission', 'data centres', 'GPUs', 'NVIDIA', 'hyperscalers', 'Dholera', 'Bengaluru'],
  aiSummary: 'A baseline architecture for India\'s 2026–2035 AI industrial transition: data-centre capacity growing from ~1.5 GW towards 9 GW, the IndiaAI Mission\'s 34,000+ subsidised GPUs, the GPU import-dependency stack, grid stress rising from ~13 TWh to ~57 TWh, water and cooling constraints, and seven regional AI opportunity corridors across Karnataka, Telangana, Tamil Nadu, Maharashtra, Gujarat, UP/NCR and Andhra Pradesh. Free to read in full.',
  metaTitle: 'India AI Infrastructure 2026–2035: Data Centres, GPUs & Industrial AI',
  schemaType: 'Report',
  focusKeyword: 'India AI infrastructure',
  metaDescription: 'How India will build AI infrastructure through 2035 — data-centre capacity, GPU supply, power demand, and where manufacturers should deploy industrial AI first. Free executive summary.'
}
}, {
  slug: 'india-fab-ecosystem',
  title: 'Who Really Benefits from India’s Fab Ecosystem?',
  subtitle: 'The Hidden Industrial Transformation Behind India’s Semiconductor Mission',
  domain: 'Semiconductor Ecosystems',
  edition: 'Edition 01 · v1.0',
  published: '2026-05-20',
  publishedLabel: 'May 2026',
  readingTime: '24 min read',
  status: 'published',
  summary: 'India’s semiconductor push is usually told as a story about chips. It is better understood as a story about land, water, power, packaging and people — and about who captures the value when a state decides to manufacture its way up the technology stack.',
  accent: '#F5B544',
  access: 'paid',
  price: 4900,
  currency: 'INR',
  hasPdf: true,
  hasDeck: false,
  pages: 28,
  cover: 'https://library.techadyant.com/covers/india-fab-ecosystem.webp',
  previewObject: 'https://library.techadyant.com/free%20reports/india-fab-ecosystem-free.pdf',
  previewPages: 12,
  hasData: false,
  priceWithData: undefined,
  dataFilename: undefined,
  keywords: ['India Semiconductor Mission', 'semiconductor fabs in India', 'India chip manufacturing', 'Dholera semiconductor fab', 'Tata Electronics fab', 'Micron Sanand', 'OSAT India', 'ATMP India', 'semiconductor investment India', 'India fab ecosystem'],
  faq: [{
  a: 'Under the India Semiconductor Mission, approved projects include Tata Electronics\' wafer fab at Dholera (Gujarat) and a cluster of OSAT/ATMP assembly-and-test plants — Micron and CG Power at Sanand, Kaynes in Gujarat, and Tata\'s unit in Assam. Most approved capacity is packaging and mature-node manufacturing, not leading-edge logic.',
  q: 'How many semiconductor fabs are being built in India?'
}, {
  a: 'The India Semiconductor Mission (ISM) is the Government of India\'s incentive programme for semiconductor and display manufacturing, with approved projects worth about ₹1.6 lakh crore spanning wafer fabs, OSAT/ATMP plants and compound-semiconductor units.',
  q: 'What is the India Semiconductor Mission?'
}, {
  a: 'The report argues the biggest near-term value flows to land, construction, power, water and industrial-gas suppliers, equipment installers, packaging players and the states hosting the sites — not only the chipmakers. It maps this hidden industrial transformation layer by layer.',
  q: 'Who benefits from India\'s fab ecosystem?'
}],
  sources: [],
  dateModified: '2026-07-02',
  seo: {
  entities: ['India Semiconductor Mission', 'Tata Electronics', 'Micron', 'Dholera', 'Sanand', 'OSAT'],
  aiSummary: 'Maps who actually captures value from India\'s semiconductor mission: the fab and OSAT projects approved under ISM (about ₹1.6 lakh crore), and the land, water, power, industrial-gas, construction and packaging layers around them where much of the near-term value settles.',
  metaTitle: 'India\'s Semiconductor Fab Ecosystem: Who Really Benefits?',
  schemaType: 'Report',
  focusKeyword: 'India semiconductor fab ecosystem',
  metaDescription: 'India\'s ₹1.6 lakh crore semiconductor mission is a story about land, water, power, packaging and people — and who captures the value when a state manufactures its way up the technology stack.'
}
}];

export function formatPrice(r: ReportMeta): string {
  if (r.access === 'free') return 'Free';
  if (!r.price) return '';
  return `₹${r.price.toLocaleString('en-IN')}`;
}

export function getReport(slug: string): ReportMeta | undefined {
  return reports.find((r) => r.slug === slug);
}
