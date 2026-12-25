import Link from 'next/link';

export interface IndexItem { k: string; v: string; href: string }

/** One slim row of platform counts, so breadth shows in a single glance. */
export function IndexLine({ items }: { items: IndexItem[] }) {
  return (
    <nav className="hm-index" aria-label="The platform">
      <ul className="wrap">
        {items.map((it) => (
          <li key={it.k}>
            <Link href={it.href}>
              {it.k} <b>{it.v}</b>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
