'use client';
import Link from 'next/link';
import type { Full } from './Shell';
import { daysBetween, fmt } from './lib/engine';

const link = (i: Full) => `/comply2/task/?rule=${i.rule_code}&period=${encodeURIComponent(i.period_key)}`;
export function Row({ i }: { i: Full }) {
  const when = i.due_on ? (i.urgency === 'late' ? `${-daysBetween(i.due_on, new Date(Date.now() + 5.5 * 3600e3).toISOString().slice(0, 10))} days late` : `Due ${fmt(i.due_on)}`) : 'Waiting for a date from you';
  return <Link href={link(i)} className={`cv-item ${i.marker === 'none' ? '' : i.marker}`}>
    <div className="grow"><b>{i.rule.title}</b>
      <small>{i.due_explained}{i.needs_professional ? ' · CA or CS needed' : ''}{i.rule.confidence === 'unverified' ? ' · Check with your CA' : ''}{i.rule.review_status !== 'published' ? ' · Draft rule' : ''}</small></div>
    <span className={`cv-badge ${i.marker === 'red' ? 'red' : i.marker === 'amber' ? 'amber' : ''}`}>{when}</span></Link>;
}

