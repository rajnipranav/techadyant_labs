'use client';

import './admin.css';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ReactNode, useEffect, useState } from 'react';
import { api } from './api';

const NAV = [
  { group: '', items: [{ href: '/admin', label: 'Overview', icon: 'M3 13h8V3H3v10Zm0 8h8v-6H3v6Zm10 0h8V11h-8v10Zm0-18v6h8V3h-8Z' }] },
  {
    group: 'Intelligence (SID)',
    items: [
      { href: '/admin/sid/capture', label: 'Capture map' },
      { href: '/admin/sid/entities', label: 'Entities' },
      { href: '/admin/sid/chokepoints', label: 'Chokepoints' },
      { href: '/admin/sid/sovereignty', label: 'Sovereignty' },
      { href: '/admin/sid/momentum', label: 'Momentum' },
      { href: '/admin/sid/candidacy', label: 'Candidacy queue' },
    ],
  },
  { group: 'Publishing', items: [{ href: '/admin/pipeline', label: 'Research pipeline' }, { href: '/admin/promotion', label: 'Promotion tracker' }] },
  { group: 'Commerce', items: [{ href: '/admin/sales', label: 'Sales & customers' }] },
  { group: 'Voice of customer', items: [{ href: '/admin/feedback', label: 'Feedback & requests' }, { href: '/admin/radar', label: 'Research Radar' }] },
  { group: 'Audience', items: [{ href: '/admin/subscribers', label: 'Subscribers' }, { href: '/admin/announcements', label: 'Announcements' }] },
  { group: 'Feeds & ops', items: [{ href: '/admin/signals', label: 'Signals' }, { href: '/admin/ops', label: 'Workflow runs' }, { href: '/admin/site', label: 'Site management' }] },
  { group: 'Products (draft)', items: [{ href: '/admin/comply', label: 'ComplyOS access' }, { href: '/comply2/', label: 'ComplyOS app' }, { href: '/comply/', label: 'ComplyOS v1 (private dev)' }, { href: '/tools/', label: 'Free business tools' }] },
  { group: 'CMS', items: [{ href: '/admin/cms', label: 'Reports' }, { href: '/admin/cms?type=signals', label: 'Signals' }, { href: '/admin/cms?type=briefings', label: 'Briefings' }, { href: '/admin/cms?type=newsletters', label: 'Newsletters' }, { href: '/admin/cms?type=pages', label: 'Pages' }] },
];

function norm(p: string) { return p.replace(/\/+$/, '') || '/'; }

export default function AdminLayout({ children }: { children: ReactNode }) {
  const path = norm(usePathname() || '/admin');
  const [pending, setPending] = useState(0);
  useEffect(() => {
    let off = false;
    const poll = () => api<{ pending: number }>('/comply/count').then((d) => { if (!off) setPending(d.pending || 0); }).catch(() => {});
    poll(); const t = setInterval(poll, 60000);
    return () => { off = true; clearInterval(t); };
  }, []);
  useEffect(() => {
    document.body.classList.add('admin-mode');
    return () => document.body.classList.remove('admin-mode');
  }, []);
  return (
    <div className="admin-root">
      <aside className="admin-sidebar">
        <div className="admin-brand"><b>Techadyant</b> · Admin</div>
        {NAV.map((g) => (
          <div key={g.group || 'top'}>
            {g.group && <div className="admin-navgroup">{g.group}</div>}
            {g.items.map((it) => {
              const active = path === norm(it.href);
              return (
                <Link key={it.href} href={it.href} className={`admin-navlink${active ? ' active' : ''}`}>
                  {it.label}
                  {it.href === '/admin/comply' && pending > 0 && <span style={{ marginLeft: 8, background: '#E24B4A', color: '#fff', borderRadius: 10, padding: '1px 7px', fontSize: 11, fontWeight: 700 }}>{pending}</span>}
                </Link>
              );
            })}
          </div>
        ))}
        <div style={{ marginTop: 18, padding: '10px 8px', borderTop: '1px solid rgba(255,255,255,.1)', fontSize: 11, color: '#6f7a8c' }}>
          Admin only · Cloudflare Access
        </div>
      </aside>
      <main className="admin-main">
        {pending > 0 && path !== '/admin/comply' && (
          <Link href="/admin/comply" style={{ display: 'block', margin: '0 0 16px', padding: '10px 14px', borderRadius: 10, background: 'rgba(226,75,74,0.12)', border: '1px solid rgba(226,75,74,0.4)', color: 'inherit', textDecoration: 'none', fontSize: 14 }}>
            <b>{pending}</b> ComplyOS sign-up{pending > 1 ? 's' : ''} awaiting your approval → Review
          </Link>
        )}
        {children}
      </main>
    </div>
  );
}
