import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './tools.css';

// Held out of search until the rule content has had a professional review (see tools/lib/engine.ts).
export const metadata: Metadata = {
  title: 'Free Business Tools (draft)',
  robots: { index: false, follow: true },
};

export default function ToolsLayout({ children }: { children: ReactNode }) {
  return <div className="tl-wrap">{children}</div>;
}
