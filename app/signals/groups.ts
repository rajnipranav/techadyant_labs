// Parent categories that roll up the ~37 free-text `domain` values into a short,
// scannable filter set. The granular domain still shows on each card; only the
// filter operates on these groups. New domains must be added to a group here,
// otherwise they appear only under "All".
export const DOMAIN_GROUPS: { label: string; domains: string[] }[] = [
  { label: 'Defence & Security', domains: [
    'Defence & Dual-Use', 'Defence & Land Systems', 'Defence, Naval Systems & Strategic Technology',
    'Defence & Tactical Systems', 'Defence & Sustainment Infrastructure', 'Defence & Shipbuilding',
    'Defence Industry & Partnerships', 'Defence Industrial Base & Critical Materials',
    'Defence Diplomacy & Unmanned Systems', 'Defence Diplomacy & Maritime Security',
    'Defence AI, Cybersecurity & Digital Trust', 'Defence & Naval Autonomy', 'Defence & Naval Air Defence',
    'Defence & Maritime Surveillance', 'Defence & Long-Range Fires',
  ] },
  { label: 'Semiconductors', domains: [
    'Semiconductor Ecosystems', 'Semiconductors', 'AI, Semiconductors & Strategic Supply Chains',
  ] },
  { label: 'Critical Minerals & Materials', domains: [
    'Critical Minerals & Materials', 'Critical Minerals & Strategic Materials',
    'Critical Minerals & Advanced Materials', 'Energy Storage & Strategic Manufacturing',
  ] },
  { label: 'Strategic Tech & Sovereignty', domains: [
    'Strategic Technology', 'Trade & Strategic Technology', 'Enterprise & Tech Sovereignty',
  ] },
  { label: 'AI & Compute', domains: [
    'AI Infrastructure', 'Artificial Intelligence & Compute', 'AI', 'Infrastructure & AI Hardware',
  ] },
  { label: 'Manufacturing & Supply Chains', domains: [
    'Critical Manufacturing Dependencies', 'Solar & Clean-Energy Manufacturing',
    'Infrastructure & Heavy Manufacturing',
  ] },
  { label: 'Infrastructure & Logistics', domains: [
    'Industrial Corridors', 'Logistics & Mobility', 'Infrastructure & Multimodal Logistics',
  ] },
  { label: 'Space', domains: ['Space & Launch Systems', 'Space & Human Spaceflight'] },
];

export const GROUP_OF: Record<string, string> = Object.fromEntries(
  DOMAIN_GROUPS.flatMap((g) => g.domains.map((d) => [d, g.label])),
);
