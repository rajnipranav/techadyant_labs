import Link from 'next/link';
import { CorridorMap } from '../../corridors/CorridorMap';
import { corridorsOrdered, meta, rollup } from '../../research/atlas';

/** Corridors, dependencies and the Atlas in one band. */
export function MapBand({ corridors, nodes }: { corridors: number; nodes: number }) {
  return (
    <section className="hm-sec" aria-labelledby="map-h">
      <div className="wrap">
        <div className="section-head-ed">
          <div>
            <div className="ed-kicker">{corridors} corridors · {nodes} deep-researched nodes</div>
            <h2 id="map-h">India’s industrial map</h2>
          </div>
        </div>
        <div className="hm-map">
          <div className="hm-map-fig">
            <CorridorMap navigate={false} field={false} />
          </div>
          <div>
            <h3 className="hm-map-h">The layers India still imports</h3>
            <p className="hm-map-note">
              Value-chain layers that are import-dependent or nascent, by ecosystem. A longer bar means less Indian ownership.
            </p>
            <ul className="hm-deps">
              {corridorsOrdered.map((c) => {
                const r = rollup(c.id);
                const pct = r.cells ? Math.round((r.importDependent / r.cells) * 100) : 0;
                return (
                  <li key={c.code}>
                    <Link href={`/research/dependencies/#${meta(c.code).slug}`}>
                      <span>{c.label}</span>
                      <span className="hm-dep-n">{r.importDependent}/{r.cells} layers</span>
                      <span className="hm-dep-bar"><i style={{ width: `${pct}%` }} /></span>
                    </Link>
                  </li>
                );
              })}
            </ul>
            <p className="hm-links">
              <Link href="/corridors/">Corridors →</Link>
              <Link href="/research/dependencies/">Dependency atlas →</Link>
              <Link href="/research/">Atlas →</Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
