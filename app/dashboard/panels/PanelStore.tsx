'use client';

import { useEffect, useState } from 'react';
import type { PanelId } from '../DashboardClient';

const PLUGINS = [
  { name: 'PrismLobby', slug: 'prismlobby', tag: 'Verfügbar', cls: 'live', desc: 'Lobby-Management für PaperMC: Bereiche, Spieler-Routing und flexible Konfiguration.', href: 'https://modrinth.com/plugin/prismlobby', meta: 'Modrinth' },
  { name: 'PrismEconomy', tag: 'Bald', cls: 'soon', desc: 'Wirtschaftssystem: Währung, Shops, Transaktionen und eine vollständige Economy-API.', href: '', meta: 'PaperMC · 1.21' },
  { name: 'PrismQuests', tag: 'Bald', cls: 'soon', desc: 'Quest-System: erstelle Quests, Belohnungen und Fortschritte für deine Spieler.', href: '', meta: 'PaperMC · 1.21' },
  { name: 'PrismTeam', tag: 'Bald', cls: 'soon', desc: 'Team-Management: Teams gründen, Mitglieder einladen und gemeinsam Ziele verfolgen.', href: '', meta: 'PaperMC · 1.21' },
  { name: 'PrismBoard', tag: 'Bald', cls: 'soon', desc: 'Scoreboard & Leaderboard mit Statistiken, Rankings und Live-Daten.', href: '', meta: 'PaperMC · 1.21' },
  { name: 'PrismPets', tag: 'Bald', cls: 'soon', desc: 'Haustier-System: Haustiere sammeln, leveln und anpassen.', href: '', meta: 'PaperMC · 1.21' },
];

export default function PanelStore({ onNavigate }: { onNavigate: (p: PanelId) => void }) {
  const [downloads, setDownloads] = useState<Record<string, number>>({});

  useEffect(() => {
    PLUGINS.forEach((p) => {
      if (!p.slug) return;
      fetch(`/api/modrinth?slug=${p.slug}`)
        .then((r) => (r.ok ? r.json() : null))
        .then((d: { downloads?: number | null } | null) => {
          if (d && typeof d.downloads === 'number') {
            setDownloads((s) => ({ ...s, [p.slug!]: d.downloads! }));
          }
        })
        .catch(() => {});
    });
  }, []);

  return (
    <>
      <div className="dash-panel-title">Store</div>
      <p className="dash-panel-sub">Plugins und Produkte von Flux0 — kostenlos auf Modrinth, aktiv gepflegt und direkt einsatzbereit.</p>

      <div className="dpanel-banner">
        <div>
          <b>Webseiten &amp; digitale Produkte</b>
          <span>Professionelle Webseiten mit Next.js — individuell, mobiloptimiert und SEO-ready. Von der Landing Page bis zum kompletten Auftritt.</span>
        </div>
        <button className="dpanel-cta ghost" onClick={() => onNavigate('anfrage')}>Projekt anfragen</button>
      </div>

      <div className="dpanel-sectlabel">Plugins</div>
      <div className="dpanel-grid dpanel-grid--store">
        {PLUGINS.map((p) => (
          <a
            key={p.name}
            className="dpanel-card dpanel-store"
            href={p.href || undefined}
            target={p.href ? '_blank' : undefined}
            rel="noopener"
            aria-disabled={!p.href}
          >
            <div className="dpanel-store-top">
              <span className="dpanel-ic">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" strokeLinejoin="round" /><line x1="3" y1="6" x2="21" y2="6" /><path d="M16 10a4 4 0 0 1-8 0" strokeLinecap="round" /></svg>
              </span>
              <span className={`dpanel-badge ${p.cls}`}>{p.tag}</span>
            </div>
            <b className="dpanel-store-name">{p.name}</b>
            <span className="dpanel-store-cat">
              {p.slug && downloads[p.slug] !== undefined
                ? `${downloads[p.slug].toLocaleString('de-DE')} Downloads · Modrinth`
                : p.meta}
            </span>
            <span className="dpanel-store-desc">{p.desc}</span>
          </a>
        ))}
      </div>
    </>
  );
}
