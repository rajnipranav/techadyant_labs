import Link from 'next/link';
import { researchDocs } from '../lib/researchIndex';

/** "In our signals and reports" on a player page: everything that names it. */
export function PlayerMentions({ playerId }: { playerId: string }) {
  const hits = researchDocs()
    .filter((d) => d.ids.has(playerId))
    .sort((a, b) => Number(b.kind === 'Report') - Number(a.kind === 'Report') || b.date.localeCompare(a.date));
  if (!hits.length) return null;
  const shown = [...hits.filter((h) => h.kind === 'Report').slice(0, 6), ...hits.filter((h) => h.kind === 'Signal').slice(0, 8)];

  return (
    <>
      <h2 className="player-h2">In our signals and reports</h2>
      <ul className="player-edges" role="list">
        {shown.map((d) => (
          <li key={d.href} className="player-edge">
            <span className="pe-verb">{d.kind}</span>
            <Link href={d.href} className="pe-other" data-track="related_click" data-block="player-mentions">{d.title}</Link>
          </li>
        ))}
      </ul>
      {hits.length > shown.length ? <p className="note-fine">And {hits.length - shown.length} earlier mentions.</p> : null}
    </>
  );
}
