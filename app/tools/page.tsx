import Link from 'next/link';
import { Disclaimer } from './lib/ui';

const TOOLS = [
  { href: '/tools/compliance-calendar/', tag: 'Free', name: 'Compliance Calendar', body: 'Generate annual ROC due dates for a private limited company from your AGM date and company type.' },
  { href: '/tools/board-resolution/', tag: 'Free tier', name: 'Board Resolution Generator', body: 'Prepare basic board resolution drafts from templates with fill-in fields.' },
  { href: '/tools/late-fee-calculator/', tag: 'Free', name: 'Late Filing Calculator', body: 'Estimate MCA additional filing fees for a delayed form, with the rule shown beside every figure.' },
  { href: '/tools/audit-checklist/', tag: 'Free', name: 'Audit Checklist', body: 'Prepare records for statutory audit with a tick-off checklist you can print.' },
  { href: '/tools/gst-reconciliation/', tag: 'Free tier', name: 'GST Reconciliation Tool', body: 'Compare your purchase register with GSTR-2B data in your browser. Nothing is uploaded.' },
  { href: '/tools/compliance-guide/', tag: 'Free', name: 'Company Compliance Guide', body: 'The annual obligations of a private limited company, with legal basis and sources.' },
];

export default function ToolsHome() {
  return (<>
    <h1>Free Business Tools</h1>
    <p className="tl-lede">Practical tools for Indian private limited companies. Each rule is shown with its basis and where it was checked.</p>
    <Disclaimer>This section is a draft pending professional review.</Disclaimer>
    <div className="tl-grid">
      {TOOLS.map((t) => (
        <Link key={t.href} href={t.href} className="tl-card"><span className="tl-tag">{t.tag}</span><h2>{t.name}</h2><p className="tl-muted" style={{ margin: 0 }}>{t.body}</p></Link>
      ))}
    </div>
  </>);
}
