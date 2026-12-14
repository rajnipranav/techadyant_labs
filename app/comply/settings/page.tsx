'use client';
import { useOrg } from '../ComplyShell';
export default function SettingsPage() {
  const { org } = useOrg();
  return (<><h1 className="cx-h1">Settings</h1><p className="cx-sub">Workspace</p>
    <div className="cx-card"><p>{org?.name}</p><p className="cx-muted">Members, roles, professional assignments and billing (Razorpay, reusing the Labs payment functions) come in later roadmap steps.</p></div></>);
}
