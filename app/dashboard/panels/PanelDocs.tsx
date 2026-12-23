'use client';

import type { PanelId } from '../DashboardClient';
import { useLang } from '@/lib/i18n';

const SECTIONS: { name: string; color: string; intro: { de: string; en: string }; points: { de: string; en: string }[] }[] = [
  {
    name: 'Erste Schritte',
    color: '#6d4aff',
    intro: { de: 'So startest du mit Flux0 und dem Hub.', en: 'How to get started with Flux0 and the Hub.' },
    points: [
      { de: 'Mit Discord im Hub anmelden — dein Account verbindet automatisch deine Produkte.', en: 'Sign in to the Hub with Discord — your account automatically connects your products.' },
      { de: 'Unter „Neue Anfrage" ein Projekt starten; wir melden uns innerhalb von 24 Stunden.', en: 'Start a project under "New request"; we get back to you within 24 hours.' },
      { de: 'Verbundene Produkte, Dokumente und Tickets findest du jederzeit in der Übersicht.', en: 'You can find connected products, documents and tickets any time in the overview.' },
    ],
  },
  {
    name: 'PrismLobby',
    color: '#a78bfa',
    intro: { de: 'Lobby-Management-Plugin für PaperMC-Server.', en: 'Lobby management plugin for PaperMC servers.' },
    points: [
      { de: 'Installation: JAR von Modrinth in den /plugins-Ordner legen und Server neu starten (Paper 1.21+).', en: 'Installation: drop the Modrinth JAR into the /plugins folder and restart the server (Paper 1.21+).' },
      { de: 'Konfiguration: Lobby-Bereiche, Spawns und Spieler-Routing in der config.yml festlegen.', en: 'Configuration: define lobby areas, spawns and player routing in config.yml.' },
      { de: 'Commands: /lobby, /setlobby, /reload — Rechte über Permissions prismlobby.*.', en: 'Commands: /lobby, /setlobby, /reload — permissions via prismlobby.*.' },
      { de: 'Platzhalter für Scoreboards und Nachrichten werden unterstützt.', en: 'Placeholders for scoreboards and messages are supported.' },
    ],
  },
  {
    name: 'LumaSpace',
    color: '#fbbf24',
    intro: { de: 'Community-Plattform rund um Discord.', en: 'Community platform around Discord.' },
    points: [
      { de: 'Quickstart: LumaSpace mit deinem Server verbinden und Rollen zuordnen.', en: 'Quickstart: connect LumaSpace to your server and assign roles.' },
      { de: 'Features: Community-Seiten, Mitglieder-Verwaltung und Events.', en: 'Features: community pages, member management and events.' },
      { de: 'API: Endpunkte für Mitglieder- und Aktivitätsdaten zur Integration in den Hub.', en: 'API: endpoints for member and activity data to integrate into the Hub.' },
    ],
  },
  {
    name: 'FlowWave',
    color: '#4ade80',
    intro: { de: 'Automationen und Web-Builder für Bots & Apps.', en: 'Automations and web builder for bots & apps.' },
    points: [
      { de: 'Web Builder: Automationen per Oberfläche zusammenklicken — ohne Code.', en: 'Web builder: click together automations in the UI — no code.' },
      { de: 'Commands & Events: auf Discord-Events reagieren und Aktionen auslösen.', en: 'Commands & events: react to Discord events and trigger actions.' },
      { de: 'Container-Deployment: Flows laufen isoliert und skalierbar.', en: 'Container deployment: flows run isolated and scalable.' },
      { de: 'pycord v2 Engine für moderne Discord-Features.', en: 'pycord v2 engine for modern Discord features.' },
    ],
  },
  {
    name: 'Vex0',
    color: '#60a5fa',
    intro: { de: 'Component Registry im shadcn-Stil.', en: 'Component registry in shadcn style.' },
    points: [
      { de: 'Installation: Komponenten per CLI aus der Registry in dein Projekt holen.', en: 'Installation: pull components from the registry into your project via CLI.' },
      { de: 'Komponenten: fertige, kopierbare UI-Bausteine inklusive Quellcode.', en: 'Components: ready-made, copyable UI building blocks including source code.' },
    ],
  },
  {
    name: 'Vylder',
    color: '#f97316',
    intro: { de: 'Web-App Builder — bald verfügbar.', en: 'Web-app builder — coming soon.' },
    points: [
      { de: 'Baue Web-Apps visuell zusammen und deploye sie direkt.', en: 'Assemble web apps visually and deploy them directly.' },
      { de: 'Status: in Entwicklung — über Updates bekommst du den Launch mit.', en: 'Status: in development — follow Updates to catch the launch.' },
    ],
  },
];

export default function PanelDocs({ onNavigate }: { onNavigate: (p: PanelId) => void }) {
  const { lang } = useLang();
  return (
    <>
      <div className="dash-panel-title">Docs</div>
      <p className="dash-panel-sub">{lang === 'de' ? 'Anleitungen und Referenzen zu Flux0, dem Hub und allen Produkten.' : 'Guides and references for Flux0, the Hub and all products.'}</p>

      <div className="dpanel-updates">
        {SECTIONS.map((s, i) => (
          <details className="dpanel-update" key={s.name} open={i === 0}>
            <summary className="dpanel-update-head">
              <span className="dpanel-update-dot" style={{ background: s.color }} />
              <span className="dpanel-update-main">
                <span className="dpanel-update-title">{s.name}</span>
                <span className="dpanel-update-meta">{s.intro[lang]}</span>
              </span>
              <svg className="dpanel-update-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9l6 6 6-6" /></svg>
            </summary>
            <div className="dpanel-update-body">
              <ul className="dpanel-update-list">
                {s.points.map((p, j) => <li key={j}>{p[lang]}</li>)}
              </ul>
            </div>
          </details>
        ))}
      </div>

      <div className="dpanel-foot">
        <button className="dpanel-cta ghost" onClick={() => onNavigate('support')}>{lang === 'de' ? 'Frage offen? Zum Support' : 'Still have a question? Go to support'}</button>
      </div>
    </>
  );
}
