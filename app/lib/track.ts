/** Send a GA4 event. Does nothing when gtag is blocked or not loaded. */
export function track(event: string, params: Record<string, unknown> = {}) {
  try {
    const g = (window as any).gtag;
    if (typeof g === 'function') g('event', event, params);
  } catch {}
}
