import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { AtlasNav } from '../../AtlasNav';
import { JsonLd, breadcrumb, SITE, ORG_REF } from '../../seo';
import { meta as cmeta, playerSlug, gridForCorridor } from '../../atlas';
import {
  PILLAR_SLUGS, PILLAR_THESIS, pillarCorridor, pillarStats, pillarPlayers,
  chokepoints, fmtMagnitude, playersByRole, crossPillarEdges,
} from '../../pillars';
import { CaptureBar, CaptureStack, SplitBar, ConcentrationChart, DependencyWeightChart } from '../../PillarVisuals';
import { WorkWithLab } from '../../../components/WorkWithLab';

export function generateStaticParams() {
  // 'defence' is served by the dedicated static route app/research/pillars/defence/
  // (the redesigned three-Atlas gateway). Exclude it here so the same path is not
  // generated twice, which would fail the static export build.
  return PILLAR_SLUGS.filter((corridor) => corridor !== 'defence').map((corridor) => ({ corridor }));
}

export async function generateMetadata({ params }: { params: Promise<{ corridor: string }> }): Promise<Metadata> {
  const { corridor } = await params;
  const c = pillarCorridor(corridor);
  if (!c) return {};
  return {
    title: `${c.label} — India’s ecosystem mapped, layer by layer | The Atlas`,
    description: PILLAR_THESIS[c.code],
    alternates: { canonical: `${SITE}/research/pillars/${corridor}/` },
  };
}

export default async function PillarPage({ params }: { params: Promise<{ corridor: string }> }) {
  const { corridor } = await params;
  const c = pillarCorridor(corridor);
  if (!c) notFound();
  const code = c.code;
  const accent = cmeta(code).accent;
  const stats = pillarStats(code);
  const cells = gridForCorridor(c.id);
  const players = pillarPlayers(code);
  const chokes = chokepoints(code);
  const roles = playersByRole(code);
  const cross = crossPillarEdges(code);

  return (
    <>
      <AtlasNav />
      <JsonLd data={[
        breadcrumb([
          { name: 'Home', path: '/' },
          { name: 'The Atlas', path: '/research/' },
          { name: 'Pillars', path: '/research/pillars/' },
          { name: c.label, path: `/research/pillars/${corridor}/` },
        ]),
        {
          '@context': 'https://schema.org', '@type': 'Dataset',
          name: `${c.label} — Techadyant Atlas pillar map`,
          description: PILLAR_THESIS[code],
          url: `${SITE}/research/pillars/${corridor}/`,
          isPartOf: { '@id': `${SITE}/#website` }, publisher: ORG_REF,
          keywords: [c.label, 'India', 'supply chain', 'import dependency', 'strategic industries'],
        },
      ]} />

      <header className="ed-page-head">
        <div className="wrap inner">
          <div className="ed-breadcrumb">
            <Link href="/">Home</Link><span className="sep">/</span>
            <Link href="/research/">The Atlas</Link><span className="sep">/</span>
            <Link href="/research/pillars/">Pillars</Link><span className="sep">/</span><span>{c.label}</span>
          </div>
          <div className="ed-kicker" style={{ color: accent }}>Pillar map</div>
          <h1>{c.label}</h1>
          <p className="lede">{PILLAR_THESIS[code]}</p>
          <div className="atlas-meta-row">
            <span><b>{stats.players}</b> players</span>
            <span><b>{stats.relationships}</b> relationships</span>
            <span><b>{stats.chokepoints}</b> chokepoints</span>
            <span><b>{stats.indiaPct}%</b> India-based</span>
          </div>
          {cells.length > 0 && <div style={{ marginTop: 18 }}><CaptureBar cells={cells} /></div>}
        </div>
      </header>

      {cells.length > 0 && (
        <section className="wrap">
          <div className="section-head-ed"><div><div className="ed-kicker">The stack</div><h2>Where India stands, layer by layer</h2></div>
            <p className="section-note">Every value-chain layer on the 0–5 capture scale — Import-dependent to Sovereign — with the sourced rationale.</p>
          </div>
          <CaptureStack cells={cells} />
        </section>
      )}

      {chokes.length > 0 && (
        <section className="wrap" style={{ background: 'var(--bg-2)' }}>
          <div className="section-head-ed"><div><div className="ed-kicker">Who holds the veto</div><h2>Chokepoints</h2></div>
            <p className="section-note">Who controls each layer, and how much — ranked by concentration.</p>
          </div>
          <ConcentrationChart chokes={chokes} />
          <DependencyWeightChart chokes={chokes} />
          <div className="pchoke-table">
            <div className="pchoke-row pchoke-h"><span>Controller</span><span>Layer / input</span><span>Share</span><span className="pchoke-note">Note</span></div>
            {chokes.slice(0, 30).map((k, i) => (
              <div key={i} className="pchoke-row">
                <span><Link href={`/research/players/${playerSlug(k.sourceId)}/`}>{k.source}</Link></span>
                <span className="pchoke-rel">{k.type === 'controls' ? 'controls' : 'depends on'} <Link href={`/research/players/${playerSlug(k.targetId)}/`}>{k.target}</Link></span>
                <span className="pchoke-mag">{fmtMagnitude(k.magnitude, k.unit) || '—'}</span>
                <span className="pchoke-note">{k.description}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {roles.length > 0 && (
        <section className="wrap">
          <div className="section-head-ed"><div><div className="ed-kicker">The ecosystem</div><h2>Players by role</h2></div>
            <Link href="/research/players/" className="see-all">All players →</Link>
          </div>
          <div style={{ marginBottom: 26 }}><SplitBar players={players} /></div>
          {roles.map((r) => (
            <div key={r.label} className="prole">
              <div className="prole-label">{r.label} <span>({r.players.length})</span></div>
              <div className="prole-chips">
                {r.players.map((p) => (
                  <Link key={p.id} href={`/research/players/${playerSlug(p.id)}/`} className={`prole-chip ${p.type_code === 'foreign_supplier' ? 'is-foreign' : p.country === 'IN' ? 'is-india' : ''}`}>{p.name}</Link>
                ))}
              </div>
            </div>
          ))}
        </section>
      )}

      {cross.length > 0 && (
        <section className="wrap" style={{ background: 'var(--bg-2)' }}>
          <div className="section-head-ed"><div><div className="ed-kicker">The moat</div><h2>Where this pillar connects</h2></div>
            <p className="section-note">Cross-pillar links only Techadyant can show — one graph, not five silos.</p>
          </div>
          <ul className="pcross" role="list">
            {cross.map((e, i) => (
              <li key={i}>
                <span className="pcross-a">{e.inThisName}</span>
                <span className="pcross-rel">{e.rel.type_label.toLowerCase()}</span>
                <Link href={`/research/players/${playerSlug(e.otherId)}/`} className="pcross-b">{e.otherName}</Link>
                <Link href={`/research/pillars/${e.otherSlug}/`} className="pcross-pill">{e.otherLabel}</Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <WorkWithLab line="Commission a deep-dive on this pillar — market and ecosystem mapping, chokepoint due-diligence or an investment-grade DPR — or license the Atlas dataset." />
    </>
  );
}
