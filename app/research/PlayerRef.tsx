import Link from 'next/link';
import type { CSSProperties, ReactNode } from 'react';
import { playerSlug, playerBySlug } from './atlas';

// True when a player detail page actually exists for this entity id. Player pages
// are generated only for entries in the players dataset, but the dependency/graph
// data references entities that have no page of their own — linking to those is
// what produced the 404s (e.g. /research/players/synopsys/).
export function playerHasPage(id: string): boolean {
  return !!playerBySlug(playerSlug(id));
}

// Links to a player page when one exists; otherwise renders the name as plain
// text (keeping the same className/style) so referenced-but-unbuilt entities
// never dead-end on a 404.
export function PlayerRef({
  id,
  className,
  style,
  children,
}: {
  id: string;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  if (playerHasPage(id)) {
    return (
      <Link href={`/research/players/${playerSlug(id)}/`} className={className} style={style}>
        {children}
      </Link>
    );
  }
  return (
    <span className={className} style={style}>
      {children}
    </span>
  );
}
