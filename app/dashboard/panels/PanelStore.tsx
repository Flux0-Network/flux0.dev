'use client';

import type { PanelId } from '../DashboardClient';

const FEATURED = [
  { name: 'PrismLobby', cat: 'PaperMC Plugin', tag: 'Verfügbar', cls: 'live', desc: 'Lobby-Management: Bereiche, Spieler-Routing und flexible Konfiguration.', href: 'https://modrinth.com/plugin/prismlobby' },
  { name: 'PrismEconomy', cat: 'PaperMC Plugin', tag: 'Bald', cls: 'soon', desc: 'Währung, Shops, Transaktionen und eine vollständige Economy-API.', href: '/store' },
  { name: 'PrismQuests', cat: 'PaperMC Plugin', tag: 'Bald', cls: 'soon', desc: 'Quests, Belohnungen und Fortschritte für deine Spieler.', href: '/store' },
  { name: 'PrismBoard', cat: 'PaperMC Plugin', tag: 'Bald', cls: 'soon', desc: 'Scoreboard & Leaderboard mit Live-Stats und Rankings.', href: '/store' },
];

export default function PanelStore({ onNavigate }: { onNavigate: (p: PanelId) => void }) {
  return (
    <>
      <div className="dash-panel-title">Store</div>
      <p className="dash-panel-sub">Plugins und Produkte von Flux0 — installierbar, erweiterbar, direkt einsatzbereit.</p>

      <div className="dpanel-grid dpanel-grid--store">
        {FEATURED.map((p) => (
          <a key={p.name} className="dpanel-card dpanel-store" href={p.href} target={p.href.startsWith('http') ? '_blank' : undefined} rel="noopener">
            <div className="dpanel-store-top">
              <span className="dpanel-ic">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" strokeLinejoin="round" /><line x1="3" y1="6" x2="21" y2="6" /><path d="M16 10a4 4 0 0 1-8 0" strokeLinecap="round" /></svg>
              </span>
              <span className={`dpanel-badge ${p.cls}`}>{p.tag}</span>
            </div>
            <b className="dpanel-store-name">{p.name}</b>
            <span className="dpanel-store-cat">{p.cat}</span>
            <span className="dpanel-store-desc">{p.desc}</span>
          </a>
        ))}
      </div>

      <div className="dpanel-foot">
        <a className="dpanel-cta" href="/store" target="_blank" rel="noopener">
          Zum ganzen Store
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
        </a>
        <button className="dpanel-cta ghost" onClick={() => onNavigate('anfrage')}>
          Eigenes Projekt? Anfrage starten
        </button>
      </div>
    </>
  );
}
