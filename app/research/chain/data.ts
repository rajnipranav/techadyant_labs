// One value chain at a time for the Atlas hero. Every claim carries its source;
// import shares are estimates. Status and figures as of December 2026.

export type Status = 'made' | 'started' | 'not-yet';
/** Parts of the product wireframe that a layer lights up. */
export type Part = 'magnet' | 'battery' | 'chip' | 'motor' | 'prop' | 'board' | 'body' | 'arm' | 'skid' | 'gimbal';

export const STATUS_LABEL: Record<Status, string> = { made: 'Made here', started: 'Just started', 'not-yet': 'Not yet' };

export type CityName = 'Hyderabad' | 'Bengaluru' | 'Mumbai';
export type Supplier = 'China' | 'USA' | 'Japan';

export const CITIES: Record<CityName, { lat: number; lon: number }> = {
  Hyderabad: { lat: 17.39, lon: 78.49 },
  Bengaluru: { lat: 12.97, lon: 77.59 },
  Mumbai: { lat: 19.08, lon: 72.88 },
};

export interface Layer {
  name: string;
  status: Status;
  /** What is still imported, and from where. */
  imported: string;
  line: string;
  from?: Supplier;
  player?: { name: string; city: CityName };
  parts: Part[];
  source: { label: string; href: string };
}

export interface Chain {
  id: string;
  name: string;
  wireframe: 'drone';
  summary: (present: number, total: number) => string;
  layers: Layer[];
}

export const DRONE: Chain = {
  id: 'drone',
  name: 'Drone',
  wireframe: 'drone',
  summary: (present, total) => `India now makes something at ${present} of ${total} layers, but imports most of what goes into them.`,
  layers: [
    {
      name: 'Magnets', status: 'started', from: 'China',
      imported: 'Over 90% of magnet imports come from China',
      line: 'Midwest opened a 500 t a year plant on 14 December 2026; sales start January 2027.',
      player: { name: 'Midwest Advanced Materials', city: 'Hyderabad' },
      parts: ['magnet'],
      source: { label: 'DD India', href: 'https://ddindia.co.in/2026/12/india-inaugurates-first-commercial-rare-earth-magnet-plant-in-hyderabad/' },
    },
    {
      name: 'Battery cells', status: 'not-yet', from: 'China',
      imported: 'China supplies about 84% of lithium-ion cells',
      line: 'Packs are assembled here; no maker of drone-specific cells was found.',
      player: { name: 'Athergrid (packs)', city: 'Bengaluru' },
      parts: ['battery'],
      source: { label: 'Industry estimate, Swarajya', href: 'https://swarajyamag.com/defence/five-hundred-drone-makers-one-supplier' },
    },
    {
      name: 'Chips', status: 'not-yet', from: 'USA',
      imported: 'Processors and motion sensors are almost all imported',
      line: 'For 32-bit microcontrollers of all uses, the USA leads imports at 45% (Dependency Monitor).',
      parts: ['chip'],
      source: { label: 'Techadyant report', href: '/reports/drone-electronics-flight-controllers/' },
    },
    {
      name: 'Motors', status: 'made', from: 'China',
      imported: '70–80% of brushless motors are still imported',
      line: 'Vector Technics says it can make 300,000 propulsion units a year.',
      player: { name: 'Vector Technics', city: 'Hyderabad' },
      parts: ['motor', 'prop'],
      source: { label: 'Newsd; Drone Federation India estimate', href: 'https://defence.newsd.in/industry/vector-technics-expands-drone-propulsion-production-to-300000-units-a-year' },
    },
    {
      name: 'Flight controller', status: 'made', from: 'China',
      imported: '80–90% of flight controllers are still imported',
      line: 'Indian makers include ideaForge, with its own autopilot.',
      player: { name: 'ideaForge', city: 'Mumbai' },
      parts: ['board'],
      source: { label: 'Drone Federation India estimate, Business Standard', href: 'https://www.business-standard.com/amp/industry/news/india-drone-industry-indigenisation-supply-chain-china-export-controls-126111800243_1.html' },
    },
    {
      name: 'Airframe', status: 'made', from: 'Japan',
      imported: 'Aerospace carbon fibre (all uses): 65% of imports are from Japan',
      line: 'Airframes are built in India; much of the fibre is not.',
      parts: ['body', 'arm', 'skid'],
      source: { label: 'Techadyant Dependency Monitor', href: '/dependencies/' },
    },
    {
      name: 'Final assembly', status: 'made',
      imported: 'Finished drones are barely imported; parts are',
      line: 'FY26: about US$8m of finished drones against US$767m of drone and aircraft parts.',
      player: { name: 'ideaForge', city: 'Mumbai' },
      parts: ['magnet', 'battery', 'chip', 'motor', 'prop', 'board', 'body', 'arm', 'skid', 'gimbal'],
      source: { label: 'Techadyant report', href: '/reports/who-builds-indias-drones/' },
    },
  ],
};

/** Add a chain here (with its wireframe) and the hero takes turns between them. */
export const CHAINS: Chain[] = [DRONE];
