'use client';

import type { PanelId } from '../DashboardClient';

const CATEGORIES = [
  {
    title: 'Erste Schritte',
    desc: 'Account einrichten, Hub verstehen und direkt loslegen.',
    href: '/docs',
    icon: <path d="M13 2L3 14h7l-1 8 10-12h-7l1-8z" strokeLinejoin="round" />,
  },
  {
    title: 'Der Hub',
    desc: 'Projektstatus, Dokumente, Support und Verbindungen im Überblick.',
    href: '/docs',
    icon: <><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" /></>,
  },
  {
    title: 'Produkte',
    desc: 'Vreo, Vex0, LumaSpace und FlowWave einrichten und nutzen.',
    href: '/docs',
    icon: <><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" strokeLinejoin="round" /><path d="M3.27 6.96 12 12.01l8.73-5.05M12 22.08V12" /></>,
  },
  {
    title: 'Integrationen',
    desc: 'Produkte verbinden und Daten automatisch in den Hub holen.',
    href: '/docs',
    icon: <><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" strokeLinecap="round" strokeLinejoin="round" /><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" strokeLinecap="round" strokeLinejoin="round" /></>,
  },
];

export default function PanelDocs({ onNavigate }: { onNavigate: (p: PanelId) => void }) {
  return (
    <>
      <div className="dash-panel-title">Docs</div>
      <p className="dash-panel-sub">Anleitungen und Referenzen zu Flux0, dem Hub und allen Produkten.</p>

      <div className="dpanel-grid">
        {CATEGORIES.map((c) => (
          <a key={c.title} className="dpanel-card" href={c.href} target="_blank" rel="noopener">
            <span className="dpanel-ic">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">{c.icon}</svg>
            </span>
            <div className="dpanel-ct">
              <b>{c.title}</b>
              <span>{c.desc}</span>
            </div>
            <span className="dpanel-arrow" aria-hidden>↗</span>
          </a>
        ))}
      </div>

      <div className="dpanel-foot">
        <a className="dpanel-cta" href="/docs" target="_blank" rel="noopener">
          Ganze Dokumentation öffnen
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
        </a>
        <button className="dpanel-cta ghost" onClick={() => onNavigate('support')}>
          Frage offen? Zum Support
        </button>
      </div>
    </>
  );
}
