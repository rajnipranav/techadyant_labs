'use client';
import { useV2 } from '../Shell';
import { fmt } from '../lib/engine';
export default function Law() {
  const { changes, items } = useV2();
  const mine = new Set(items.map(i => i.rule.code));
  const shown = changes.filter(c => mine.has(c.rule_code));
  return <><h1 className="cx-h1">Law changed</h1><p className="cx-sub">Changes that touch your company.</p>
    {shown.length ? shown.map(c => <div className="cx-card" key={c.id}><b>{c.summary}</b><p className="cv-fine">{fmt(c.changed_on)} · {c.rule_code}</p></div>)
      : <div className="cx-empty"><b>No changes recorded yet</b><span className="cx-muted">Entries appear here when a rule is updated.</span></div>}</>;
}
