import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import '../comply/comply.css';
import './comply2.css';
import { Shell } from './Shell';

// Development phase: private, unlisted, never indexed. Not linked from any public page.
export const metadata: Metadata = {
  title: 'ComplyOS v2 (private development)',
  robots: { index: false, follow: false, nocache: true },
};
export default function Layout({ children }: { children: ReactNode }) { return <Shell>{children}</Shell>; }
