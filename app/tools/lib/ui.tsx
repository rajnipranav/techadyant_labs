import Link from 'next/link';
import type { ReactNode } from 'react';
import { RULES_REVIEWED_ON, type Source } from './engine';

export function ToolHead({ title, lede }: { title: string; lede: string }) {
  return (<>
    <div className="tl-crumb"><Link href="/tools/">Free Business Tools</Link> / {title}</div>
    <h1>{title}</h1><p className="tl-lede">{lede}</p>
  </>);
}

export function Disclaimer({ children }: { children?: ReactNode }) {
  return (
    <div className="tl-note">
      General information and drafting aid, not legal, tax or audit advice. Rules change; confirm with a Chartered Accountant or Company Secretary before relying on any output.
      {children ? <> {children}</> : null}
    </div>
  );
}

export function SourceList({ sources, status }: { sources: Source[]; status?: string }) {
  return (
    <div className="tl-muted" style={{ marginTop: 10 }}>
      Rules last reviewed {RULES_REVIEWED_ON}. {status ? status + ' ' : ''}Primary MCA/gazette texts have not yet been checked directly; cross-checked against:
      <ul style={{ margin: '4px 0 0 18px' }}>{sources.map((s) => <li key={s.url}><a href={s.url} rel="noopener noreferrer" target="_blank" style={{ textDecoration: 'underline' }}>{s.label}</a></li>)}</ul>
    </div>
  );
}
