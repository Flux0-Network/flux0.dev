'use client';

import { useEffect, useState } from 'react';
import type { PanelId } from '../DashboardClient';
import { useLang } from '@/lib/i18n';

const PLUGINS: { name: string; slug?: string; tag: { de: string; en: string }; cls: string; desc: { de: string; en: string }; href: string; meta: string }[] = [
  { name: 'PrismLobby', slug: 'prismlobby', tag: { de: 'Verfügbar', en: 'Available' }, cls: 'live', desc: { de: 'Lobby-Management für PaperMC: Bereiche, Spieler-Routing und flexible Konfiguration.', en: 'Lobby management for PaperMC: areas, player routing and flexible configuration.' }, href: 'https://modrinth.com/plugin/prismlobby', meta: 'Modrinth' },
  { name: 'PrismEconomy', tag: { de: 'Bald', en: 'Soon' }, cls: 'soon', desc: { de: 'Wirtschaftssystem: Währung, Shops, Transaktionen und eine vollständige Economy-API.', en: 'Economy system: currency, shops, transactions and a complete economy API.' }, href: '', meta: 'PaperMC · 1.21' },
  { name: 'PrismQuests', tag: { de: 'Bald', en: 'Soon' }, cls: 'soon', desc: { de: 'Quest-System: erstelle Quests, Belohnungen und Fortschritte für deine Spieler.', en: 'Quest system: create quests, rewards and progression for your players.' }, href: '', meta: 'PaperMC · 1.21' },
  { name: 'PrismTeam', tag: { de: 'Bald', en: 'Soon' }, cls: 'soon', desc: { de: 'Team-Management: Teams gründen, Mitglieder einladen und gemeinsam Ziele verfolgen.', en: 'Team management: found teams, invite members and pursue goals together.' }, href: '', meta: 'PaperMC · 1.21' },
  { name: 'PrismBoard', tag: { de: 'Bald', en: 'Soon' }, cls: 'soon', desc: { de: 'Scoreboard & Leaderboard mit Statistiken, Rankings und Live-Daten.', en: 'Scoreboard & leaderboard with statistics, rankings and live data.' }, href: '', meta: 'PaperMC · 1.21' },
  { name: 'PrismPets', tag: { de: 'Bald', en: 'Soon' }, cls: 'soon', desc: { de: 'Haustier-System: Haustiere sammeln, leveln und anpassen.', en: 'Pet system: collect, level up and customise pets.' }, href: '', meta: 'PaperMC · 1.21' },
];

export default function PanelStore({ onNavigate }: { onNavigate: (p: PanelId) => void }) {
  const { lang } = useLang();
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
      <p className="dash-panel-sub">{lang === 'de' ? 'Plugins und Produkte von Flux0 — kostenlos auf Modrinth, aktiv gepflegt und direkt einsatzbereit.' : 'Plugins and products from Flux0 — free on Modrinth, actively maintained and ready to use.'}</p>

      <div className="dpanel-banner">
        <div>
          <b>{lang === 'de' ? 'Webseiten & digitale Produkte' : 'Websites & digital products'}</b>
          <span>{lang === 'de' ? 'Professionelle Webseiten mit Next.js — individuell, mobiloptimiert und SEO-ready. Von der Landing Page bis zum kompletten Auftritt.' : 'Professional websites with Next.js — custom, mobile-optimised and SEO-ready. From landing page to full presence.'}</span>
        </div>
        <button className="dpanel-cta ghost" onClick={() => onNavigate('anfrage')}>{lang === 'de' ? 'Projekt anfragen' : 'Request a project'}</button>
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
              <span className={`dpanel-badge ${p.cls}`}>{p.tag[lang]}</span>
            </div>
            <b className="dpanel-store-name">{p.name}</b>
            <span className="dpanel-store-cat">
              {p.slug && downloads[p.slug] !== undefined
                ? `${downloads[p.slug].toLocaleString(lang === 'de' ? 'de-DE' : 'en-US')} Downloads · Modrinth`
                : p.meta}
            </span>
            <span className="dpanel-store-desc">{p.desc[lang]}</span>
          </a>
        ))}
      </div>
    </>
  );
}
