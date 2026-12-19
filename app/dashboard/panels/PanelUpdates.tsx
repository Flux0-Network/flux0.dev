'use client';

import { UPDATES, ogUrl } from '@/app/(landing)/changelog/updates-data';

const PRODUCT_COLOR: Record<string, string> = {
  Vreo: '#a78bfa', Vex0: '#60a5fa', LumaSpace: '#fbbf24', FlowWave: '#4ade80', Vylder: '#f97316', Flux0: '#6d4aff',
};

export default function PanelUpdates() {
  return (
    <>
      <div className="dash-panel-title">Updates</div>
      <p className="dash-panel-sub">Alle Releases, Features und Fixes aus dem Flux0-Ökosystem.</p>

      <div className="dpanel-updates">
        {UPDATES.map((u, i) => (
          <details className="dpanel-update" key={u.slug} open={i === 0}>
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
            </div>
          </details>
        ))}
      </div>
    </>
  );
}
