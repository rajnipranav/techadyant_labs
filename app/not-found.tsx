import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Page not found — Techadyant Labs',
  description:
    'That page could not be found. Explore the Techadyant Labs Atlas of India’s industrial systems: corridors, import dependencies, suppliers, signals and reports.',
  robots: { index: false, follow: true },
};

const LINKS: { href: string; label: string; sub: string }[] = [
  { href: '/research/', label: 'The Atlas', sub: 'India’s industrial systems, mapped' },
  { href: '/corridors/', label: 'Industrial Corridors', sub: '11 national corridors & their nodes' },
  { href: '/research/suppliers/', label: 'Supplier Directory', sub: 'CNC, PCB, composites, precision machining' },
  { href: '/dependencies/', label: 'Import Dependency Index', sub: 'What India still imports, and from where' },
  { href: '/signals/', label: 'Strategic Signals', sub: 'The latest industrial & defence signals' },
  { href: '/reports/', label: 'Reports', sub: 'Long-form strategic intelligence' },
];

export default function NotFound() {
  return (
    <section className="wrap" style={{ padding: '72px 0 96px', maxWidth: 820 }}>
      <div
        style={{
          fontSize: 13,
          letterSpacing: '.08em',
          textTransform: 'uppercase',
          color: 'var(--text-dim)',
          marginBottom: 10,
        }}
      >
        Error 404
      </div>
      <h1 style={{ fontSize: 34, lineHeight: 1.15, margin: '0 0 12px' }}>
        This page couldn’t be found
      </h1>
      <p
        style={{
          fontSize: 16,
          lineHeight: 1.7,
          color: 'var(--text-dim)',
          maxWidth: 620,
          marginBottom: 28,
        }}
      >
        The page you’re looking for may have moved, been renamed, or never
        existed. Here’s where most readers go next — or use the search box in the
        header to find a company, corridor, programme or report.
      </p>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
          gap: 12,
          marginBottom: 32,
        }}
      >
        {LINKS.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            style={{
              display: 'block',
              padding: '14px 16px',
              border: '1px solid var(--border, rgba(128,128,128,.25))',
              borderRadius: 10,
              textDecoration: 'none',
            }}
          >
            <div style={{ fontWeight: 600, marginBottom: 4 }}>{l.label}</div>
            <div style={{ fontSize: 13, color: 'var(--text-dim)' }}>{l.sub}</div>
          </Link>
        ))}
      </div>

      <Link href="/" style={{ fontWeight: 600 }}>
        ← Back to the homepage
      </Link>
    </section>
  );
}
