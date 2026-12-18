// Launch switch for ComplyOS promotion (cards, footer link). Off by default.
// Turn on by setting NEXT_PUBLIC_SHOW_COMPLYOS=1 in the Cloudflare Pages build environment, then redeploy.
// Do this only after the rule library is published and the approved-list restriction is lifted.
export const SHOW_COMPLYOS = process.env.NEXT_PUBLIC_SHOW_COMPLYOS === '1';
