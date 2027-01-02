// Signal images (illustrations made for the LinkedIn post of each signal).
// Files live in the public R2 bucket labs-techadyant-library as signals/<no>.webp
// (1200 px wide, ~16:9). One file serves the signal page, the signal card and link
// previews (LinkedIn, WhatsApp, X and Facebook all accept WebP share images).
// Made by `npm run signal-images`. Listing a signal here before its file is uploaded is safe:
// at build time each listed file is checked in R2 and only files that exist are used
// (liveSignalImage). After uploading, the next build picks the image up.
const BASE = 'https://library.techadyant.com/signals';

export const SIGNAL_IMAGES: Record<string, { alt: string }> = {
  'S-279': { alt: 'Illustration: Viksit Gujarat Semiconductor Policy 2.0, up to 75% capex and R&D support' },
  'S-280': { alt: 'Illustration: India and Egypt hydrography pact and defence co-production talks' },
  'S-281': { alt: 'Illustration: Tamil Nadu allocates Rs 5.3 crore across 13 space-tech startups' },
  'S-285': { alt: 'Illustration: Indian Air Force inducts the HAL HTT-40 Ankur basic trainer' },
  'S-286': { alt: 'Illustration: Rs 440 crore contract with BEL for two naval Shakti electronic warfare systems' },
  'S-287': { alt: 'Illustration: ISRO and South Korea KASA-KARI joint working group on lunar and navigation work' },
  'S-288': { alt: 'Illustration: HCLTech and AMD AI factory testing hub in Chennai' },
  'S-289': { alt: 'Illustration: PLI schemes reach Rs 15.89 lakh crore exports; 20 industrial nodes' },
  'S-290': { alt: 'Illustration: Armory secures Rs 100 crore in counter-drone orders, Manesar production' },
  'S-291': { alt: 'Illustration: Coratia Technologies delivers JalaSimha underwater ROVs to the Indian Navy' },
  'S-292': { alt: 'Illustration: India reaches 231 GW solar module and 49 GW cell capacity' },
  'S-293': { alt: 'Illustration: India space startups reach 470; satellite over Earth' },
  'S-294': { alt: 'Illustration: Adani Defence receives DRDO ToT licences for NASM-SR, VSHORADS and Gaurav' },
  'S-295': { alt: 'Illustration: India and South Korea weigh four joint defence projects' },
  'S-296': { alt: 'Illustration: India supercomputing capacity set to cross 125 petaflops with NSM systems' },
  'S-297': { alt: 'Illustration: Gwalior Telecom Manufacturing Zone breaks ground with Rs 493 crore Phase-I assistance' },
  'S-298': { alt: 'Illustration: DRDO and HAL study indigenous missile warning system for Su-30MKI' },
  'S-299': { alt: 'Illustration: MeitY consultation paper outlines rules for AI agents and India AI Safety Institute' },
  'S-300': { alt: 'Illustration: India AI-related hardware exports double to $8.8 billion while imports hit $51.3 billion' },
  'S-301': { alt: 'Illustration: Hyundai secures 408 acres in Zaheerabad NIMZ for Rs 8,250 crore R&D and proving ground' },
  'S-302': { alt: 'Illustration: Titagarh Rail Systems secures DRDO ASL ToT licence for Type-P missile metal canisters' },
  'S-303': { alt: 'Illustration: India clears Rs 1,40,298 crore in renewable ISTS transmission lines as power capacity hits 563 GW' },
  'S-304': { alt: 'Illustration: IN-SPACe reaches 119 authorisations across 52 private space entities' },
  'S-305': { alt: 'Illustration: DRDO 6-tonne HEAUV autonomous underwater vehicle completes Arabian Sea deep-dive trials' },
  'S-306': { alt: 'Illustration: Stealth UCAV Ghatak RPSA enters full-scale development with internal weapon bays' },
  'S-307': { alt: 'Illustration: DST clears second cohort of 23 RDI Scheme projects with Rs 1,214.33 crore support' },
  'S-308': { alt: 'Illustration: Tamil Nadu Defence Corridor realises Rs 6,446 crore; Pune-Nashik green corridor cleared' },
  'S-309': { alt: 'Illustration: ISRO begins PSLV-C63 / TDS-01 return-to-flight stacking at Sriharikota for Q1 2027 launch' },
  'S-310': { alt: 'Illustration: DRDO MTRDC seeks DcPP industry partner for BHEDAK high-power microwave counter-drone weapon' },
  'S-311': { alt: 'Illustration: India non-fossil power capacity reaches 318.48 GW (55.9% share) in MNRE 2026 review' },
  'S-312': { alt: 'Illustration: MeitY 2026 review highlights Rs 1.275 lakh Cr Semicon 2.0, $200B+ AI pledges, and 11B+ BHASHINI inferences' },
  'S-313': { alt: 'Illustration: Cabinet approves two Odisha PPP-HAM railway corridors worth Rs 11,220 crore spanning 163 km' },
  'S-314': { alt: 'Illustration: ADB proposes $21-billion non-land investment push for West Bengal leg of East Coast Economic Corridor' },
  'S-315': { alt: 'Illustration: Tamil Nadu floats Rs 300-crore Phase-1 tenders for 43.2-km Oragadam-Cheyyar industrial highway' },
  'S-316': { alt: 'Illustration: Maharashtra adds drone makers and pilot training institutes to Unmanned Systems Policy task force' },
  'S-317': { alt: 'Illustration: Ministry of Mines 2026 review highlights 204 mineral blocks auctioned and 18 states on Unified Mining Portal' },
  'S-318': { alt: 'Illustration: India AI data centre capacity hits 1.57 GW amid state power, water, and jobs trade-offs' },
  'S-319': { alt: 'Illustration: India turns to Rs 1.86-trillion GEC-III transmission and 50-GWh storage pipeline for 135 GW RE evacuation' },
  'S-320': { alt: 'Illustration: Red Balloon Aerospace flies VISTA stratospheric balloon and unveils 15-m ALTIS tethered aerostat' },
  'S-321': { alt: 'Illustration: TDB backs Deeppropulse Mach-3 rotating detonation engine and Big Bang Boom DRONA orbital AI satellite' },
  'S-322': { alt: 'Illustration: IAF studies counter-drone upgrade for Prachand and Apache attack helicopters' },
  'S-323': { alt: 'Illustration: Andhra Pradesh plans Tirupati semiconductor design and manufacturing hub alongside Space City' },
  'S-324': { alt: 'Illustration: India Industrial Land Bank maps 88,004 hectares as AP clears Nakkapalli rail and Naidupeta battery-recycling park' },
  'S-325': { alt: 'Illustration: Designs (Amendment) Bill 2026 introduced in Parliament for digital designs and Hague accession' },
  'S-326': { alt: 'Illustration: Defence Ministry working to close GE F414-INS6 engine deal for AMCA prototypes' },
  'S-327': { alt: 'Illustration: Sagar Defence selected to supply Spectre Spotter drones for 14 Coast Guard Fast Patrol Vessels at MDL' },
  'S-328': { alt: 'Illustration: InsideFPV signs MoU for proposed Rs 50-crore Gujarat drone facility targeting 25,000 units a year' },
  'S-329': { alt: 'Illustration: UNMANND raises $5 million seed round led by Accel for FURY counter-drone interceptor' },
  'S-330': { alt: 'Illustration: DRDO flight-tests advanced Pinaka Long Range Guided Rocket at Chandipur meeting Army PSQR' },
  'S-331': { alt: 'Illustration: India electronics exports reach Rs 4,24,086 crore in FY25-26 as manufacturing crosses Rs 13.11 lakh crore' },
  'S-332': { alt: 'Illustration: MHI sanctions Rs 1,177 crore for 11,864 public EV chargers under PM E-DRIVE' },
  'S-333': { alt: 'Illustration: Commerce Ministry notifies 29.69-hectare Karnataka semiconductor SEZ for Lam Research Silfex India' },
  'S-334': { alt: 'Illustration: Assam Cabinet approves Rs 1,618-crore Silwerk SiC wafer facility and Rs 101.25-crore Milkor defence unit' },
  'S-335': { alt: 'Illustration: EV retail sales hit 32.1 lakh units in Jan-Nov 2026 while battery net localisation remains 12-20%' },
  'S-336': { alt: 'Illustration: MeitY permits open-weight IndiaAI models on secure government networks' },
  'S-337': { alt: 'Illustration: RBI Financial Stability Report flags $800B AI capex debt risks and 70% AI cyberattack rate' },
  'S-338': { alt: 'Illustration: India and Czech Republic establish Strategic Partnership spanning radar, EW, and unmanned systems' },
  'S-339': { alt: 'Illustration: Anupam Rasayan targets wafer-cleaning chemicals and data-centre cooling fluids' },
  'S-340': { alt: 'Illustration: Centre directs transfer of 6,718.91 acres for proposed Rs 21,500-crore Bahuda Muhan deep-sea port' },
  'S-341': { alt: 'Illustration: Parliament passes Railways (Amendment) Bill 2026 for high-speed rail systems' },
  'S-342': { alt: 'Illustration: MeitY details deep-tech capital stack with Rs 1,000-Cr DLI backing 110 fabless chip startups' },
  'S-343': { alt: 'Illustration: India Rs 13-lakh-crore defence acquisition pipeline cleared across nine DAC rounds' },
  'S-344': { alt: 'Illustration: Industry leaders flag 2027 shift from chip-design momentum to materials and volume execution' },
  'S-345': { alt: 'Illustration: GSFC signs five-year Gujarat MoUs for specialty chemicals, fertilizers, and green ammonia' },
  'S-346': { alt: 'Illustration: Adani outlines $100B sovereign AI data-centre bet alongside Rs 2.5 lakh Cr nuclear plan' },
  'S-347': { alt: 'Illustration: Tata Assam ATMP facility H1 2027 target and four Semicon 2.0 materials and machinery proposals' },
  'S-348': { alt: 'Illustration: DAE establishes 13.30 Mt monazite resources as MHI issues LoIs to five firms for 5,400 TPA magnets' },
  'S-349': { alt: 'Illustration: Tonbo Imaging 135.8x IPO and Sagar Defence Rs 3,410-crore issue test defence-tech public markets' },
  'S-350': { alt: 'Illustration: 129.05-km Delhi-Bawal-Behror RRTS corridor awaits Cabinet nod after pre-construction clearance' },
  'S-351': { alt: 'Illustration: ISRO opens third observation cycle for XPoSat XSPECT guest-observer proposals' },
};

const liveCache = new Map<string, Promise<boolean>>();
async function existsInR2(url: string): Promise<boolean> {
  if (!liveCache.has(url)) {
    liveCache.set(url, (async () => {
      try {
        const ctl = new AbortController();
        const t = setTimeout(() => ctl.abort(), 12000);
        const r = await fetch(url, { method: 'HEAD', signal: ctl.signal });
        clearTimeout(t);
        // Fail-open: SIGNAL_IMAGES is a curated list of files already uploaded to
        // R2, so only skip an image when R2 explicitly says it is gone (404/410).
        // A build-time network hiccup here used to return false and drop EVERY
        // image at once — far worse than a single broken image.
        return !(r.status === 404 || r.status === 410);
      } catch { return true; }
    })());
  }
  return liveCache.get(url)!;
}

/** Image for a signal, only if it is listed AND its file is already in R2 (checked at build). */
export async function liveSignalImage(no?: string) {
  const img = signalImage(no);
  if (!img) return null;
  return (await existsInR2(img.src)) ? img : null;
}

export function signalImage(no?: string) {
  if (!no) return null;
  const m = SIGNAL_IMAGES[no];
  if (!m) return null;
  const src = `${BASE}/${no}.webp`;
  return { src, alt: m.alt };
}
