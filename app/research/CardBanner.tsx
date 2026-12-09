// Banner image for an Atlas pillar card. Server component. Renders the pillar's
// cinematic header image (public/atlas-cards/<slug>.webp) flush to the top of the
// card, with a gradient that fades into the card background so the title and
// strip stay legible. Renders nothing for a slug with no image, so cards without
// one fall back cleanly to the strip-only layout.
const CARD_IMAGE_SLUGS = new Set([
  'semiconductors', 'critical-minerals', 'ai-infrastructure', 'defence',
  'enterprise-software', 'ai-medtech', 'unmanned-systems', 'counter-uas',
  'military-aerospace', 'space', 'high-altitude-defence',
]);

export function CardBanner({ slug }: { slug: string }) {
  if (!CARD_IMAGE_SLUGS.has(slug)) return null;
  return (
    <div className="atlas-card-banner" aria-hidden="true">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/atlas-cards/${slug}.webp`} alt="" loading="lazy" width={1000} height={562} />
    </div>
  );
}
