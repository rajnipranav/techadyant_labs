/** Research video registry (YouTube @techadyantlabs).
 *  Publishing a new video = add one entry here + a self-hosted poster in public/video/.
 *  Pages call videosFor(type, slug) and render <ResearchVideo /> with videoLd() JSON-LD.
 *  The channel intro still lives in ./introVideo.ts (home page). */
import { YOUTUBE_CHANNEL } from './introVideo';

export { YOUTUBE_CHANNEL };

export type VideoPlacementType = 'atlas' | 'dependencies' | 'report' | 'corridor' | 'pillar' | 'home' | 'signals';

export type ResearchVideoEntry = {
  id: string;
  slug: string;
  title: string;
  description: string;
  /** Extra terms site search should find this video by. */
  keywords?: string[];
  localThumb: string;
  /** Frame grab shown on the home page card. Without it the card is text only. */
  homeThumb?: string;
  uploadDate: string;
  duration: string; // ISO 8601
  durationSec: number;
  durationLabel: string;
  chapters: { t: number; label: string }[];
  takeaways: string[];
  placements: { type: VideoPlacementType; slug: string; href?: string; heading?: string; note?: string; related?: { label: string; href: string } }[];
};

const SITE = 'https://labs.techadyant.com';

export const VIDEOS: ResearchVideoEntry[] = [
  {
    id: 'TYWId8h_zI0',
    slug: '10-technologies-india-cannot-afford-to-depend-on',
    title: '10 Technologies India Cannot Afford to Depend on Others For',
    description:
      'India is building capabilities across semiconductors, aerospace, energy, quantum, defence and advanced manufacturing, but building a system is not the same as controlling every critical technology inside it. Ten technology layers, from chip-making tools and rare-earth magnets to aero engines, sonar and machine tools, tested against the evidence.',
    localThumb: '/video/10-technologies-india-cannot-afford-to-depend-on.jpg',
    uploadDate: '2026-11-24',
    duration: 'PT16M5S',
    durationSec: 965,
    durationLabel: '16 min',
    chapters: [
      { t: 0, label: 'Opening and the claim' },
      { t: 61, label: 'Exhibit A: Chip-making tools' },
      { t: 140, label: 'Exhibit B: Rare-earth magnets' },
      { t: 223, label: 'Exhibit C: Aero engines' },
      { t: 319, label: 'Exhibit D: Infrared detectors' },
      { t: 387, label: 'Exhibit E: Quantum technologies' },
      { t: 451, label: 'Exhibit F: Laser weapons' },
      { t: 515, label: 'Exhibit G: Propulsion' },
      { t: 592, label: 'Exhibit H: Battery cells' },
      { t: 654, label: 'Exhibit I: Sonar' },
      { t: 723, label: 'Exhibit J: Machine tools' },
      { t: 810, label: 'Evidence that does not fit' },
      { t: 864, label: 'Our read' },
      { t: 896, label: 'What would change the verdict' },
      { t: 919, label: 'Back to the opening question' },
      { t: 941, label: 'Close' },
    ],
    takeaways: [
      'Ten technology layers where India’s capability, manufacturing depth, qualification capacity and design authority are uneven: chip-making tools, rare-earth magnets, aero engines, infrared detectors, quantum, laser weapons, propulsion, battery cells, sonar and machine tools.',
      'The distinction that matters is between research, prototypes, testing, manufacturing, qualification, scale and control of the underlying supply chain.',
      'The argument is not that India has no capability; it is that building a system is not the same as controlling every technology inside it.',
      'The free report and a companion Excel data workbook carry the full evidence behind each layer.'
    ],
    placements: [
      {
        type: 'report',
        slug: '10-technologies-india-cannot-afford-to-depend-on',
        heading: '10 Technologies India Cannot Afford to Depend on Others For',
        note: 'The full 74-page report behind the video, free to read, with a companion Excel data workbook.',
        related: {
          label: 'Read: 10 Technologies India Cannot Afford to Depend on Others For',
          href: '/reports/10-technologies-india-cannot-afford-to-depend-on/'
        }
      }
    ],
  },
  {
    id: 'OVhdiEwsLCY',
    slug: 'india-semiconductor-reality-check-2026',
    title: 'India Makes Chips Now. So Why Are the Wafers Still Imported?',
    description:
      'India’s semiconductor push in 2026: four new chip plants are running, but every wafer inside them is still made abroad. What a fab does versus a packaging plant, what India imports, why the rules put packaging first, China’s leverage, and when India’s own wafers arrive.',
    localThumb: '/video/india-semiconductor-reality-check-2026.jpg',
    uploadDate: '2026-11-05',
    duration: 'PT12M25S',
    durationSec: 745,
    durationLabel: '12 min',
    chapters: [],
    takeaways: [
      'Four new chip plants began commercial or pilot production in 2026, starting with Sanand in February. All of them assemble, test and package chips; none of them makes wafers, so the silicon inside is imported.',
      'India imported $23.4 billion of integrated circuits in 2024, almost double the $12.4 billion of 2021. About 45% came from China.',
      'The mission paid half the project cost for fabs and half the capital cost for packaging plants. Packaging is cheaper and faster, so it came first by design.',
      'Techadyant estimate: the first Indian fab wafers arrive in 2028 at the earliest (90 nm); imports of chips for cars and defence ease from 2029–31; phone-class processors stay imported this decade.',
    ],
    placements: [
      { type: 'dependencies', slug: 'semiconductors', heading: 'Four plants running, no wafers', note: 'Why India’s 2026 chip plants package imported silicon, and when the wafer gap closes.', related: { label: 'Read: Who Really Benefits from India’s Fab Ecosystem?', href: '/reports/india-fab-ecosystem/' } },
      { type: 'report', slug: 'india-fab-ecosystem', related: { label: 'See India’s semiconductor import dependency', href: '/dependencies/sectors/semiconductors/' } },
      { type: 'report', slug: 'semicon-2-0-opportunity-map', related: { label: 'See India’s semiconductor import dependency', href: '/dependencies/sectors/semiconductors/' } },
      { type: 'report', slug: 'dholera-semiconductor-supplier-ecosystem', related: { label: 'See India’s semiconductor import dependency', href: '/dependencies/sectors/semiconductors/' } },
    ],
  },
  {
    id: '6DgYQdDoHIg',
    slug: 'india-drone-ambition-chinese-parts',
    title: 'India’s Drone Ambition vs. The Reality of Chinese Parts',
    description:
      'India banned imports of finished drones in 2022, yet Indian drones still fly on Chinese parts. Which parts, why the ban missed them, what the rules and money say, and when each class of drone can break free.',
    localThumb: '/video/india-drone-import-ban.jpg',
    uploadDate: '2026-11-03',
    duration: 'PT10M10S',
    durationSec: 610,
    durationLabel: '10 min',
    chapters: [],
    takeaways: [
      'The February 2022 ban stopped finished drones and kits, not parts. Drone parts are still free to import, and a drone assembled from them counts as Indian.',
      'Across all uses, China supplies 91% of India’s lithium-ion cell imports, 56% of small electric motors and 38% of cameras (UN Comtrade, 2024).',
      'The only official figure: 39% of flight controllers in small drones come from China, based on data the makers reported themselves.',
      'Techadyant estimate: military small drones break free around 2028–30, farm and enterprise drones around 2030–33, consumer and FPV drones in the mid-2030s or never. The deciding factor is who forces the change, and today only the military buyer does.',
    ],
    placements: [
      { type: 'atlas', slug: 'drones-uas', heading: 'Why India’s drones still fly on Chinese parts', note: 'The parts, the loophole, the rules, the money, and when each class of drone can break free.', related: { label: 'See where India’s import dependence concentrates', href: '/dependencies/' } },
      { type: 'dependencies', slug: 'hub', related: { label: 'Explore the Drone & UAS Atlas', href: '/research/drones-uas/' } },
    ],
  },
  {
    id: 'lCTpsbZv3u8',
    slug: 'what-it-takes-for-india-to-build-grid-scale-batter',
    title: 'What It Takes for India to Build Grid-Scale Batteries (The Cell Supply Chain)',
    description:
      'India is planning energy storage at a scale that can reshape its power system. But a self-reliant battery industry goes beyond factory announcements. The real milestone is producing high-yield, reliable cells from materials India can refine and control.  A battery pack assembled in India is not necessarily a cell manufactured locally. And a domesti...',
    localThumb: '/video/what-it-takes-for-india-to-build-grid-scale-batter.jpg',
    uploadDate: '2026-11-14',
    duration: 'PT11M19S',
    durationSec: 679,
    durationLabel: '11 min',
    chapters: [],
    takeaways: [
      'Why grid storage is becoming an industrial requirement: planning projections of 208 GWh by 2030 and 236 GWh by 2031–32 (projections, not installed capacity)',
      'How a lithium-ion cell works: cathode, anode, separator, electrolyte, and why LFP and NMC need different materials',
      'Cell, module, pack: why pack assembly does not prove local cell manufacturing',
      'The ACC PLI scheme: a 50 GWh target, 40 GWh awarded across four domestic manufacturers, and about 1 to 1.4 GWh installed as of 2026'
    ],
        placements: [
      { type: 'report', slug: 'india-grid-scale-bess-supply-chain-2026-2035', related: { label: 'Read: India Grid-Scale BESS Supply Chain', href: '/reports/india-grid-scale-bess-supply-chain-2026-2035/' } }
    ],
  },
  {
    id: 'WC2-EEncBfk',
    slug: 'why-india-has-zero-rare-earth-magnets',
    title: 'Why India Has Zero Rare Earth Magnets (And Can It Fix This by 2035?)',
    description:
      "India holds one of the world's largest rare-earth resource bases (13.15 million tonnes of monazite), yet its commercial production of sintered neodymium (NdFeB) magnets is effectively zero. In this deep-dive data breakdown, Techadyant Labs maps out India’s entire rare-earth value chain, the ₹7,280 crore manufacturing scheme, and the 3 scenarios determining whether India can close the magnet gap by 2035.",
    localThumb: '/video/why-india-has-zero-rare-earth-magnets.jpg',
    uploadDate: '2026-11-09',
    duration: 'PT16M35S',
    durationSec: 995,
    durationLabel: '17 min',
    chapters: [],
    takeaways: [
      'India holds 13.15 million tonnes of monazite resources (7.23 Mt REO), yet commercial production of sintered neodymium (NdFeB) magnets remains effectively zero.',
      'The primary bottleneck sits at midstream chemical separation and metallisation, not mining — monazite\'s thorium content has kept raw mineral processing under atomic energy oversight.',
      'Following Chinese export controls on heavy rare earths (dysprosium and terbium), automakers faced critical coercivity additive shortages across motor programs.',
      'The ₹7,280 crore rare-earth scheme targets domestic magnet lines, but near-term independence requires priority investment into NABL qualification labs and toll-refining partnerships through 2030.'
    ],
    placements: [
      {
        type: 'report',
        slug: 'closing-the-magnet-gap-india-rare-earth-ecosystem-2026-2035',
        heading: 'Why India Has Zero Rare Earth Magnets',
        note: 'The 8-stage value chain from beach sand monazite to sintered NdFeB motor magnets.',
        related: {
          label: 'Read: Closing the Magnet Gap: India’s Rare Earth Ecosystem 2026–2035',
          href: '/reports/closing-the-magnet-gap-india-rare-earth-ecosystem-2026-2035/'
        }
      }
    ],
  },
  {
    id: 'LQpv_2Sr2Go',
    slug: 'what-will-india-s-first-chip-factory-actually-powe',
    title: 'What Will India’s First Chip Factory Actually Power?',
    description:
      "India's first commercial chip factory is being built by Tata Electronics at Dholera, Gujarat. But what will its chips actually power: electric cars, solar plants, data centres, missiles, or your phone?  In this video we follow the chips out of the factory and into the products. Dholera is a mature-node wafer fab, and its payoff arrives in three ste...",
    localThumb: '/video/what-will-india-s-first-chip-factory-actually-powe.jpg',
    uploadDate: '2026-11-13',
    duration: 'PT10M4S',
    durationSec: 604,
    durationLabel: '10 min',
    chapters: [],
    takeaways: [
      'What a wafer fab, a foundry and a process node actually are (and why 300 mm and 28 nm are not the same thing)',
      "When Dholera's first commercial chips are expected (around mid-2028, starting at 90 nm)",
      'The four chip families Tata has named: PMIC, microcontrollers, display drivers and high-performance computing logic',
      'How they feed cars and EVs, solar and storage, AI data centres, telecom, factories and defence'
    ],
        placements: [
      { type: 'corridor', slug: 'dholera-sir', href: '/corridors/delhi-mumbai/dholera-sir/', heading: 'What will India’s first chip factory actually power?', note: 'The chips Dholera will make, the industries that can use them first, and what the node still lacks.' },
      { type: 'report', slug: 'dholera-semiconductor-supplier-ecosystem', related: { label: 'Read: Dholera Semiconductor Supplier Ecosystem', href: '/reports/dholera-semiconductor-supplier-ecosystem/' } }
    ],
  },
  {
    id: 'OBu9zCHVyBc',
    slug: 'dholera-in-2026-what-s-actually-built-vs-what-s-st',
    title: 'Dholera in 2026: What’s Actually Built vs What’s Still Just a Plan',
    description:
      "You can now drive from Ahmedabad to Dholera in under an hour. You cannot fly there yet. That gap is the whole story of Dholera.  This is a reality check, as of November 2026, on India's planned chip capital. We sorted every big promise into three piles: running today, rising from the ground, or still only paper.  THE VERDICTS • Semiconductor fab (T...",
    localThumb: '/video/dholera-in-2026-what-s-actually-built-vs-what-s-st.jpg',
    uploadDate: '2026-11-13',
    duration: 'PT13M13S',
    durationSec: 793,
    durationLabel: '13 min',
    chapters: [],
    takeaways: [
      'Semiconductor fab (Tata Electronics): rising, fast and real, but not running. Claims that Dholera is already making chips are false.',
      'Dholera International Airport: rising, late and unproven. Sixteen years from first study to a promised opening, with no flights yet.',
      'Ahmedabad–Dholera expressway: running (inaugurated 31 March 2026).',
      'Western Dedicated Freight Corridor: complete, but it passes near Sanand, not through Dholera.'
    ],
    placements: [
      { type: 'corridor', slug: 'dholera-sir', href: '/corridors/delhi-mumbai/dholera-sir/', heading: 'Dholera in 2026: what is built, and what is still a plan', note: 'The roads, power, water and fab at Dholera SIR, checked against what is actually running.' },
    ],
  },
  {
    id: 'TfOUf9oFLvI',
    slug: 'india-s-pli-scheme-1-97-lakh-crore-promised-what-w',
    title: "India's PLI Scheme: ₹1.97 Lakh Crore Promised, What Was Delivered?",
    description:
      "Did India's Production Linked Incentive (PLI) scheme work? We compared official targets with what ministries actually reported, sector by sector: electronics, pharmaceuticals, autos and drones, and textiles.  📌 QUICK ANSWER India's PLI scheme, approved in April 2020, offers about ₹1.97 lakh crore (roughly $26 billion) across 14 sectors as cash ince...",
    localThumb: '/video/india-s-pli-scheme-1-97-lakh-crore-promised-what-w.jpg',
    uploadDate: '2026-11-12',
    duration: 'PT13M1S',
    durationSec: 781,
    durationLabel: '13 min',
    chapters: [],
    takeaways: [
      'How a PLI works: a performance contract, not a subsidy cheque',
      "Why India's manufacturing stayed near 15% of national output for three decades",
      "Promised vs paid: why most of the money hasn't been disbursed",
      "Electronics: why smartphones became India's largest export, and how much value stays in India"
    ],
    placements: [
    ],
  },
  {
    id: 'khvO3aByxfs',
    slug: 'india-has-millions-of-engineers-why-can-t-its-fact',
    title: 'India Has Millions of Engineers. Why Can’t Its Factories Hire Them?',
    description:
      "India is building semiconductor fabs, electronics factories, battery plants and defence manufacturing facilities. But there is a problem: **India has millions of engineering graduates, yet its new factories are struggling to find the skilled workforce they need.**  Why can't India's factories hire India's own engineers?  In this Techadyant Labs bri...",
    localThumb: '/video/india-has-millions-of-engineers-why-can-t-its-fact.jpg',
    uploadDate: '2026-11-10',
    duration: 'PT12M49S',
    durationSec: 769,
    durationLabel: '13 min',
    chapters: [],
    takeaways: [
      'India is building semiconductor fabs, electronics factories, battery plants and defence manufacturing facilities. But there is a problem: **India has millions of engineering graduates, yet its new factories are struggling to find the skilled workforce they need.**',
      "In this Techadyant Labs briefing, we investigate India's manufacturing skills gap and the growing mismatch between engineering education and the practical skills required on modern industrial shop floors.",
      'India produces approximately 12.5 lakh engineering students annually. Yet graduates face unemployment and underemployment, while manufacturers struggle to recruit technicians, equipment engineers, process specialists and production-ready workers.',
      'This is not simply a shortage of engineers. It is a mismatch between what colleges teach and what factories actually need.'
    ],
    placements: [
    ],
  },
  {
    id: 'vDdDUcL3c08',
    slug: 'isro-hands-rocket-designs-to-private-companies-wha',
    title: 'ISRO Hands Rocket Designs to Private Companies: What Changes?',
    description:
      'ISRO is handing over its rocket designs, not just launch services, to Indian companies. This video explains what the ISRO technology transfer of the SSLV, PSLV and LVM3 means for factories, MSMEs, jobs and the cost of reaching orbit.  📌 QUICK ANSWER ISRO is transferring launch vehicle designs to Indian industry in stages. The Small Satellite Launch...',
    localThumb: '/video/isro-hands-rocket-designs-to-private-companies-wha.jpg',
    uploadDate: '2026-11-10',
    duration: 'PT11M13S',
    durationSec: 673,
    durationLabel: '11 min',
    chapters: [],
    takeaways: [
      'What a "technology transfer" actually contains (drawings, process documents, qualification test data, tooling, hands-on training)',
      'Why the SSLV, PSLV and LVM3 are being opened up now',
      'How the shift from contractor to design owner changes responsibility, profit and risk',
      'How the supplier pyramid and MSME clusters (Coimbatore, Ambarnath, Bengaluru) benefit'
    ],
    placements: [
      { type: 'atlas', slug: 'space', heading: 'ISRO hands rocket designs to private companies', note: 'What a technology transfer of the SSLV, PSLV and LVM3 contains, and how the supplier pyramid and MSME clusters benefit.' },
    ],
  },
  {
    id: 'fimU1mYpfu4',
    slug: 'techadyantlabs-intro',
    title: 'Techadyant Labs: Independent Intelligence on India’s Industrial Transformation',
    description:
      'A three-minute introduction to Techadyant Labs — the ten industrial pillars we track, the six surfaces that deliver our work, and a short tour of the platform.',
    localThumb: '/video/techadyantlabs-intro.jpg',
    uploadDate: '2026-10-27',
    duration: 'PT3M10S',
    durationSec: 190,
    durationLabel: '3 min',
    chapters: [
      { t: 0, label: 'Welcome to Techadyant Labs' },
      { t: 64, label: 'The ten industrial pillars' },
      { t: 83, label: 'Six surfaces, including Sanket' },
      { t: 99, label: 'Platform tour: the Atlas' },
      { t: 120, label: 'Dependencies' },
      { t: 130, label: 'Corridors' },
      { t: 139, label: 'Signals' },
      { t: 149, label: 'Reports' },
      { t: 164, label: 'Commissioned research' },
    ],
    takeaways: [
      'A three-minute guide to Techadyant Labs: independent strategic intelligence on India’s industrial transformation.',
      'Ten industrial pillars tracked across high-reliability systems, semiconductors, critical minerals and infrastructure.',
      'Six analytical surfaces: Reports, Corridors, Dependencies, Signals, the Atlas, and Sanket.',
      'Explore the research platform, methodologies and free open workbooks.'
    ],
    placements: [
      {
        type: 'home',
        slug: 'home',
        related: {
          label: 'Explore the Atlas',
          href: '/research/'
        }
      }
    ],
  },
  {
    id: 'QE4vPGbRnD8',
    slug: 'indias-quantum-industry-players-and-opportunities',
    title: "India's Quantum Industry: Players and Opportunities",
    description:
      "India's quantum technology ecosystem is moving from mission announcements to processors, quantum-secure communication, sensing instruments and enabling components. This documentary maps the companies, products, infrastructure and commercialisation gaps shaping the industry.",
    localThumb: '/video/indias-quantum-industry-players-and-opportunities.jpg',
    uploadDate: '2026-11-17',
    duration: 'PT24M2S',
    durationSec: 1442,
    durationLabel: '24 min',
    chapters: [],
    takeaways: [
      "The ecosystem is moving from mission announcements to processors, quantum-secure communication, sensing instruments and enabling components.",
      "The video separates commercial offers, laboratory prototypes, field demonstrations and future ambitions.",
      "NITI Aayog’s economic-value estimate is presented as modelled value added, not sector revenue.",
      "Companies and products covered include QpiAI (Kaveri), QNu Labs (QShield), C-DOT quantum products and the Quantum Diamond Microscope.",
    ],
    placements: [
      { type: 'report', slug: 'beyond-quantum-computing', related: { label: 'Read: Beyond Quantum Computing', href: '/reports/beyond-quantum-computing/' } },
      { type: 'report', slug: 'quantum-supply-chain', related: { label: 'Read: The Hidden Supply Chain of Quantum Computing', href: '/reports/quantum-supply-chain/' } },
    ],
  },
  {
    id: 'RolCfmbvO5w',
    slug: 'indian-army-drones-who-flies-what',
    title: "Indian Army Drones: Who flies What?",
    description:
      "Two years ago the Indian Army had a few hundred drones; its chief now says it has more than 50,000. This video climbs the Army from the single soldier to Army Aviation and explains which unit flies which drone, and what the Army has said it wants to buy next.",
    localThumb: '/video/indian-army-drones-who-flies-what.jpg',
    uploadDate: '2026-11-15',
    duration: 'PT10M33S',
    durationSec: 633,
    durationLabel: '11 min',
    chapters: [
      { t: 0, label: "Cold open" },
      { t: 22, label: "Intro" },
      { t: 45, label: "The ladder" },
      { t: 68, label: "Rung 1: The soldier" },
      { t: 110, label: "Rung 2: Infantry" },
      { t: 166, label: "Bhairav and Rudra" },
      { t: 204, label: "Rung 3: Artillery" },
      { t: 269, label: "Rung 4: Army Aviation" },
      { t: 339, label: "Support: Logistics" },
      { t: 378, label: "Support: Counter-drone" },
      { t: 429, label: "Behind the units" },
      { t: 459, label: "What comes next" },
      { t: 592, label: "Close" },
    ],
    takeaways: [
      "Two years ago the Army had a few hundred drones; its chief now says it has more than 50,000.",
      "The video climbs the Army from the single soldier to Army Aviation and explains which unit flies which drone: Ashni platoons, Bhairav battalions, Divyastra batteries, Shaktibaan regiments and Baaz battalions, plus logistics and counter-drone units.",
      "It ends with what the Army has said it wants to buy next.",
    ],
    placements: [
      { type: 'atlas', slug: 'drones-uas', heading: 'Indian Army drones: who flies what', note: 'The Army’s drone ladder, from the single soldier to Army Aviation, and what it plans to buy next.', related: { label: 'Read: India’s Unmanned Warfare Transformation', href: '/reports/indias-unmanned-warfare-transformation/' } },
      { type: 'report', slug: 'indias-unmanned-warfare-transformation', related: { label: 'Explore the Drone & UAS Atlas', href: '/research/drones-uas/' } },
    ],
  },
  {
    id: 'r4lzFtJuTss',
    slug: 'can-india-break-its-dependence-on-imported-rare-earth-magnets',
    title: "Can India Break Its Dependence on Imported Rare Earth Magnets?",
    description:
      "India sits on over 13 million tonnes of monazite sand, yet in FY25 it imported over 53,000 tonnes of permanent magnets, nearly 93% from China. This investigation follows one grain of sand from the OSCOM dredge at Chhatrapur through eight processing stages to a finished sintered NdFeB magnet.",
    localThumb: '/video/can-india-break-its-dependence-on-imported-rare-earth-magnets.jpg',
    uploadDate: '2026-11-24',
    duration: 'PT6M56S',
    durationSec: 416,
    durationLabel: '7 min',
    chapters: [
      { t: 0, label: "The Contradiction: more magnets, same bill" },
      { t: 54, label: "The Beach: OSCOM at Chhatrapur" },
      { t: 83, label: "The Chain: eight rungs" },
      { t: 93, label: "Mineral Extraction" },
      { t: 115, label: "The Thorium Gate" },
      { t: 127, label: "The plant India switched off" },
      { t: 154, label: "Chemical Cracking: OSCOM" },
      { t: 171, label: "Oxide Separation: the Aluva bottleneck" },
      { t: 213, label: "The Missing Midstream" },
      { t: 238, label: "The Scale Gap: the oxide arithmetic" },
      { t: 291, label: "Emerging Capacity" },
      { t: 313, label: "Our read: where we could be wrong" },
      { t: 363, label: "The Verdict: the ladder" },
      { t: 395, label: "Close and sources" },
    ],
    takeaways: [
      "India holds over 13 million tonnes of monazite sand, roughly a quarter of it on an 18-kilometre coastal strip in Ganjam, Odisha, yet imported over 53,000 tonnes of permanent magnets in FY25, nearly 93% from China.",
      "The video traces eight physical stages from the OSCOM dredge at Chhatrapur to a sintered NdFeB magnet, including the Atomic Energy Act’s “Thorium Gate” and the chemical handoff to Aluva in Kerala.",
      "The ₹7,280 crore magnet scheme targets 6,000 tonnes of magnet capacity needing over 2,100 tonnes of NdPr oxide a year, while domestic separation targets just 450 tonnes.",
    ],
    placements: [
      { type: 'report', slug: 'closing-the-magnet-gap-india-rare-earth-ecosystem-2026-2035', related: { label: 'Read: Closing the Magnet Gap', href: '/reports/closing-the-magnet-gap-india-rare-earth-ecosystem-2026-2035/' } },
    ],
  },
  {
    id: 'xf0iToI8oFs',
    slug: 'indias-2047-paradox-why-high-growth-doesnt-mean-high-income',
    title: "India’s 2047 Paradox: Why High Growth Doesn't Mean High Income",
    description:
      "Is India on track to become a developed nation by 2047? The arithmetic of growth against the World Bank's high-income threshold, three scenarios, and the five hard constraints: research intensity, researcher density, electricity demand, manufacturing complexity and capital investment.",
    localThumb: '/video/indias-2047-paradox-why-high-growth-doesnt-mean-high-income.jpg',
    uploadDate: '2026-11-06',
    duration: 'PT14M13S',
    durationSec: 853,
    durationLabel: '14 min',
    chapters: [
      { t: 0, label: "The Arithmetic of a Developed India" },
      { t: 56, label: "Decoding the World Bank Income Thresholds" },
      { t: 209, label: "Three Scenarios for India's Future" },
      { t: 486, label: "The Five Hard Constraints to Development" },
      { t: 748, label: "Five Signals to Track India's Progress" },
    ],
    takeaways: [
      "India is the fourth-largest economy, but per-capita income is about $2,760 against the World Bank’s high-income threshold of about $18,854.",
      "Five hard constraints stand between India and developed status by 2047: research intensity, researcher density, electricity demand, manufacturing complexity and capital investment.",
      "The video lays out three scenarios for India’s future and five signals to track progress.",
    ],
    placements: [
    ],
  },
  {
    id: '_u6-RPWL3mc',
    slug: 'can-india-build-its-own-singapore-at-great-nicobar',
    title: "Can India Build Its Own Singapore at Great Nicobar?",
    description:
      "Great Nicobar's proposed port sits about 40 nautical miles from the East-West shipping route, the government says. Does a good location make a port that ships will choose? We test the case for, the case against, and what evidence could settle it. Status as of 24 November 2026.",
    localThumb: '/video/can-india-build-its-own-singapore-at-great-nicobar.jpg',
    uploadDate: '2026-11-27',
    duration: 'PT11M41S',
    durationSec: 701,
    durationLabel: '12 min',
    chapters: [
      { t: 0, label: "The Strategic Ambition of Great Nicobar" },
      { t: 52, label: "The Blueprint for a Massive Island Project" },
      { t: 191, label: "Analyzing the Case for a Transshipment Hub" },
      { t: 304, label: "Skeptics and the Reality of Global Competition" },
      { t: 493, label: "Legal Challenges and Environmental Safeguards" },
    ],
    takeaways: [
      "The proposed port sits about 40 nautical miles from the East-West shipping route, the government says; the video tests whether a good location is enough for ships to choose a port.",
      "It sets out the case for a transshipment hub, the case against, and what evidence could settle it.",
      "Also covered: the blueprint for the island project, competition from Asian megaports, and the legal and environmental challenges. Status as of 24 November 2026.",
    ],
    placements: [
    ],
  },
  {
    id: 'scX4nERPcNY',
    slug: 'monthly-signals-review-november-2026',
    title: "30 Signals, One Pattern: Where India's Tech Strategy Is Really Heading",
    description:
      "We tracked 30 signals across four sectors (chips, critical minerals, grid storage and defence), scored each one as moved, partly or stuck, and found one pattern behind all four.",
    localThumb: '/video/monthly-signals-review-november-2026.jpg',
    uploadDate: '2026-11-27',
    duration: 'PT6M48S',
    durationSec: 408,
    durationLabel: '7 min',
    chapters: [
      { t: 0, label: 'Opener' },
      { t: 10, label: 'The Pattern' },
      { t: 30, label: 'Semiconductors' },
      { t: 97, label: 'Late signal: Chariot-1' },
      { t: 126, label: 'Critical Minerals' },
      { t: 214, label: 'Grid Storage' },
      { t: 258, label: 'Defence & Aerospace' },
      { t: 331, label: 'Our Read' },
      { t: 368, label: 'Watchlist' },
      { t: 386, label: 'Close' },
    ],
    takeaways: [
      "We tracked 30 signals across four sectors (chips, critical minerals, grid storage and defence) and scored each one as moved, partly or stuck.",
      "One pattern runs behind all four sectors; the video names it and shows the evidence.",
      "The hook: India signed over ₹53,000 crore of warship contracts in November and banned exporting used battery scrap, but only one of the two shows where its technology strategy is really heading.",
      "Every signal, with its source, is on the Signals page.",
    ],
    placements: [
      { type: 'signals', slug: 'monthly', heading: 'Monthly Signals Review', note: 'One film a month on the signals we tracked, scored as moved, partly or stuck, and the pattern behind them.' },
    ],
  },
  {
    id: 'GMkiPdkyEhQ',
    slug: 'what-really-happens-when-you-tap-send-india-internet',
    title: "What Really Happens When You Tap 'Send': India's Internet Explained",
    description:
      "How does India's internet actually work? When you tap play on a phone in India, the request can take three routes: through towers and exchanges in your city, across a subsea cable under the ocean, or, one day, up to a satellite. This video follows all three taps: what is built, what is being built, and what is still only a proposal.",
    localThumb: '/video/what-really-happens-when-you-tap-send-india-internet.jpg',
    uploadDate: '2026-12-02',
    duration: 'PT8M40S',
    durationSec: 520,
    durationLabel: '9 min',
    chapters: [
      { t: 0, label: 'One tap, three routes' },
      { t: 43, label: 'Tap one: from phone to tower' },
      { t: 85, label: 'Exchanges and the 82% local cache' },
      { t: 136, label: 'Tap two: the cable under the ocean' },
      { t: 149, label: 'Lit capacity vs real traffic' },
      { t: 169, label: 'Where cables land and why repairs take months' },
      { t: 204, label: 'New cables: SMW6 and the next landings' },
      { t: 241, label: 'The data centre gap' },
      { t: 262, label: 'Hyderabad vs Chennai builds' },
      { t: 290, label: 'The road ahead: need vs lit capacity' },
      { t: 320, label: 'Tap three: satellites for the last village' },
      { t: 348, label: 'Starlink, OneWeb and the Jio proposal' },
      { t: 437, label: "Jio's number vs subsea cables" },
      { t: 452, label: 'Our read: the three taps again' },
      { t: 482, label: 'Three signals to watch' },
    ],
    takeaways: [
      'A tap on a phone in India can take three routes: a domestic mobile network, exchange and cache; a subsea cable abroad; or, one day, a satellite.',
      'Internet Society Pulse finds about 82% of the top 1,000 domains it measured are reachable through domestic servers or caches.',
      "India's lit subsea capacity was about 309 terabits per second at the end of 2025, but landings cluster at Mumbai and Chennai, and the Takshashila Institution puts the average cable repair at 4 to 5 months.",
      "Jio's constellation of about 1,600 satellites is a proposal, not a launched system. India has about 1.79 GW of data centres operating and another 3.86 GW in the pipeline toward 2030 (Cushman & Wakefield, H1 2026).",
    ],
    placements: [
      { type: 'report', slug: 'india-ai-compute-corridor-economics', related: { label: 'Read: India AI Data Center & Compute Infrastructure 2026-2035', href: '/reports/india-ai-compute-corridor-economics/' } },
      { type: 'report', slug: 'india-ai-industrial-transition-2026-2035', related: { label: 'Read: India’s AI Industrial Transition', href: '/reports/india-ai-industrial-transition-2026-2035/' } },
    ],
  },
  {
    id: 'qr0nmHBZPu0',
    slug: 'india-sovereign-ai-stack-explained-vs-us-china',
    title: 'India’s Sovereign AI Stack Explained (vs US & China)',
    description:
      'Is India falling behind in the global AI race, or building something structurally different from Silicon Valley and Beijing? A systems breakdown of the IndiaAI Mission, the tokenizer tax on Indian languages, Sarvam AI and Soket AI Labs, and the physical bottlenecks of imported GPU silicon and data curation.',
    localThumb: '/video/india-sovereign-ai-stack-explained-vs-us-china.jpg',
    uploadDate: '2026-12-05',
    duration: 'PT11M21S',
    durationSec: 681,
    durationLabel: '11 min',
    chapters: [
      { t: 0, label: 'Intro' },
      { t: 41, label: 'Global Split' },
      { t: 128, label: 'The Bottleneck' },
      { t: 181, label: 'The Stack' },
      { t: 295, label: 'Voice Layer' },
      { t: 371, label: 'Document & Edge' },
      { t: 461, label: 'Head to Head' },
      { t: 539, label: 'Bottlenecks' },
      { t: 608, label: 'Our Read' },
    ],
    takeaways: [
      "India's sovereign AI stack aims to give local-language access while keeping national data inside the country.",
      'The IndiaAI Mission is a Rs 10,372 crore programme, built as a four-layer architecture rather than a single model.',
      'Western models penalise Indian languages through a hidden "tokenizer tax", which is why Sarvam AI and Soket AI Labs are building sparse Mixture-of-Experts models.',
      'The physical bottlenecks remain imported GPU silicon and data curation.',
    ],
    placements: [
      { type: 'report', slug: 'india-cloud-question', related: { label: 'Read: India’s Dependence on Foreign Hyperscalers and the Sovereign Cloud Challenge', href: '/reports/india-cloud-question/' } },
      { type: 'report', slug: 'india-ai-industrial-transition-2026-2035', related: { label: 'Read: India’s AI Industrial Transition', href: '/reports/india-ai-industrial-transition-2026-2035/' } },
    ],
  },
  {
    id: 'zSEKewpM3Rk',
    slug: 'india-ai-boom-needs-26-gw-can-the-grid-deliver',
    title: "India's AI Boom Needs 26 GW. Can the Grid Deliver?",
    description:
      "India's government says AI data centres could add 26.3 GW of load by 2031-32, almost double the March estimate. Can the grid and the cooling keep up? We follow one 120 kW rack from the substation to the heat, from Navi Mumbai's stalled grid link to the 45 C water limit in Delhi's heat.",
    localThumb: '/video/india-ai-boom-needs-26-gw-can-the-grid-deliver.jpg',
    uploadDate: '2026-12-15',
    duration: 'PT8M55S',
    durationSec: 535,
    durationLabel: '9 min',
    chapters: [
      { t: 0, label: "The 26.3 GW Question" },
      { t: 45, label: "The Map" },
      { t: 109, label: "Navi Mumbai Gate" },
      { t: 190, label: "Grid Shocks" },
      { t: 247, label: "Inside the Rack" },
      { t: 291, label: "Air Versus Water" },
      { t: 356, label: "India's Heat" },
      { t: 414, label: "Cluster Maths" },
      { t: 427, label: "Beyond Air" },
      { t: 444, label: "The Power Source" },
      { t: 472, label: "Our Read" },
      { t: 515, label: "Close" },
    ],
    takeaways: [
      "The Ministry of Power told the Rajya Sabha that AI data centres could add 26.3 GW of load by FY2031-32, almost double the March estimate.",
      "The same reply puts national peak demand at 289 GW in FY27, rising to about 388 GW in FY32.",
      "In Navi Mumbai, about 15 data centres are under development needing 4,000-5,000 MW, while the land for a 765 kV substation is stalled (Business India, citing the Maharashtra Energy Department).",
      "The video follows one 120 kW rack from the substation to the heat, down to the 45 C water limit in Delhi's summers.",
    ],
    placements: [
      { type: 'report', slug: 'india-ai-compute-corridor-economics', related: { label: 'Read: India AI Data Center & Compute Infrastructure 2026-2035', href: '/reports/india-ai-compute-corridor-economics/' } },
      { type: 'report', slug: 'india-ai-data-centre-cooling-2026-2035', related: { label: 'Read: India AI Data Centre Cooling 2026-2035', href: '/reports/india-ai-data-centre-cooling-2026-2035/' } },
    ],
  },
  {
    id: 'GE50Xrqec1k',
    slug: 'how-safe-is-your-money-when-your-data-leaks',
    title: 'How Safe Is Your Money When Your Data Leaks?',
    description:
      'When a bank says customer data may be circulating online, what is actually at risk: your information, your money, or your access to it? Part 1 follows one October 2026 disclosure and the system behind it: the phone-to-switch journey of a UPI payment, the platform under the platform, and the doors an attacker can try.',
    localThumb: '/video/how-safe-is-your-money-when-your-data-leaks.jpg',
    uploadDate: '2026-12-12',
    duration: 'PT18M7S',
    durationSec: 1087,
    durationLabel: '18 min',
    chapters: [
      { t: 0, label: "The call" },
      { t: 34, label: "How safe is your money? Three alerts, one bank" },
      { t: 139, label: "The File: what the bank actually said" },
      { t: 333, label: "The Switch: when UPI stalls" },
      { t: 437, label: "The Platform" },
      { t: 602, label: "The Descent: one payment, all the way down" },
      { t: 678, label: "The Doors: how an attacker gets in" },
      { t: 1025, label: "Our read" },
    ],
    takeaways: [
      "The video keeps three cases apart and never connects them: the 2026 SBI customer-data disclosure, the 2024 C-Edge vendor outage and the 2016 Hitachi Payment Services case.",
      "Nothing in it claims deposits were stolen. Every claim on screen is labelled CONFIRMED, INTERPRETATION or OUR VIEW.",
      "If a caller knows your details, that is not proof they are your bank. Hang up and call back on the number printed on your card.",
    ],
    placements: [],
  },
  {
    id: 'tgRcHRFqo54',
    slug: 'indian-it-grew-6-hired-2-where-did-the-money-go',
    title: 'Indian IT Grew 6% and Hired 2%. Where Did the Money Go?',
    description:
      "In the year ending March 2026, India's tech outsourcing industry generated $315 billion, growing 6.1%. Yet it added just 2.3% more staff, and its largest vendor, TCS, finished the year with about 23,000 fewer employees. We follow one $50 million-a-year IT contract through the four possible endings reshaping global enterprise services.",
    localThumb: '/video/indian-it-grew-6-hired-2-where-did-the-money-go.jpg',
    uploadDate: '2026-12-09',
    duration: 'PT7M14S',
    durationSec: 434,
    durationLabel: '7 min',
    chapters: [
      { t: 0, label: "Intro" },
      { t: 33, label: "The old bill" },
      { t: 80, label: "The break" },
      { t: 133, label: "What buyers want" },
      { t: 182, label: "Four endings" },
      { t: 279, label: "The fourth ending" },
      { t: 327, label: "Washington" },
      { t: 364, label: "Our read" },
      { t: 393, label: "Signals to watch" },
      { t: 414, label: "Close" },
    ],
    takeaways: [
      "India's tech outsourcing industry earned $315 billion in FY26, up 6.1%, but net headcount rose only 2.3% (Nasscom).",
      "AI agents are breaking the old formula of headcount multiplied by hours, so the question is who captures the saving: the vendor, the buyer, both, or neither.",
      "The fourth ending is the client bypassing vendors and building its own centre in India. India already has 2,117 such centres, about 506 run by Forbes Global 2000 firms (Zinnov-Nasscom, 2026).",
    ],
    placements: [],
  },
  {
    id: 'g0dHCUlNqoM',
    slug: 'ros-2-lyrical-luth-5-upgrades-for-indias-robotics-industry',
    title: "ROS 2 Lyrical Luth: 5 Upgrades for India's Robotics Industry",
    description:
      "One camera frame. 14.7 MB of point cloud data. And potentially 61% lower latency, without faster hardware. We examine the five major upgrades in the 12th ROS 2 release and what India's robotics developers should know before upgrading.",
    localThumb: '/video/ros-2-lyrical-luth-5-upgrades-for-indias-robotics-industry.jpg',
    uploadDate: '2026-12-26',
    duration: 'PT6M26S',
    durationSec: 386,
    durationLabel: '6 min',
    chapters: [],
    takeaways: [
      "ROS 2 Lyrical Luth, released on 22 May 2026, is the 12th ROS 2 release, with Fast DDS as the default middleware and long-term support until May 2031.",
      "Zero-copy GPU messages are the headline upgrade: a Stereolabs benchmark reports up to 61% lower latency for a 14.7 MB point cloud, but the gain depends on compatible NVIDIA GPU hardware.",
      "The new Events CBG executor reportedly cuts CPU usage by 10 to 15%, and rclpy, parameters and ROS Bag 2 all get practical upgrades.",
      "The open question for Indian robotics developers: can they upgrade their software foundations without deepening dependence on imported computing hardware?",
    ],
    placements: [],
  },
  {
    id: 'TEU6CrQCit0',
    slug: 'indias-counter-drone-defence-why-one-dome-wont-work',
    title: "India's Counter-Drone Defence: Why One Dome Won't Work",
    description:
      "India's counter-drone defence faces a challenge that cannot be solved with one giant anti-drone dome. The Western and Eastern borders present two fundamentally different drone warfare environments, and India needs a tailored defence architecture for both.",
    localThumb: '/video/indias-counter-drone-defence-why-one-dome-wont-work.jpg',
    uploadDate: '2026-12-25',
    duration: 'PT7M13S',
    durationSec: 433,
    durationLabel: '7 min',
    chapters: [],
    takeaways: [
      "The Western border faces low-cost drone threats such as small quadcopters and smuggling flights, while the Eastern border faces high-altitude terrain, radar blind spots and fibre-optic-controlled drones.",
      "Three critical gaps: detecting and intercepting autonomous and fibre-optic-controlled drones, persistent surveillance over mountains, and the cost asymmetry between cheap drones and expensive missiles.",
      "The video sets out a five-layer architecture: command and sensor fusion, multi-sensor detection, tracking and identification, electronic warfare and soft-kill, and hard-kill options including interceptor drones and directed energy.",
      "Its central argument is two tailored border-defence architectures, connected through an intelligent national command network.",
    ],
    placements: [
      { type: 'report', slug: 'india-counter-uas-market-2026-2035', related: { label: 'Read: India Counter-UAS Market 2026-2035', href: '/reports/india-counter-uas-market-2026-2035/' } },
    ],
  },
  {
    id: 'RpJ6EwXncUQ',
    slug: 'why-indias-ai-data-centers-spark-water-and-power-clashes',
    title: "Why India's AI Data Centers Spark Water & Power Clashes",
    description:
      "India wants to become a global AI infrastructure powerhouse, but where will the water and electricity come from? In Thane, Navi Mumbai and Visakhapatnam, AI data centres are creating friction with local communities over freshwater, backup diesel generators and electricity demand.",
    localThumb: '/video/why-indias-ai-data-centers-spark-water-and-power-clashes.jpg',
    uploadDate: '2026-12-22',
    duration: 'PT9M31S',
    durationSec: 571,
    durationLabel: '10 min',
    chapters: [
      { t: 0, label: "Thane & Visakhapatnam: The Protests" },
      { t: 54, label: "Thane & Navi Mumbai: Water, Noise & ESMA Priority" },
      { t: 142, label: "Visakhapatnam & Inland Cluster Blind Spots" },
      { t: 198, label: "The Physics Trap: Water vs Power Seesaw" },
      { t: 249, label: "Auditing Four Mitigation Plans" },
      { t: 389, label: "Five Scenarios for India (2027-2032)" },
      { t: 435, label: "Our Read & Three Non-Negotiable Rules" },
    ],
    takeaways: [
      "A single proposed 422 MW data centre in Thane raises the question of whether India's AI ambitions can coexist with the everyday needs of the neighbourhoods around it.",
      "The physics trap: reducing a data centre's water consumption can increase its electricity demand, which is why cooling architecture matters.",
      "The video audits four mitigation plans (Water Usage Effectiveness, Polavaram water infrastructure, solar power and Small Modular Reactors) and sets out five scenarios for 2027-2032.",
      "India has about 18% of the world's population but only around 4% of its renewable freshwater.",
    ],
    placements: [
      { type: 'report', slug: 'india-ai-data-centre-cooling-2026-2035', related: { label: 'Read: India AI Data Centre Cooling 2026-2035', href: '/reports/india-ai-data-centre-cooling-2026-2035/' } },
          { type: 'report', slug: 'india-ai-compute-corridor-economics', related: { label: 'Read: India AI Data Center & Compute Infrastructure 2026-2035', href: '/reports/india-ai-compute-corridor-economics/' } },
    ],
  },
  {
    id: 'As8FSvXdfGU',
    slug: 'india-eu-free-trade-deal-explained-5-myths-busted',
    title: "India-EU Free Trade Deal Explained: 5 Myths Busted | Who Really Wins?",
    description:
      "India has signed a landmark Free Trade Agreement with the European Union after nearly two decades of negotiations. We fact-check five popular beliefs about the deal: European cars, duty-free access, farmers, defence and the choice between Europe and America.",
    localThumb: '/video/india-eu-free-trade-deal-explained-5-myths-busted.jpg',
    uploadDate: '2026-12-20',
    duration: 'PT8M45S',
    durationSec: 525,
    durationLabel: '9 min',
    chapters: [],
    takeaways: [
      "Car import duties are set to fall, but quotas and phased implementation make the market opening more controlled than headlines suggest.",
      "More than 99% of Indian exports benefit from tariff concessions, but Europe's Carbon Border Adjustment Mechanism could affect their competitiveness.",
      "Sensitive agricultural sectors such as dairy, cereals and poultry remain protected, and the trade deal is separate from the India-EU maritime security framework.",
      "Our read: this is not simply a trade agreement but a strategic hedge, and the real benefits depend on implementation and carbon compliance.",
    ],
    placements: [],
  },
  {
    id: '-QR_LpE4JTA',
    slug: 'indias-freight-corridor-broke-records-is-it-cheaper',
    title: "India's Freight Corridor Broke Records. Is It Cheaper?",
    keywords: ['PM Gati Shakti', 'dedicated freight corridor', 'DFC', 'logistics cost'],
    description:
      "India's dedicated freight corridors handled a record 951 trains in a single day on 7 November 2026, and the Western corridor is already running at nearly 88% of design capacity. We run four tests: capacity, speed, cost, and the system around the track.",
    localThumb: '/video/indias-freight-corridor-broke-records-is-it-cheaper.jpg',
    uploadDate: '2026-12-19',
    duration: 'PT8M5S',
    durationSec: 485,
    durationLabel: '8 min',
    chapters: [
      { t: 0, label: "The 951-Train Record" },
      { t: 65, label: "Why It Exists" },
      { t: 134, label: "Test 1: Capacity" },
      { t: 204, label: "Test 2: Speed" },
      { t: 267, label: "Test 3: Cost" },
      { t: 333, label: "Test 4: System" },
      { t: 398, label: "Verdict" },
      { t: 412, label: "Our Read" },
      { t: 445, label: "Close" },
    ],
    takeaways: [
      "On 7 November 2026 the dedicated freight corridors handled a record 951 trains in a day (516 Eastern, 435 Western), and the 1,506 km Western corridor from Dadri to JNPT runs at about 88% of design capacity.",
      "Western corridor trains average 51.5 km/h against 20 to 25 km/h on shared lines, well short of the 100 km/h design top speed.",
      "India's logistics cost fell to 7.97% of GDP in 2023-24 from 8.84%, with rail at Rs 1.96 per tonne-km against Rs 3.78 for road.",
      "The track works; whether shippers see the saving depends on the system around it, which is the fourth test.",
    ],
    placements: [
      { type: 'report', slug: 'governing-logistics-s3-logic', related: { label: 'Read: Governing Logistics Under Systemic Disruption', href: '/reports/governing-logistics-s3-logic/' } },
    ],
  },
];

export const videosFor = (type: VideoPlacementType, slug: string) =>
  VIDEOS.filter((v) => v.placements.some((p) => p.type === type && p.slug === slug)).map((v) => ({
    video: v,
    related: v.placements.find((p) => p.type === type && p.slug === slug)?.related,
    heading: v.placements.find((p) => p.type === type && p.slug === slug)?.heading,
    note: v.placements.find((p) => p.type === type && p.slug === slug)?.note,
  }));

export const placementHref = (p: { type: VideoPlacementType; slug: string; href?: string }) =>
  p.href ??
  (p.type === 'report' ? `/reports/${p.slug}/`
    : p.type === 'atlas' ? `/research/${p.slug}/`
    : p.type === 'dependencies' ? (p.slug === 'hub' ? '/dependencies/' : `/dependencies/sectors/${p.slug}/`)
    : p.type === 'home' ? '/'
    : p.type === 'signals' ? '/signals/monthly-review/' : null);

export const getVideoBySlug = (slug: string) => VIDEOS.find((v) => v.slug === slug);

export const videoWatchUrl = (id: string, t = 0) => `https://www.youtube.com/watch?v=${id}${t ? `&t=${t}s` : ''}`;

export const fmtVideoTime = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

/** VideoObject JSON-LD (with chapter Clips) for a page where the video is a main element. */
export const videoLd = (v: ResearchVideoEntry, pagePath: string) => ({
  '@context': 'https://schema.org',
  '@type': 'VideoObject',
  '@id': `${SITE}${pagePath}#video-${v.slug}`,
  name: v.title,
  description: v.description,
  thumbnailUrl: [`${SITE}${v.localThumb}`],
  uploadDate: v.uploadDate,
  duration: v.duration,
  contentUrl: videoWatchUrl(v.id),
  embedUrl: `https://www.youtube-nocookie.com/embed/${v.id}`,
  publisher: { '@id': `${SITE}/#org` },
  inLanguage: 'en-IN',
  ...(v.chapters && v.chapters.length > 0
    ? {
        hasPart: v.chapters.map((c, i, a) => ({
          '@type': 'Clip',
          name: c.label,
          startOffset: c.t,
          endOffset: a[i + 1]?.t ?? v.durationSec,
          url: videoWatchUrl(v.id, c.t),
        })),
      }
    : {}),
});
