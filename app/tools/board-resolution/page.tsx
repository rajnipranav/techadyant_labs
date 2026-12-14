'use client';

import { useMemo, useState } from 'react';
import { Disclaimer, ToolHead } from '../lib/ui';

type Field = { key: string; label: string; type?: string; placeholder?: string };
type Tpl = { id: string; name: string; fields: Field[]; body: (v: Record<string, string>) => string };
const g = (v: Record<string, string>, k: string, f: string) => (v[k]?.trim() ? v[k].trim() : `[${f}]`);

const TEMPLATES: Tpl[] = [
  { id: 'bank', name: 'Opening a bank account',
    fields: [{ key: 'bank', label: 'Bank and branch' }, { key: 'signatory', label: 'Authorised signatory name and designation' }, { key: 'mode', label: 'Mode of operation', placeholder: 'e.g. singly / jointly by any two' }],
    body: (v) => `RESOLVED THAT a current account of the Company be opened with ${g(v, 'bank', 'bank and branch')}, and that ${g(v, 'signatory', 'signatory')} be and is hereby authorised to sign the account opening forms and related documents on behalf of the Company.\n\nRESOLVED FURTHER THAT the account be operated ${g(v, 'mode', 'mode of operation')}, and that a certified copy of this resolution be furnished to the Bank.` },
  { id: 'fs', name: 'Approving financial statements and convening the AGM',
    fields: [{ key: 'fy', label: 'Financial year ended', placeholder: '31 March 2026' }, { key: 'agm', label: 'AGM date' }, { key: 'time', label: 'AGM time' }, { key: 'venue', label: 'AGM venue or mode' }],
    body: (v) => `RESOLVED THAT the audited financial statements of the Company for the financial year ended ${g(v, 'fy', 'financial year')}, together with the Auditor's Report and the Board's Report, as placed before the Board, be and are hereby approved.\n\nRESOLVED FURTHER THAT the Annual General Meeting of the Company be held on ${g(v, 'agm', 'date')} at ${g(v, 'time', 'time')} at ${g(v, 'venue', 'venue or mode')}, and that the Notice of the meeting be approved and circulated to the members.` },
  { id: 'authsign', name: 'Authorising a person to sign and file forms',
    fields: [{ key: 'person', label: 'Authorised person (name, designation)' }, { key: 'scope', label: 'Forms or matters', placeholder: 'e.g. all e-forms to be filed with the Registrar of Companies' }],
    body: (v) => `RESOLVED THAT ${g(v, 'person', 'person')} be and is hereby authorised to sign, certify and file on behalf of the Company ${g(v, 'scope', 'forms or matters')}, and to do all acts necessary for that purpose.` },
  { id: 'doc', name: 'Authorising an officer to sign contracts',
    fields: [{ key: 'person', label: 'Officer (name, designation)' }, { key: 'limit', label: 'Scope or monetary limit', placeholder: 'e.g. up to Rs 5,00,000 per contract' }],
    body: (v) => `RESOLVED THAT ${g(v, 'person', 'officer')} be and is hereby authorised to negotiate, sign and execute contracts and agreements on behalf of the Company in the ordinary course of business, ${g(v, 'limit', 'scope or limit')}.` },
];

export default function Resolution() {
  const [id, setId] = useState(TEMPLATES[0].id);
  const [co, setCo] = useState(''); const [cin, setCin] = useState(''); const [date, setDate] = useState(''); const [place, setPlace] = useState('');
  const [v, setV] = useState<Record<string, string>>({});
  const t = TEMPLATES.find((x) => x.id === id)!;
  const text = useMemo(() => `CERTIFIED TRUE COPY OF THE RESOLUTION PASSED AT THE MEETING OF THE BOARD OF DIRECTORS OF ${co.trim() ? co.trim().toUpperCase() : '[COMPANY NAME]'}\n(CIN: ${cin.trim() || '[CIN]'}) HELD ON ${date || '[DATE]'} AT ${place.trim() || '[PLACE]'}\n\n${t.body(v)}\n\nFor ${co.trim() || '[Company name]'}\n\n\n[Name], Director\nDIN: [DIN]`, [co, cin, date, place, t, v]);

  return (<>
    <ToolHead title="Board Resolution Generator" lede="Fill in the details to prepare a basic board resolution draft." />
    <Disclaimer>Drafts only. Check them against your articles of association and the Companies Act requirements for the matter, and have a professional review before signing.</Disclaimer>
    <div className="tl-card"><div className="tl-form">
      <div><label>Resolution type</label><select className="tl-in" value={id} onChange={(e) => { setId(e.target.value); setV({}); }}>{TEMPLATES.map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}</select></div>
      <div><label>Company name</label><input className="tl-in" value={co} onChange={(e) => setCo(e.target.value)} /></div>
      <div><label>CIN</label><input className="tl-in" value={cin} onChange={(e) => setCin(e.target.value)} /></div>
      <div><label>Meeting date</label><input className="tl-in" type="date" value={date} onChange={(e) => setDate(e.target.value)} /></div>
      <div><label>Meeting place</label><input className="tl-in" value={place} onChange={(e) => setPlace(e.target.value)} /></div>
      {t.fields.map((f) => <div key={f.key}><label>{f.label}</label><input className="tl-in" placeholder={f.placeholder} value={v[f.key] ?? ''} onChange={(e) => setV({ ...v, [f.key]: e.target.value })} /></div>)}
    </div></div>
    <div className="tl-card"><div className="tl-res">{text}</div>
      <p className="tl-noprint" style={{ marginTop: 12 }}><button className="tl-btn" onClick={() => navigator.clipboard.writeText(text)}>Copy text</button> <button className="tl-btn" onClick={() => window.print()}>Print</button></p></div>
  </>);
}
