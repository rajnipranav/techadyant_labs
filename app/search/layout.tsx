import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Search',
  description: 'Search Techadyant Labs: programmes, reports, signals, corridors and ecosystem players.',
  alternates: { canonical: 'https://labs.techadyant.com/search/' },
};

export default function SearchLayout({ children }: { children: React.ReactNode }) {
  return children;
}
