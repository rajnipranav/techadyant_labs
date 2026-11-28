import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { corridors, CLASS_COLOR } from '../../data';
import { deepFor, nodeBySlugs, allCorridorNodePairs, STAGE } from '../../node-data';
import CorridorGLMap from '../../CorridorGLMap';
import { pullsFor } from '../../opportunity';
import { corridorFeatures, nodeFeatures } from '../../corridor-geojson';
import { JsonLd, breadcrumb, faqLd, SITE } from '../../../research/seo';
import { CorridorNodeDossierLink } from '../../../research/industrial/Backlinks';
import { ResearchVideo } from '../../../components/ResearchVideo';
import { videosFor } from '../../../lib/videos';

export function generateStaticParams() {
  return allCorridorNodePairs().map((p) => ({ slug: p.corridor, node: p.node }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string; node: string }> }): Promise<Metadata> {
  const { slug, node } = await params;
  const n = nodeBySlugs(slug, node);
  if (!n) return { title: 'Industrial Node Profile' };
  const cor = corridors.find((c) => c.slug === slug);
  const sectorKw = String(n.sectors).split(',').map((x) => x.trim()).filter(Boolean);
  const statBits = [
    n.areaAc != null && `${n.areaAc.toLocaleString('en-IN')} acres`,
    n.investmentCr != null && `₹${n.investmentCr.toLocaleString('en-IN')} cr investment`,
    n.jobs != null && `${n.jobs.toLocaleString('en-IN')} jobs`,
  ].filter(Boolean).join(', ');

  const nodeName = n.name.replace(/ \(.*/, '');
  const title = `${nodeName} (${n.state}) — ${cor?.abbr ?? 'Corridor'} Node: ${STAGE[n.stage].label} [2026]`;
  const metaDesc = `${nodeName} industrial node, ${n.state}: ${statBits ? statBits + '. ' : ''}${STAGE[n.stage].label}. ${cor?.name ?? ''} anchor. Sectors: ${sectorKw.slice(0, 3).join(', ')}.`.replace(/\s+/g, ' ').trim().slice(0, 158);
  const nodeUrl = `https://labs.techadyant.com/corridors/${slug}/${node}/`;
  return {
    title,
    description: metaDesc,
    keywords: [n.name, `${n.name} ${cor?.abbr ?? ''}`.trim(), `${n.state} industrial corridor`, cor?.name ?? '', 'NICDP', 'industrial node', ...sectorKw, ...((n.companies ?? []).map((c) => c.name))].filter(Boolean) as string[],
    alternates: { canonical: nodeUrl },
    openGraph: {
      title,
      description: metaDesc,
      url: nodeUrl,
      type: 'article',
      siteName: 'Techadyant Labs',
      images: [{ url: '/og/default.png', width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: metaDesc,
      images: ['/og/default.png'],
    },
  };
}

const inr = (cr?: number) => (cr == null ? null : cr >= 100000 ? `₹${(cr / 100000).toFixed(2)} lakh cr` : `₹${cr.toLocaleString('en-IN')} cr`);

export default async function NodePage({ params }: { params: Promise<{ slug: string; node: string }> }) {
  const { slug, node } = await params;
  const n = nodeBySlugs(slug, node);
  const cor = corridors.find((c) => c.slug === slug);
  const deep = deepFor(slug);
  if (!n || !cor || !deep) notFound();

  const nodeVideos = videosFor('corridor', node);
  const accent = CLASS_COLOR[cor.cls];
  const st = STAGE[n.stage];
  const idx = deep.nodes.findIndex((x) => x.slug === node);
  const prev = deep.nodes[idx - 1], next = deep.nodes[idx + 1];

  const stats = [
    n.areaAc != null && { label: 'Area', value: `${n.areaAc.toLocaleString('en-IN')} acres` },
    n.projectCostCr != null && { label: 'Trunk-infra cost', value: inr(n.projectCostCr) },
    n.investmentCr != null && { label: 'Investment potential', value: inr(n.investmentCr) },
    n.jobs != null && { label: 'Projected jobs', value: n.jobs.toLocaleString('en-IN') },
  ].filter(Boolean) as { label: string; value: string }[];

  const placeLd = {
    '@context': 'https://schema.org', '@type': 'Place', name: n.name,
    address: { '@type': 'PostalAddress', addressRegion: n.state, addressCountry: 'IN' },
    description: n.summary[0],
    url: `${SITE}/corridors/${slug}/${node}/`,
    containedInPlace: { '@type': 'Place', name: cor.name },
    keywords: [n.sectors, ...((n.companies ?? []).map((c) => c.name))].join(', '),
    additionalProperty: [
      n.areaAc != null && { '@type': 'PropertyValue', name: 'Planned area (acres)', value: n.areaAc },
      n.investmentCr != null && { '@type': 'PropertyValue', name: 'Investment potential (INR crore)', value: n.investmentCr },
      n.jobs != null && { '@type': 'PropertyValue', name: 'Projected jobs', value: n.jobs },
      { '@type': 'PropertyValue', name: 'Development stage', value: st.label },
    ].filter(Boolean),
  };
  const orgLd = (n.companies ?? []).map((co) => ({
    '@context': 'https://schema.org', '@type': 'Organization', name: co.name,
    ...(co.sector ? { description: co.sector } : {}),
    location: { '@type': 'Place', name: n.name, address: { '@type': 'PostalAddress', addressRegion: n.state, addressCountry: 'IN' }, containedInPlace: { '@type': 'Place', name: cor.name } },
  }));
  const pulls = pullsFor(n.sectors);
  const faqs: { q: string; a: string }[] = [
    { q: `What is the status of ${n.name}?`, a: `${n.name} in ${n.state} is ${st.label.toLowerCase()} (${n.statusLabel}) on India’s ${cor.name}. ${n.summary[0]}` },
  ];
  if (n.companies && n.companies.length) {
    faqs.push({ q: `Which companies are investing in ${n.name}?`, a: n.companies.map((co) => `${co.name}${co.sector ? ` (${co.sector})` : ''}${(co.commitment ?? co.note) ? ` — ${co.commitment ?? co.note}` : ''}`).join('; ') + '.' });
  } else if (n.industries && n.industries.length) {
    faqs.push({ q: `What industries are coming up at ${n.name}?`, a: `${n.industries.join(', ')}. (No anchor tenants are publicly named at this stage.)` });
  }
  if (stats.length) {
    faqs.push({ q: `How big is ${n.name} and what is the investment?`, a: stats.map((s) => `${s.label}: ${s.value}`).join('; ') + '. Figures are official projections or verified allotments where available.' });
  }
  if (n.developer) {
    faqs.push({ q: `Who is developing ${n.name}?`, a: n.developer });
  }
  faqs.push({ q: `What sectors does ${n.name} target?`, a: `${n.sectors}.` });
  const crumb = breadcrumb([
    { name: 'Home', path: '/' }, { name: 'Corridors', path: '/corridors/' },
    { name: cor.abbr, path: `/corridors/${slug}/` }, { name: n.name, path: `/corridors/${slug}/${node}/` },
  ]);

  return (
    <>
      <JsonLd data={[crumb, placeLd, faqLd(faqs), ...orgLd]} />
      <header className="ed-page-head" style={{ ['--accent' as string]: accent }}>
        <div className="wrap inner">
          <div className="ed-breadcrumb">
            <Link href="/">Home</Link><span className="sep">/</span>
            <Link href="/corridors/">Corridors</Link><span className="sep">/</span>
            <Link href={`/corridors/${slug}/`}>{cor.abbr}</Link><span className="sep">/</span><span>{n.name}</span>
          </div>
          <h1>{n.name}</h1>
          <div className="node-head-meta">
            <span className="node-stage" style={{ color: st.color, borderColor: st.color }}>{st.label}</span>
            <span className="node-state">{n.state}</span>
            <span className="node-status-detail">{n.statusLabel}</span>
          </div>
        </div>
      </header>

      {stats.length > 0 && (
        <section className="wrap">
          <div className="node-stats">
            {stats.map((s) => (
              <div key={s.label} className="node-stat"><span className="ns-v" style={{ color: accent }}>{s.value}</span><span className="ns-l">{s.label}</span></div>
            ))}
          </div>
        </section>
      )}

      {/* Dholera has its own dedicated opportunity map below, so the corridor context map is redundant there. */}
      {!(slug === 'delhi-mumbai' && (node === 'dholera-sir' || node === 'auric-shendra-bidkin' || node === 'iitgnl-greater-noida')) && !(slug === 'chennai-bengaluru' && node === 'tumakuru') && (
        <section className="wrap">
          <CorridorGLMap corridors={corridorFeatures()} nodes={nodeFeatures()} focus={slug} focusNode={node} compact />
        </section>
      )}

      {slug === 'delhi-mumbai' && node === 'dholera-sir' && (
        <section className="wrap">
          <div className="dholera-embed">
            <div className="de-head">
              <h2>Dholera opportunity map</h2>
              <p>
                Anchor projects plotted on satellite imagery. Select one to open the supplier ecosystem and
                opportunity surface it pulls, or toggle the 2010&ndash;2040 draft development plan to read the
                planned zoning beneath.{' '}
                <a href="/maps/dholera-sir/" target="_blank" rel="noopener noreferrer">Open full screen &#8599;</a>
              </p>
            </div>
            <iframe
              src="/maps/dholera-sir/"
              title="Dholera SIR industrial intelligence and opportunity map"
              loading="lazy"
            />
          </div>
        </section>
      )}

      {slug === 'delhi-mumbai' && node === 'auric-shendra-bidkin' && (
        <section className="wrap">
          <div className="dholera-embed">
            <div className="de-head">
              <h2>AURIC opportunity map</h2>
              <p>
                Anchor projects and the surrounding Aurangabad auto belt on satellite imagery. Select an anchor to
                open the supplier ecosystem and opportunity surface it pulls. All positions are approximate regional
                context, not survey data.{' '}
                <a href="/maps/auric-shendra-bidkin/" target="_blank" rel="noopener noreferrer">Open full screen &#8599;</a>
              </p>
            </div>
            <iframe
              src="/maps/auric-shendra-bidkin/"
              title="AURIC Shendra-Bidkin industrial intelligence and opportunity map"
              loading="lazy"
            />
          </div>
        </section>
      )}

      {slug === 'delhi-mumbai' && node === 'iitgnl-greater-noida' && (
        <section className="wrap">
          <div className="dholera-embed">
            <div className="de-head">
              <h2>IITGNL opportunity map</h2>
              <p>
                Anchor projects and the NCR context (Bodaki railhead, Dadri DFC junction, Jewar airport) on satellite
                imagery. Select an anchor to open the supplier ecosystem and opportunity surface it pulls. All
                positions are approximate regional context, not survey data.{' '}
                <a href="/maps/iitgnl-greater-noida/" target="_blank" rel="noopener noreferrer">Open full screen &#8599;</a>
              </p>
            </div>
            <iframe
              src="/maps/iitgnl-greater-noida/"
              title="IITGNL Greater Noida industrial intelligence and opportunity map"
              loading="lazy"
            />
          </div>
        </section>
      )}

      {slug === 'chennai-bengaluru' && node === 'tumakuru' && (
        <section className="wrap">
          <div className="dholera-embed">
            <div className="de-head">
              <h2>Tumakuru opportunity map</h2>
              <p>
                The machine-tool park, the Japanese enclaves and Havells on satellite imagery, with Bengaluru and
                Tumakuru-city context. Select an anchor to open the supplier ecosystem and opportunity surface it
                pulls. All positions are approximate regional context, not survey data.{' '}
                <a href="/maps/tumakuru/" target="_blank" rel="noopener noreferrer">Open full screen &#8599;</a>
              </p>
            </div>
            <iframe
              src="/maps/tumakuru/"
              title="Tumakuru node industrial intelligence and opportunity map"
              loading="lazy"
            />
          </div>
        </section>
      )}

      {nodeVideos.map(({ video, related, heading, note }) => (
        <section key={video.id} className="wrap" id={`watch-${video.id}`} aria-labelledby={`v-${video.slug}`}>
          <div className="section-head-ed">
            <div><div className="ed-kicker">Watch · {video.durationLabel}</div><h2 id={`v-${video.slug}`}>{heading ?? video.title}</h2></div>
            {note && <p className="section-note">{note}</p>}
          </div>
          <ResearchVideo video={video} related={related} />
        </section>
      ))}

      <section className="wrap-narrow">
        {n.summary.map((p, i) => <p key={i} className="node-para">{p}</p>)}

        {pulls.length > 0 && (
          <section className="node-pulls" aria-labelledby="node-pulls-h">
            <h2 className="node-h2" id="node-pulls-h">What this node pulls — supplier opportunity surface</h2>
            {pulls.map((pu) => (
              <div key={pu.label} className="np-card">
                <h3>{pu.label}</h3>
                <p className="np-note">{pu.note}</p>
                <table className="np-table">
                  <thead>
                    <tr><th>Layer</th><th>Status</th><th>What the anchor pulls</th><th>Import dep.</th><th>Entry</th></tr>
                  </thead>
                  <tbody>
                    {pu.layers.map((ly) => (
                      <tr key={ly.layer}>
                        <td><b>{ly.layer}</b></td>
                        <td>{ly.status}</td>
                        <td>{ly.what}</td>
                        <td>{ly.importDep != null ? `${ly.importDep}%` : '—'}</td>
                        <td><span className="np-tier" style={{ color: ly.tier === 'Build-now' ? '#0F8E78' : ly.tier === 'Position-early' ? '#B5891E' : '#8593A6' }}>{ly.tier}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ))}
            <p className="np-disc">
              Indicative opportunity surface derived from the node's sector profile and Techadyant sector-level research
              (import-dependency figures from the Dholera supplier workbook and cross-report modelling). Not
              node-specific verified commitments — verify each layer against current tenders and anchor statements
              before acting. Entry tiers: Build-now (capital-light, local base exists), Position-early (gap to close),
              Watch (long-horizon, high-IP).
            </p>
          </section>
        )}

        <CorridorNodeDossierLink corridor={slug} node={node} />

        <div className="node-facts">
          <div><dt>Sectors</dt><dd>{n.sectors}</dd></div>
          {n.anchors && <div><dt>Anchor</dt><dd>{n.anchors}</dd></div>}
          {n.nearest && <div><dt>Nearest hub</dt><dd>{n.nearest}</dd></div>}
          {n.developer && <div><dt>Developer / SPV</dt><dd>{n.developer}</dd></div>}
          {n.epc && <div><dt>EPC contractor</dt><dd>{n.epc}</dd></div>}
          <div><dt>Status</dt><dd>{n.statusLabel}</dd></div>
        </div>

        {n.companies && n.companies.length > 0 && (
          <>
            <h2 className="node-h2">Companies &amp; commitments</h2>
            <table className="node-companies">
              <thead><tr><th>Company</th><th>Sector</th><th>Commitment</th></tr></thead>
              <tbody>
                {n.companies.map((co, i) => (
                  <tr key={i}><td>{co.name}</td><td>{co.sector ?? '—'}</td><td>{co.commitment ?? co.note ?? '—'}</td></tr>
                ))}
              </tbody>
            </table>
          </>
        )}

        {n.industries && n.industries.length > 0 && (
          <>
            <h2 className="node-h2">Industries coming up</h2>
            <div className="node-chips">{n.industries.map((x, i) => <span key={i}>{x}</span>)}</div>
          </>
        )}

        {n.infrastructure && n.infrastructure.length > 0 && (
          <>
            <h2 className="node-h2">Infrastructure &amp; connectivity</h2>
            <ul className="node-infra" role="list">{n.infrastructure.map((x, i) => <li key={i}>{x}</li>)}</ul>
          </>
        )}

        {n.incentives && <p className="node-para"><strong>Incentives &amp; land:</strong> {n.incentives}</p>}

        {n.sections && n.sections.map((sec, i) => (
          <div key={i}>
            <h2 className="node-h2">{sec.heading}</h2>
            {sec.body.map((para, j) => <p key={j} className="node-para">{para}</p>)}
          </div>
        ))}

        {n.timeline && n.timeline.length > 0 && (
          <>
            <h2 className="node-h2">Timeline</h2>
            <ul className="node-timeline" role="list">
              {n.timeline.map((t, i) => (
                <li key={i}><span className="nt-date">{t.date}</span><span className="nt-label">{t.label}</span></li>
              ))}
            </ul>
          </>
        )}

        <h2 className="node-h2">Sources</h2>
        <ul className="node-sources" role="list">
          {n.sources.map((s, i) => <li key={i}><a href={s.url} target="_blank" rel="noopener">{s.label} ↗</a></li>)}
        </ul>

        <div className="node-foot">
          {prev ? <Link href={`/corridors/${slug}/${prev.slug}/`} className="see-all">← {prev.name.replace(/ IMC.*| \(.*/, '')}</Link> : <span />}
          <Link href={`/corridors/${slug}/`} className="see-all">All {cor.abbr} nodes</Link>
          {next ? <Link href={`/corridors/${slug}/${next.slug}/`} className="see-all">{next.name.replace(/ IMC.*| \(.*/, '')} →</Link> : <span />}
        </div>
      </section>
    </>
  );
}
