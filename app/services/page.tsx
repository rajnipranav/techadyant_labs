import type { Metadata } from 'next';
import Link from 'next/link';
import { ServicesHero } from '../components/services/ServicesHero';
import { OffersBand } from '../components/services/OffersBand';
import { EngagementTable } from '../components/services/EngagementTable';
import { SampleWork } from '../components/services/SampleWork';
import { ProcessRule } from '../components/services/ProcessRule';
import { IndependenceList } from '../components/services/IndependenceList';
import { EnquiryBand } from '../components/services/EnquiryBand';
import { ENGAGEMENTS } from '../components/services/engagements';
import { IndexLine, type IndexItem } from '../components/home/IndexLine';
import { reports } from '../reports/data';
import { signals } from '../signals/data';
import { corridors } from '../corridors/data';
import { ATLAS_ECOSYSTEMS_COUNT } from '../research/extra-ecosystems';
import { SHOW_COMPLYOS } from '../lib/flags';

const URL = 'https://labs.techadyant.com/services/';

export const metadata: Metadata = {
  title: 'Commission research & DPRs',
  description:
    'Commission bespoke strategic research and Detailed Project Reports (DPRs) for technology, industrial and strategic projects — independent, systems-level analysis from Techadyant Labs.',
  alternates: { canonical: URL },
};

// Counts come from the data modules at build time, so they cannot go stale.
const PROOF_LINE: IndexItem[] = [
  { k: 'Published reports', v: `${reports.filter((r) => r.status === 'published').length}`, href: '/reports/' },
  { k: 'Corridors', v: `${corridors.length}`, href: '/corridors/' },
  { k: 'Signals', v: `${signals.filter((s) => s.status === 'live').length}`, href: '/signals/' },
  { k: 'Ecosystems mapped', v: `${ATLAS_ECOSYSTEMS_COUNT}`, href: '/research/' },
];

const SERVICES_LD = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': `${URL}#service`,
  name: 'Techadyant Labs — commissioned research and DPRs',
  url: URL,
  email: 'labs@techadyant.com',
  parentOrganization: { '@type': 'Organization', name: 'Techadyant Labs', url: 'https://labs.techadyant.com/' },
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Engagement types',
    itemListElement: ENGAGEMENTS.map((e) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: e.k, description: e.v },
    })),
  },
};

export default function ServicesPage() {
  return (
    <div className="services">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SERVICES_LD) }} />
      <ServicesHero />
      <IndexLine items={PROOF_LINE} />
      <OffersBand />
      <EngagementTable />
      <SampleWork />
      <ProcessRule />
      <IndependenceList />
      <EnquiryBand />
      {SHOW_COMPLYOS && (
        <aside className="sv-also wrap">
          Also from Techadyant: ComplyOS India, a compliance tracker for new and established companies.{' '}
          <Link href="/comply2/">Open ComplyOS →</Link>
        </aside>
      )}
    </div>
  );
}
