'use client';
import Link from 'next/link';
import { useV2 } from '../Shell';
import { fmt } from '../lib/engine';
import { FIRST_YEAR, TEMPLATES, templateUrl } from '../lib/templates';

export default function Start() {
  const { company, items } = useV2();
  if (!company) return null;
  return <>
    <h1 className="cx-h1">New company: your first year</h1>
    <p className="cx-sub" style={{ maxWidth: 720 }}>The steps every new private company must take, in the order they fall due, with a Word template for each. You can do most of them yourselves. Steps marked "CA or CS needed" need a professional by law.</p>
    {FIRST_YEAR.map(s => {
      const it = s.rule ? items.find(i => i.rule_code === s.rule) : undefined;
      const status = it?.done ? 'Done' : it?.due_on ? (it.urgency === 'late' ? 'Late' : `Due ${fmt(it.due_on)}`) : 'Waiting for a date from you';
      return <div className="cx-card" key={s.title}>
        <p className="cv-fine" style={{ margin: 0 }}>{s.when}</p>
        <h2 style={{ margin: '4px 0 8px' }}>{s.title}</h2>
        <p style={{ margin: '0 0 10px' }}>{s.why}</p>
        <p style={{ margin: '0 0 10px' }}>
          {it && <span className={`cv-badge ${it.done ? 'teal' : it.marker === 'red' ? 'red' : it.marker === 'amber' ? 'amber' : ''}`}>{status}</span>}
          {it?.needs_professional && <> <span className="cv-badge">CA or CS needed</span></>}
          {it?.rule.confidence === 'unverified' && <> <span className="cv-badge amber">Check with your CA</span></>}
        </p>
        {s.templates.length > 0 && <p style={{ margin: '0 0 8px' }}>{s.templates.map(k => <a key={k} className="cx-btn ghost" style={{ marginRight: 8, display: 'inline-block' }} href={templateUrl(k)} download>{TEMPLATES[k].title} (Word)</a>)}</p>}
        {s.templates.length > 0 && <p className="cv-fine" style={{ margin: '0 0 8px' }}>Based on: {[...new Set(s.templates.map(k => TEMPLATES[k].basedOn))].join(' ')}</p>}
        {it && <Link href={`/comply2/task/?rule=${it.rule_code}&period=${encodeURIComponent(it.period_key)}`}>Open this task</Link>}
      </div>;
    })}
    <p className="cv-fine">Templates are starting points, not legal advice. Have your CA or CS read them before you sign.</p>
  </>;
}
