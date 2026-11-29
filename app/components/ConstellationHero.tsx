'use client';

import { useEffect, useRef } from 'react';

export type ConstellationLens =
  | 'home' | 'signals' | 'corridors' | 'dependencies' | 'reports' | 'atlas' | 'sanket';

/**
 * Decorative "Signal Constellation" — India outline (from in.svg) with nodes grouped
 * into clusters whose domain colours rotate procedurally. Place as the first child of a
 * `position: relative` hero/header. The canvas engine and map data load lazily so they
 * never block first paint; it pauses when off-screen and honours prefers-reduced-motion.
 *
 *  lens     — which "lens" the page shows ('home' auto-cycles through all of them)
 *  showKey  — show the Domains key on wide screens (Signals + Home)
 */
export function ConstellationHero({
  lens,
  showKey = false,
}: {
  lens: ConstellationLens;
  showKey?: boolean;
}) {
  const bgRef = useRef<HTMLDivElement>(null);
  const uiRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let stop: (() => void) | undefined;
    let cancelled = false;
    const start = () => {
      import('./constellation/engine').then(({ mountConstellation }) => {
        if (cancelled || !bgRef.current || !uiRef.current) return;
        stop = mountConstellation(bgRef.current, uiRef.current, { lens, showKey });
      });
    };
    // let the page paint first
    const id = window.setTimeout(start, 300);
    return () => {
      cancelled = true;
      window.clearTimeout(id);
      stop?.();
    };
  }, [lens, showKey]);

  return (
    <>
      <div ref={bgRef} className="cx-bg" aria-hidden="true" />
      <div ref={uiRef} className="cx-ui" />
    </>
  );
}
