'use client';

import { useState } from 'react';
import { UPDATES, ogUrl, type Update } from '@/app/(landing)/changelog/updates-data';
import { useLang } from '@/lib/i18n';

const PRODUCT_COLOR: Record<string, string> = {
  Vreo: '#a78bfa', Vex0: '#60a5fa', LumaSpace: '#fbbf24', FlowWave: '#4ade80', Vylder: '#f97316', Flux0: '#6d4aff',
};

function UpdateItem({ u, open }: { u: Update; open: boolean }) {
  const { lang } = useLang();
  const [copied, setCopied] = useState(false);

  async function copyLink(e: React.MouseEvent) {
    e.preventDefault();
    const base = typeof window !== 'undefined' ? window.location.origin : 'https://flux0.dev';
    try {
      await navigator.clipboard.writeText(`${base}/changelog/${u.slug}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch { /* ignore */ }
  }

  return (
    <details className="dpanel-update" open={open}>
      <summary className="dpanel-update-head">
        <span className="dpanel-update-dot" style={{ background: PRODUCT_COLOR[u.product] || '#6d4aff' }} />
        <span className="dpanel-update-main">
          <span className="dpanel-update-title">{u.title}</span>
          <span className="dpanel-update-meta">{u.product} · {u.version} · {u.date}</span>
        </span>
        <svg className="dpanel-update-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9l6 6 6-6" /></svg>
      </summary>
      <div className="dpanel-update-body">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={ogUrl(u)} alt={`${u.product} ${u.version}`} className="dpanel-update-banner" loading="lazy" />
        {u.tagline && <p className="dpanel-update-tagline">{u.tagline}</p>}
        {u.descDe && <p className="dpanel-update-desc">{u.descDe}</p>}
        {Array.isArray(u.changes) && u.changes.length > 0 && (
          <ul className="dpanel-update-list">
            {u.changes.map((c, j) => <li key={j}>{c}</li>)}
          </ul>
        )}
        <div className="dpanel-update-actions">
          <a className="dpanel-update-link" href={`/changelog/${u.slug}`} target="_blank" rel="noopener">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /><polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" /></svg>
            {lang === 'de' ? 'Öffnen' : 'Open'}
          </a>
          <button className="dpanel-update-link" onClick={copyLink}>
            {copied ? (
              <><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>{lang === 'de' ? 'Kopiert' : 'Copied'}</>
            ) : (
              <><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" /><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" /></svg>{lang === 'de' ? 'Link kopieren' : 'Copy link'}</>
            )}
          </button>
        </div>
      </div>
    </details>
  );
}

export default function PanelUpdates() {
  const { lang } = useLang();
  return (
    <>
      <div className="dash-panel-title">Updates</div>
      <p className="dash-panel-sub">{lang === 'de' ? 'Alle Releases, Features und Fixes aus dem Flux0-Ökosystem.' : 'All releases, features and fixes from the Flux0 ecosystem.'}</p>

      <div className="dpanel-updates">
        {UPDATES.map((u, i) => (
          <UpdateItem key={u.slug} u={u} open={i === 0} />
        ))}
      </div>
    </>
  );
}
