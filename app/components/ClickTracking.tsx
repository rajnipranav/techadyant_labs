'use client';

import { useEffect } from 'react';
import { track } from '../lib/track';

/** One listener for links marked data-track, so server components can be tracked. */
export function ClickTracking() {
  useEffect(() => {
    function onClick(e: MouseEvent) {
      const a = (e.target as Element | null)?.closest?.('a[data-track]');
      if (!a) return;
      track(a.getAttribute('data-track')!, { link_url: a.getAttribute('href'), block: a.getAttribute('data-block') });
    }
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, []);
  return null;
}
