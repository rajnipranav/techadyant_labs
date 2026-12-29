import { SHOW_COMPLYOS } from './lib/flags';
import type { Metadata } from 'next';
import { Inter, JetBrains_Mono, Source_Serif_4 } from 'next/font/google';
import Link from 'next/link';
import './globals.css';
import { ThemeProvider } from './components/ThemeProvider';
import { ThemeToggle } from './components/ThemeToggle';
import { AuthProvider } from './components/AuthProvider';
import { AuthControls } from './components/AuthControls';
import { AuthModal } from './components/AuthModal';
import { MobileNav } from './components/MobileNav';
import { MastheadSearch } from './components/MastheadSearch';
import { Clarity } from './components/Clarity';
import { ClickTracking } from './components/ClickTracking';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const jetbrainsMono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-jetbrains', display: 'swap' });
const sourceSerif = Source_Serif_4({
  subsets: ['latin'],
  variable: '--font-source-serif',
  display: 'swap',
  style: ['normal', 'italic'],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://labs.techadyant.com'),
  title: {
    default: 'Techadyant Labs — Strategic intelligence on India’s industrial systems',
    // No brand suffix: Google already shows the site name above every result, and
    // the 18-character suffix pushed 87% of page titles past the ~60-character
    // truncation point (Nov 2026 audit). Pages that want the brand name it themselves.
    template: '%s',
  },
  description:
    'Independent strategic intelligence on India’s industrial transformation, infrastructure systems, semiconductors, AI infrastructure and second-order economic change.',
  icons: {
    // Unified brand favicon shared with the main Techadyant site
    icon: [
      { url: 'https://i.ibb.co/rfwZ4YPq/white-monogram-01.png', type: 'image/png' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
    ],
    apple: 'https://i.ibb.co/rfwZ4YPq/white-monogram-01.png',
    shortcut: 'https://i.ibb.co/rfwZ4YPq/white-monogram-01.png',
  },
  openGraph: {
    type: 'website',
    siteName: 'Techadyant Labs',
    title: 'Techadyant Labs — Strategic intelligence on India’s industrial systems',
    description:
      'Independent strategic intelligence on India’s industrial transformation, infrastructure systems and emerging technologies.',
    images: [{ url: '/og/default.png', width: 1200, height: 630, alt: 'Techadyant Labs — strategic intelligence on India’s industrial systems' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Techadyant Labs — Strategic intelligence on India’s industrial systems',
    description:
      'Independent strategic intelligence on India’s industrial transformation, infrastructure systems and emerging technologies.',
    images: ['/og/default.png'],
  },
};

type NavItem = { href: string; label: string; children?: { href: string; label: string }[] };
const NAV_LINKS: NavItem[] = [
  { href: '/reports/', label: 'Reports' },
  { href: '/signals/', label: 'Signals' },
  {
    href: '/research/',
    label: 'Atlas',
    children: [
      { href: '/corridors/', label: 'Corridors' },
      { href: '/dependencies/', label: 'Dependencies' },
    ],
  },
  { href: '/newsletter/', label: 'Sanket' },
  { href: '/services/', label: 'Services' },
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        {/* Ahrefs Web Analytics */}
        <script src="https://analytics.ahrefs.com/analytics.js" data-key="Y7lh3MfNTHQxHSi1yMvaYg" async></script>
        {/* Google tag (gtag.js) */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-916MZ965VB"></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-916MZ965VB');`,
          }}
        />
        {/* Site-level entity graph: makes "Techadyant Labs" a recognised entity for
            search + AI engines (E-E-A-T / GEO). Includes LocalBusiness for
            Google Business Profile / local SEO (service-area business). */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@graph': [
                {
                  '@type': 'Organization',
                  '@id': 'https://labs.techadyant.com/#org',
                  name: 'Techadyant Labs',
                  url: 'https://labs.techadyant.com',
                  logo: 'https://labs.techadyant.com/logo.png',
                  description:
                    'Independent, India-first strategic-intelligence research on the industrial systems of India — semiconductors, AI infrastructure, critical minerals, defence, and enterprise/technology sovereignty.',
                  knowsAbout: [
                    'India semiconductor industry',
                    'enterprise software sovereignty',
                    'AI infrastructure',
                    'critical minerals',
                    'India technology policy',
                    'industrial strategy',
                  ],
                  sameAs: ['https://techadyant.com', 'https://www.youtube.com/@techadyantlabs'],
                },
                {
                  '@type': 'LocalBusiness',
                  '@id': 'https://labs.techadyant.com/#localbusiness',
                  name: 'Techadyant Labs',
                  url: 'https://labs.techadyant.com',
                  logo: 'https://labs.techadyant.com/logo.png',
                  description:
                    'Independent strategic intelligence platform focused on India\'s industrial transformation, infrastructure systems and emerging strategic technologies. Commission bespoke research and Detailed Project Reports (DPRs).',
                  email: 'labs@techadyant.com',
                  address: {
                    '@type': 'PostalAddress',
                    streetAddress: 'House No. 550 (A), Datta Galli, Vadagaon, M. Vadgaon',
                    addressLocality: 'Belagavi',
                    addressRegion: 'Karnataka',
                    postalCode: '590005',
                    addressCountry: 'IN',
                  },
                  areaServed: {
                    '@type': 'Country',
                    name: 'India',
                  },
                  priceRange: '$$$',
                  currenciesAccepted: 'INR',
                  paymentAccepted: 'Bank Transfer, UPI',
                  openingHoursSpecification: [
                    {
                      '@type': 'OpeningHoursSpecification',
                      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
                      opens: '09:00',
                      closes: '18:00',
                    },
                  ],
                  knowsAbout: [
                    'India semiconductor industry',
                    'enterprise software sovereignty',
                    'AI infrastructure',
                    'critical minerals',
                    'India technology policy',
                    'industrial strategy',
                    'defence manufacturing',
                    'detailed project reports',
                  ],
                  sameAs: ['https://techadyant.com', 'https://www.youtube.com/@techadyantlabs'],
                  parentOrganization: { '@id': 'https://labs.techadyant.com/#org' },
                },
                {
                  '@type': 'WebSite',
                  '@id': 'https://labs.techadyant.com/#website',
                  url: 'https://labs.techadyant.com',
                  name: 'Techadyant Labs',
                  inLanguage: 'en-IN',
                  publisher: { '@id': 'https://labs.techadyant.com/#org' },
                  potentialAction: {
                    '@type': 'SearchAction',
                    target: {
                      '@type': 'EntryPoint',
                      urlTemplate: 'https://labs.techadyant.com/search/?q={search_term_string}',
                    },
                    'query-input': 'required name=search_term_string',
                  },
                },
              ],
            }),
          }}
        />
      </head>
      <body className={`${inter.variable} ${jetbrainsMono.variable} ${sourceSerif.variable}`}>
        <ThemeProvider>
          <ClickTracking />
          <AuthProvider>
            {/* Masthead */}
            <header className="masthead" role="banner">
              <div className="masthead-inner">
                <Link href="/" className="masthead-brand" aria-label="Techadyant Labs — home">
                  <img className="mark-img" src="https://i.ibb.co/rfwZ4YPq/white-monogram-01.png" alt="Techadyant Labs" width={26} height={26} />
                  <span className="wordmark">
                    <b>Techadyant</b> <span className="dim">Labs</span>
                  </span>
                </Link>

                <ul className="masthead-nav" role="list">
                  {NAV_LINKS.map((item) => (
                    <li key={item.href} className={item.children ? 'has-sub' : undefined}>
                      <Link href={item.href}>
                        {item.label}
                        {item.children ? <span className="nav-caret" aria-hidden="true">▾</span> : null}
                      </Link>
                      {item.children ? (
                        <ul className="nav-sub" role="list">
                          {item.children.map((c) => (
                            <li key={c.href}><Link href={c.href}>{c.label}</Link></li>
                          ))}
                        </ul>
                      ) : null}
                    </li>
                  ))}
                </ul>

                <div className="masthead-actions">
                  <MastheadSearch />
                  <Link href="/search/" className="masthead-search-icon" aria-label="Search">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
                  </Link>
                  <ThemeToggle />
                  <Link href="/engage/" className="btn-subscribe">Get Sanket</Link>
                  <AuthControls />
                  <MobileNav links={NAV_LINKS} />
                </div>
              </div>
            </header>

            {/* Content */}
            <main id="main-content">{children}</main>

            {/* Publication footer */}
            <footer className="pub-footer">
              <div className="pub-footer-inner">
                <div className="pf-brand">
                  <Link href="/" aria-label="Techadyant Labs — home">
                    <img className="mark-img" src="https://i.ibb.co/rfwZ4YPq/white-monogram-01.png" alt="Techadyant Labs" width={26} height={26} />
                    <span className="wordmark">Techadyant Labs</span>
                  </Link>
                  <p className="pf-tagline">
                    Independent strategic intelligence on India’s industrial transformation,
                    infrastructure systems and emerging technologies.
                  </p>
                  <p className="pf-tagline">
                    An editorially independent research unit within{' '}
                    <a href="https://techadyant.com">Techadyant</a> — engineering high-reliability
                    systems for India’s defence, national security and critical infrastructure.
                  </p>
                </div>

                <div>
                  <h4>Publication</h4>
                  <ul role="list">
                    <li><Link href="/reports/">Reports</Link></li>
                    <li><Link href="/videos/">Videos</Link></li>
                    <li><Link href="/corridors/">Corridors</Link></li>
                    <li><Link href="/signals/">Signals</Link></li>
                    <li><Link href="/newsletter/">Sanket</Link></li>
                    <li><Link href="/research/">The Atlas</Link></li>
                    <li><Link href="/research/programmes/">Infrastructure programmes</Link></li>
                  </ul>
                </div>

                <div>
                  <h4>Ecosystems</h4>
                  <ul role="list">
                    <li><Link href="/research/dependencies/#semiconductors">Semiconductors</Link></li>
                    <li><Link href="/research/dependencies/#critical-minerals">Critical minerals</Link></li>
                    <li><Link href="/research/dependencies/#ai-infrastructure">AI infrastructure</Link></li>
                    <li><Link href="/research/dependencies/#enterprise-software">Enterprise software</Link></li>
                  </ul>
                </div>

                <div>
                  <h4>Platform</h4>
                  <ul role="list">
                    <li><Link href="/engage/"><strong>Engage</strong></Link></li>
                    <li><Link href="/about/">About the platform</Link></li>
                    <li><Link href="/methodology/">Methodology</Link></li>
                    <li><Link href="/services/">Commission research</Link></li>
                    {SHOW_COMPLYOS && <li><Link href="/comply2/">ComplyOS: compliance tracker</Link></li>}
                    <li><Link href="/licensing/">Team &amp; institutional licensing</Link></li>
                    <li><Link href="/patrons/">Support independent research</Link></li>
                    <li><Link href="/shape/">Shape Techadyant</Link></li>
                    <li><Link href="/contact/">Contact</Link></li>
                    <li><Link href="/methodology/#independence">Independence policy</Link></li>
                    <li><Link href="/account/">Account</Link></li>
                    <li><Link href="/#subscribe">Subscribe</Link></li>
                    <li><a href="https://techadyant.com">Techadyant — main site</a></li>
                    <li><a href="https://www.youtube.com/@techadyantlabs" target="_blank" rel="noopener">YouTube</a></li>
                    <li
                      dangerouslySetInnerHTML={{
                        __html:
                          '<!--email_off--><a href="mailto:labs@techadyant.com">labs@techadyant.com</a><!--/email_off-->',
                      }}
                    />
                  </ul>
                </div>

                <div>
                  <h4>Legal</h4>
                  <ul role="list">
                    <li><Link href="/support/">Support</Link></li>
                    <li><Link href="/corrections/">Corrections &amp; updates</Link></li>
                    <li><Link href="/refund/">Refund &amp; cancellation</Link></li>
                    <li><Link href="/terms/">Terms</Link></li>
                    <li><Link href="/privacy/">Privacy</Link></li>
                  </ul>
                </div>
              </div>

              <div className="pub-footer-bottom">
                <p>
                  <span className="tricolor" aria-hidden="true" />
                  © {new Date().getFullYear()} Techadyant Labs. India-first strategic research.
                </p>
                <p>Editorially independent · Reader-supported · No sponsored coverage</p>
              </div>
            </footer>

            <AuthModal />
            <Clarity />
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
