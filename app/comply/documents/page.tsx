export default function DocumentsPage() {
  return (<><h1 className="cx-h1">Documents</h1><p className="cx-sub">Planned: private evidence storage in R2 with short-lived signed links.</p>
    <div className="cx-card"><p className="cx-muted">Not built yet. The <code>comply_documents</code> table holds opaque storage keys only; upload and signed-URL endpoints will be added as Cloudflare functions under <code>functions/api/</code> with the roadmap&apos;s security checks.</p></div></>);
}
