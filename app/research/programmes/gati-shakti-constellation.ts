import type { ConstellationConfig, ConstellationNode } from '../../components/ConstellationNav';

/**
 * Gati Shakti integration constellation: the six engines of the National Master Plan and four
 * complementary systems orbiting the core. Drawn by the shared ConstellationNav component.
 * Link-on-ship: add `href` to a node only once its dossier is live; until then it stays hover-only.
 * One node per line, so turning a dossier on is a one-line change.
 */
const ENGINE = 'Engine · connectivity';
const SYSTEM = 'Complementary system';

const NODES: ConstellationNode[] = [
  { id: 'RAIL', title: 'Railways', kind: 'solid', kicker: ENGINE, color: '#F2B441', icon: 'rail', role: 'Dedicated freight corridors and new lines, planned on the master plan.', href: '/research/programmes/dedicated-freight-corridors/' },
  { id: 'ROAD', title: 'Roads & Highways', kind: 'solid', kicker: ENGINE, color: '#5CB0E6', icon: 'road', role: 'Bharatmala highways routed to where industry actually is.', href: '/research/programmes/bharatmala/' },
  { id: 'PORT', title: 'Ports', kind: 'solid', kicker: ENGINE, color: '#3FB89B', icon: 'port', role: 'Sagarmala port capacity and coastal connectivity.', href: '/research/programmes/sagarmala/' },
  { id: 'WATER', title: 'Waterways', kind: 'solid', kicker: ENGINE, color: '#2E8FD6', icon: 'wave', role: 'Inland waterways for low-cost bulk freight.', href: '/research/programmes/jal-marg-vikas/' },
  { id: 'AIR', title: 'Airports', kind: 'solid', kicker: ENGINE, color: '#BE8BEA', icon: 'air', role: 'UDAN regional airports and air-cargo nodes.', href: '/research/programmes/udan-regional-connectivity/' },
  { id: 'TRANSIT', title: 'Mass Transport', kind: 'solid', kicker: ENGINE, color: '#F0875A', icon: 'transit', role: 'Metro and urban transit tied into intercity links.', href: '/research/programmes/metro-rail-urban-transit/' },
  { id: 'ENERGY', title: 'Energy Transmission', kind: 'ring', kicker: SYSTEM, color: '#E06A7A', icon: 'bolt', role: 'Power transmission and gas pipelines, with 2024-25 targets set inside the master plan.', href: '/research/programmes/energy-transmission-grids/' },
  { id: 'IT', title: 'IT & Communication', kind: 'ring', kicker: SYSTEM, color: '#8793F0', icon: 'signal', role: 'BharatNet fibre, 5G and right-of-way rules, with 2022 and 2024-25 targets set inside the master plan.', href: '/research/programmes/bharatnet-digital-connectivity/' },
  { id: 'LOG', title: 'Logistics', kind: 'ring', kicker: SYSTEM, color: '#9CCB64', icon: 'box', role: 'The National Logistics Policy, ULIP and the data and planning layer above the modes.', href: '/research/programmes/national-logistics-policy/' },
  { id: 'ZONE', title: 'Economic Zones', kind: 'ring', kicker: SYSTEM, color: '#C9A84C', icon: 'zone', role: 'Industrial corridors, clusters and SEZs the network serves.', href: '/corridors/' },
];

export const GATI_SHAKTI_CONSTELLATION: ConstellationConfig = {
  ariaLabel: 'PM Gati Shakti integration constellation',
  eyebrow: 'Programme Intelligence · PM Gati Shakti',
  core: {
    lines: ['GATI', 'SHAKTI'],
    caption: ['NATIONAL MASTER PLAN', 'ONE GIS PLATFORM · EVERY MODE'],
    kicker: 'The master plan',
    title: 'PM Gati Shakti',
    role: 'One GIS platform layering 1,600+ datasets from dozens of ministries and all states — so infrastructure is planned together, not in silos.',
  },
  nodes: NODES,
  hint: 'Hover a layer to see what the master plan integrates · click a layer marked ↗ to open its dossier',
  legend: [
    { label: 'Six engines of connectivity', color: '#F3C969', kind: 'solid' },
    { label: 'Four complementary systems', color: '#9aa3b6', kind: 'ring' },
  ],
  openLabel: 'Open dossier →',
  pendingLabel: 'Dossier in preparation',
  links: { ariaLabel: 'Gati Shakti layer dossiers' },
};
