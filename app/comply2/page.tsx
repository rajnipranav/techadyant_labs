'use client';
import Link from 'next/link';
import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { AREAS, useV2 } from './Shell';
import { Row } from './Row';
import { ProfileForm } from './ProfileForm';
import { daysBetween, fmt } from './lib/engine';

function Home() {
  const { company, items, changes, today } = useV2(); const q = useSearchParams().get('area');
  if (!company) return <ProfileForm existing={null} onDone={() => {}} />;
  const area = AREAS.find(a => a.key === q);
  const open = items.filter(i => !i.done && (!area || area.areas.includes(i.rule.area)));
  const late = open.filter(i => i.urgency === 'late'); const soon = open.filter(i => i.urgency === 'soon');
  const day = daysBetween(company.incorporation_date, today);
  const next = open.filter(i => i.urgency !== 'late').slice(0, 8);
  const draft = items.some(i => i.rule.review_status !== 'published');
  return <>
    <h1 className="cx-h1">{area ? area.label : late.length ? `${late.length} ${late.length === 1 ? 'thing is' : 'things are'} late${soon.length ? ` and ${soon.length} due soon` : ''}` : soon.length ? `${soon.length} due in the next 30 days` : 'Nothing urgent right now'}</h1>
    <p className="cx-sub">{company.legal_name} is {day} days old.</p>
    {draft && <div className="cx-banner">Some rules shown here are drafts that have not been reviewed yet. Do not rely on them.</div>}
    {!area && day <= 365 && <div className="cx-card"><h2>Your first 180 days</h2>
      <div className="cx-bar" aria-hidden><i style={{ width: `${Math.min(100, (day / 180) * 100)}%` }} /></div>
      <p className="cv-fine">{day <= 180 ? `Day ${day} of 180.` : `The 180 days are over (day ${day}).`} Business must not start before you file the commencement declaration.</p></div>}
    {late.length > 0 && <><h2 style={{ fontSize: 17 }}>Late</h2>{late.map(i => <Row key={i.rule_id + i.period_key} i={i} />)}</>}
    <h2 style={{ fontSize: 17 }}>{area ? 'All items' : 'Do these next'}</h2>
    {(area ? open.filter(i => i.urgency !== 'late') : next).map(i => <Row key={i.rule_id + i.period_key} i={i} />)}
    {!open.length && <div className="cx-empty"><b>No items yet</b><span className="cx-muted">No rules apply or none are visible to you yet.</span></div>}
    {!area && changes[0] && <div className="cv-note"><b>Law changed.</b> {changes[0].summary} <Link href="/comply2/law/">All changes</Link></div>}
    <p className="cv-fine">ComplyOS explains deadlines and helps you prepare. It does not file anything for you and is not legal advice. Check with a CA or CS before relying on anything marked secondary or unverified.</p>
  </>;
}
export default function Page() { return <Suspense fallback={null}><Home /></Suspense>; }
