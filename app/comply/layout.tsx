import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './comply.css';
import { ComplyShell } from './ComplyShell';

// Development phase: private, unlisted, never indexed. Not linked from any page,
// not in the sitemap, disallowed in robots.
export const metadata: Metadata = {
  title: 'ComplyOS (private development)',
  robots: { index: false, follow: false, nocache: true },
};

export default function ComplyLayout({ children }: { children: ReactNode }) {
  return <ComplyShell>{children}</ComplyShell>;
}
