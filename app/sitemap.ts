import type { MetadataRoute } from 'next';
import { reports } from './reports/data';
import { THEMES } from './reports/themes';
import { signals } from './signals/data';
import { issues } from './newsletter/data';
import { allPlayers, playerSlug, corridorsOrdered, meta as corridorMeta, lastUpdated as atlasUpdated } from './research/atlas';
import { CATEGORY_HUBS, STATE_HUBS } from './research/suppliers-hubs';
import { graphEntities, isPlayerSlug } from './research/graph';
import { corridors as indCorridors } from './corridors/data';
import { allCorridorNodePairs } from './corridors/node-data';
import platformEntities from './research/_platform.json';
import industrialNodeFile from '../data/industrial-intelligence/industrial-nodes.json';
import programmeFile from '../data/programme-intelligence/programmes.json';
import droneAtlas from './research/_drones.json';
import droneExpo2026 from '../data/osint/drone-expo-2026/site_index.json';
import cuasAtlas from './research/_cuas.json';
import aerospaceAtlas from './research/_aerospace.json';
import spaceAtlas from './research/_space.json';
import { products as depProducts, sectors as depSectors, states as depStates } from './dependencies/data';
import { EXEC_SUMMARIES } from './reports/executive-summaries/registry';
import { entities as defenceEntities, entitySlug as defenceEntitySlug } from './research/pillars/defence/data';
import { loadCompanyDossier } from '../lib/companyDossier';
import { getThinRecordBySlug } from '../lib/thinRegistry';
import { VIDEOS } from './lib/videos';

// The project uses `output: 'export'` for Cloudflare Pages static deploy;
// route handlers must be marked static so they're generated at build time.
export const dynamic = 'force-static';

const SITE = 'https://labs.techadyant.com';

/** Auto-generated sitemap.xml served at /sitemap.xml — Next.js App Router
 *  picks this up automatically. Updated on every build, so freshly-published
 *  reports/signals/briefings appear in the next deploy's sitemap without any
 *  manual maintenance. */
// Parse a date string to epoch ms; returns 0 for missing/invalid values so it
// never throws and never wins the Math.max() below.
function toTime(d?: string): number {
  const t = d ? Date.parse(d) : NaN;
  return Number.isNaN(t) ? 0 : t;
}

export default function sitemap(): MetadataRoute.Sitemap {
  // `now` is a STABLE "site last-updated" date derived from real content dates,
  // NOT the build time. Previously this was `new Date()`, so all 400+ pages
  // without their own date shared a timestamp that changed on every deploy —
  // which tells Google nothing about what actually changed and makes it
  // de-prioritise re-crawling. This value only moves when new content ships.
  // Per-item pages (reports, signals, issues, entities) keep their own dates.
  const contentDates: number[] = [
    ...reports.filter((r) => r.status === 'published').map((r) => toTime(r.published)),
    ...signals.filter((s) => s.status !== 'placeholder').map((s) => toTime(s.date)),
    ...issues.map((i) => toTime(i.date)),
    ...VIDEOS.map((v) => toTime(v.uploadDate)),
    toTime(atlasUpdated),
  ];
  const maxContent = Math.max(0, ...contentDates);
  const now = maxContent > 0 ? new Date(maxContent) : new Date();

  // Stable top-level pages.
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE}/`,          lastModified: now, changeFrequency: 'weekly',  priority: 1.0 },
    { url: `${SITE}/reports/`,   lastModified: now, changeFrequency: 'weekly',  priority: 0.9 },
    { url: `${SITE}/videos/`,    lastModified: now, changeFrequency: 'weekly',  priority: 0.85 },
    ...VIDEOS.map((v) => ({
      url: `${SITE}/videos/${v.slug}/`,
      lastModified: new Date(v.uploadDate),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    { url: `${SITE}/signals/`,   lastModified: now, changeFrequency: 'weekly',  priority: 0.8 },
    { url: `${SITE}/signals/monthly-review/`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITE}/newsletter/`,lastModified: now, changeFrequency: 'weekly',  priority: 0.85 },
    { url: `${SITE}/briefings/`, lastModified: now, changeFrequency: 'weekly',  priority: 0.7 },
    { url: `${SITE}/research/`,  lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${SITE}/about/`,     lastModified: now, changeFrequency: 'yearly',  priority: 0.4 },
    { url: `${SITE}/contact/`,   lastModified: now, changeFrequency: 'yearly',  priority: 0.5 },
    { url: `${SITE}/resources/`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${SITE}/methodology/`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${SITE}/services/`,  lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITE}/engage/`,    lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITE}/licensing/`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${SITE}/shape/`,     lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${SITE}/support/`,   lastModified: now, changeFrequency: 'yearly', priority: 0.4 },
    { url: `${SITE}/corrections/`, lastModified: now, changeFrequency: 'weekly', priority: 0.4 },
    { url: `${SITE}/refund/`,    lastModified: now, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${SITE}/terms/`,     lastModified: now, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${SITE}/privacy/`,   lastModified: now, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${SITE}/research/dependencies/`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${SITE}/research/entities/`,     lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${SITE}/research/players/`,      lastModified: now, changeFrequency: 'weekly', priority: 0.75 },
    { url: `${SITE}/research/logistics/`,    lastModified: now, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${SITE}/research/suppliers/`,    lastModified: now, changeFrequency: 'monthly', priority: 0.75 },
    ...CATEGORY_HUBS.map((h) => ({ url: `${SITE}/research/suppliers/category/${h.slug}/`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.7 })),
    ...STATE_HUBS.map((h) => ({ url: `${SITE}/research/suppliers/state/${h.slug}/`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.6 })),
    { url: `${SITE}/research/methodology/`,  lastModified: now, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${SITE}/research/supply-chains/`, lastModified: now, changeFrequency: 'weekly', priority: 0.75 },
    { url: `${SITE}/research/corridors/`,     lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${SITE}/research/pillars/`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    ...corridorsOrdered.map((c) => ({ url: `${SITE}/research/pillars/${corridorMeta(c.code).slug}/`, lastModified: now, changeFrequency: 'weekly' as const, priority: 0.75 })),
    { url: `${SITE}/research/sources/`,       lastModified: now, changeFrequency: 'weekly', priority: 0.75 },
    { url: `${SITE}/research/programmes/`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    ...programmeFile.programmes.map((p) => ({ url: `${SITE}/research/programmes/${p.slug}/`, lastModified: now, changeFrequency: 'weekly' as const, priority: 0.75 })),
    { url: `${SITE}/research/programmes/gati-shakti/cargo-terminals/`, lastModified: now, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${SITE}/research/industrial-nodes/`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    ...industrialNodeFile.nodes.map((n) => n.slug).map((s) => ({ url: `${SITE}/research/industrial-nodes/${s}/`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.75 })),
    { url: `${SITE}/research/industrial-nodes/methodology/`, lastModified: now, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${SITE}/research/infrastructure-projects/`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${SITE}/research/datasets/`,      lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITE}/research/explorer/`,      lastModified: now, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${SITE}/research/patents/`,       lastModified: now, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${SITE}/research/drones-uas/`,   lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${SITE}/research/search/`,        lastModified: now, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${SITE}/research/explainers/oscom-odisha/`, lastModified: now, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${SITE}/corridors/explainers/industrial-corridors-guide/`, lastModified: now, changeFrequency: 'monthly', priority: 0.85 },
  ];

  // Published reports (skip forthcoming — they have placeholder pages with
  // little crawl value until they ship).
  const reportRoutes: MetadataRoute.Sitemap = reports
    .filter((r) => r.status === 'published')
    .map((r) => ({
      url: `${SITE}/reports/${r.slug}/`,
      lastModified: new Date(r.published),
      changeFrequency: 'monthly' as const,
      priority: r.access === 'free' ? 0.95 : 0.85,
    }));

  // Free executive-summary pages (indexable condensed editions per report).
  const execSummaryRoutes: MetadataRoute.Sitemap = Object.keys(EXEC_SUMMARIES).map((slug) => ({
    url: `${SITE}/reports/${slug}/executive-summary/`,
    lastModified: now,
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }));

  // Live + monitoring signals (skip 'placeholder' status).
  const signalRoutes: MetadataRoute.Sitemap = signals
    .filter((s) => s.status !== 'placeholder')
    .map((s) => ({
      url: `${SITE}/signals/${s.slug}/`,
      lastModified: new Date(s.date),
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    }));


  // Theme hub pages (/reports/theme/<slug>) — only those with published reports,
  // plus the Technology Sovereignty Series landing page.
  const themeHubRoutes: MetadataRoute.Sitemap = THEMES
    .filter((t) => t.count > 0)
    .map((t) => ({
      url: `${SITE}/reports/theme/${t.slug}/`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.65,
    }));

  const seriesRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE}/reports/series/technology-sovereignty/`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.7 },
  ];

  // Strategic Signals issues.
  const issueRoutes: MetadataRoute.Sitemap = issues.map((i) => ({
    url: `${SITE}/newsletter/${i.slug}/`,
    lastModified: new Date(i.date),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  // Atlas — per-corridor profiles and per-player detail pages (high GEO value).
  const corridorRoutes: MetadataRoute.Sitemap = corridorsOrdered.map((c) => ({
    url: `${SITE}/research/corridors/${corridorMeta(c.code).slug}/`,
    lastModified: now, changeFrequency: 'weekly' as const, priority: 0.7,
  }));
  const playerRoutes: MetadataRoute.Sitemap = allPlayers.map((pl) => ({
    url: `${SITE}/research/players/${playerSlug(pl.id)}/`,
    lastModified: now, changeFrequency: 'monthly' as const, priority: 0.5,
  }));
  const entityRoutes: MetadataRoute.Sitemap = graphEntities
    .filter((entity) => !isPlayerSlug(entity.slug))
    .map((entity) => ({
      url: `${SITE}/research/entities/${entity.slug}/`,
      lastModified: entity.updatedAt ? new Date(entity.updatedAt) : now,
      changeFrequency: 'monthly' as const,
      priority: entity.kind === 'ecosystem' ? 0.65 : 0.55,
    }));

  const indCorridorRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE}/corridors/`, lastModified: now, changeFrequency: 'weekly' as const, priority: 0.85 },
    { url: `${SITE}/corridors/new-imcs/`, lastModified: now, changeFrequency: 'weekly' as const, priority: 0.75 },
  { url: `${SITE}/corridors/methodology/`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.6 },
    ...indCorridors.map((c) => ({ url: `${SITE}/corridors/${c.slug}/`, lastModified: now, changeFrequency: 'weekly' as const, priority: 0.7 })),
  ];

  const corridorNodeRoutes: MetadataRoute.Sitemap = allCorridorNodePairs().map((p) => ({ url: `${SITE}/corridors/${p.corridor}/${p.node}/`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.6 }));

  const platformRoutes: MetadataRoute.Sitemap = (platformEntities as { kind: string; slug: string }[]).map((e) => ({ url: `${SITE}/research/e/${e.kind}/${e.slug}/`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.5 }));

  const da = droneAtlas as { platforms: { slug: string }[]; companies: { slug: string }[] };
  const droneEntityRoutes: MetadataRoute.Sitemap = [
    ...da.platforms.map((pp) => ({ url: `${SITE}/research/drones-uas/platform/${pp.slug}/`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.5 })),
    ...da.companies.map((cc) => ({ url: `${SITE}/research/drones-uas/company/${cc.slug}/`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.5 })),
    // Dossier-only companies from the Drone Expo 2026 intake (not in _drones.json).
    ...droneExpo2026.entities.map((e) => ({ url: `${SITE}${e.path}`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.5 })),
  ];
  const ca = cuasAtlas as { systems: { slug: string }[]; manufacturers: { slug: string }[] };
  const cuasRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE}/research/counter-uas/`, lastModified: now, changeFrequency: 'weekly' as const, priority: 0.8 },
    ...ca.systems.map((x) => ({ url: `${SITE}/research/counter-uas/system/${x.slug}/`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.55 })),
    ...ca.manufacturers.map((x) => ({ url: `${SITE}/research/counter-uas/manufacturer/${x.slug}/`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.5 })),
  ];
  const aa = aerospaceAtlas as { platforms: { slug: string }[]; companies: { slug: string }[]; dependencies: { slug: string }[] };
  const aerospaceRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE}/research/military-aerospace/`, lastModified: now, changeFrequency: 'weekly' as const, priority: 0.85 },
    ...aa.platforms.map((x) => ({ url: `${SITE}/research/military-aerospace/platform/${x.slug}/`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.6 })),
    ...aa.companies.map((x) => ({ url: `${SITE}/research/military-aerospace/company/${x.slug}/`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.55 })),
    ...aa.dependencies.map((x) => ({ url: `${SITE}/research/military-aerospace/dependency/${x.slug}/`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.55 })),
  ];
  const sp = spaceAtlas as { platforms: { slug: string }[]; companies: { slug: string }[] };
  const spaceRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE}/research/space/`, lastModified: now, changeFrequency: 'weekly' as const, priority: 0.85 },
    ...sp.platforms.map((x) => ({ url: `${SITE}/research/space/platform/${x.slug}/`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.6 })),
    ...sp.companies.map((x) => ({ url: `${SITE}/research/space/company/${x.slug}/`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.55 })),
  ];
  // Defence Atlas — three service Atlases + every entity detail page.
  const defenceRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE}/research/pillars/defence/army/`, lastModified: now, changeFrequency: 'weekly' as const, priority: 0.8 },
    { url: `${SITE}/research/pillars/defence/navy-coast-guard/`, lastModified: now, changeFrequency: 'weekly' as const, priority: 0.8 },
    { url: `${SITE}/research/pillars/defence/air-force/`, lastModified: now, changeFrequency: 'weekly' as const, priority: 0.8 },
    { url: `${SITE}/research/pillars/defence/high-altitude/`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.75 },
    ...defenceEntities.map((e) => ({ url: `${SITE}/research/pillars/defence/entity/${defenceEntitySlug(e.id)}/`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.55 })),
    // Dossier-only defence entities with no _defence.json counterpart (maritime unmanned).
    ...['matangi-usv', 'sagar-defence-engineering'].map((slug) => ({ url: `${SITE}/research/pillars/defence/entity/${slug}/`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.6 })),
  ];

  const depRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE}/dependencies/`, lastModified: now, changeFrequency: 'weekly' as const, priority: 0.85 },
    { url: `${SITE}/dependencies/products/`, lastModified: now, changeFrequency: 'weekly' as const, priority: 0.75 },
    ...depSectors.map((s) => ({ url: `${SITE}/dependencies/sectors/${s.sector_id}/`, lastModified: now, changeFrequency: 'weekly' as const, priority: 0.7 })),
    ...depStates.map((s) => ({ url: `${SITE}/dependencies/states/${s.state_id}/`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.6 })),
    ...depProducts.map((p) => ({ url: `${SITE}/dependencies/products/${p.product_id}/`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.6 })),
  ];

  // Retired /research/players/ category pages that 301-redirect via public/_redirects.
  // A sitemap must list only canonical 200 URLs, never redirects — Google was
  // flagging these as "Page with redirect". Exclude them from the final output.
  const RETIRED_PLAYER_PATHS = new Set<string>(
    [
      'aerospace-composites-and-carbon-fibre', 'aesa-radar-and-gan-t-r-modules', 'ai-autonomy-and-target-recognition',
      'c4isr-and-network-centric-software', 'cooled-ir-focal-plane-arrays', 'counter-uas-anti-drone-systems',
      'defence-grade-semiconductors', 'electronic-warfare-and-elint', 'eo-ir-sensors-and-seekers',
      'fighter-aero-engines-gas-turbine', 'high-energy-li-ion-cells', 'hypersonics-and-scramjet-propulsion',
      'loitering-munitions', 'quantum-technologies-qkd-sensing', 'rare-earth-permanent-magnets-ndfeb',
      'small-arms-and-ammunition', 'software-defined-radio-and-secure-comms', 'submarine-air-independent-propulsion',
      'tactical-and-strategic-missiles',
    ].map((s) => `${SITE}/research/players/${s}/`),
  );

  // A sitemap must list only indexable 200 URLs. Company/manufacturer pages are
  // served noindex when they resolve to a Tier-C dossier or a thin-registry
  // record (see companyDossierMetadata), yet 117 of them were being submitted —
  // Search Console reports those as "Submitted URL marked noindex" and they
  // waste crawl budget. Mirror the page-level rule here.
  const COMPANY_ROUTE = /\/research\/(drones-uas|counter-uas|military-aerospace|space)\/(?:company|manufacturer)\/([^/]+)\/$/;
  const isNoindexCompany = (url: string): boolean => {
    const m = COMPANY_ROUTE.exec(url);
    if (!m) return false;
    const entry = loadCompanyDossier(m[2], m[1]);
    if (entry) return entry.dossier.tier === 'C';
    return Boolean(getThinRecordBySlug(m[2]));
  };
  // Atlas records with no generated page (live 404 on 2026-11-16). Remove an
  // entry once its page exists.
  const DEAD_PATHS = new Set<string>([
    '/research/drones-uas/company/aerovironment-inc-mfr-004/',
    '/research/military-aerospace/company/godrej-aerospace/',
    '/research/military-aerospace/company/ratier/',
    '/research/space/company/in-space/',
  ].map((s) => `${SITE}${s}`));

  const allRoutes = [...indCorridorRoutes, ...corridorRoutes, ...playerRoutes, ...entityRoutes, ...staticRoutes, ...reportRoutes, ...execSummaryRoutes, ...themeHubRoutes, ...seriesRoutes, ...signalRoutes, ...issueRoutes, ...corridorNodeRoutes, ...platformRoutes, ...droneEntityRoutes, ...cuasRoutes, ...aerospaceRoutes, ...spaceRoutes, ...defenceRoutes, ...depRoutes];

  return allRoutes.filter((r) => !RETIRED_PLAYER_PATHS.has(r.url as string) && !DEAD_PATHS.has(r.url as string) && !isNoindexCompany(r.url as string));
}
