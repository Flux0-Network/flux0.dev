'use client';

import type { PanelId } from '../DashboardClient';

const SECTIONS = [
  {
    name: 'Erste Schritte',
    color: '#6d4aff',
    intro: 'So startest du mit Flux0 und dem Hub.',
    points: [
      'Mit Discord im Hub anmelden — dein Account verbindet automatisch deine Produkte.',
      'Unter „Neue Anfrage" ein Projekt starten; wir melden uns innerhalb von 24 Stunden.',
      'Verbundene Produkte, Dokumente und Tickets findest du jederzeit in der Übersicht.',
    ],
  },
  {
    name: 'PrismLobby',
    color: '#a78bfa',
    intro: 'Lobby-Management-Plugin für PaperMC-Server.',
    points: [
      'Installation: JAR von Modrinth in den /plugins-Ordner legen und Server neu starten (Paper 1.21+).',
      'Konfiguration: Lobby-Bereiche, Spawns und Spieler-Routing in der config.yml festlegen.',
      'Commands: /lobby, /setlobby, /reload — Rechte über Permissions prismlobby.*.',
      'Platzhalter für Scoreboards und Nachrichten werden unterstützt.',
    ],
  },
  {
    name: 'LumaSpace',
    color: '#fbbf24',
    intro: 'Community-Plattform rund um Discord.',
    points: [
      'Quickstart: LumaSpace mit deinem Server verbinden und Rollen zuordnen.',
      'Features: Community-Seiten, Mitglieder-Verwaltung und Events.',
      'API: Endpunkte für Mitglieder- und Aktivitätsdaten zur Integration in den Hub.',
    ],
  },
  {
    name: 'FlowWave',
    color: '#4ade80',
    intro: 'Automationen und Web-Builder für Bots & Apps.',
    points: [
      'Web Builder: Automationen per Oberfläche zusammenklicken — ohne Code.',
      'Commands & Events: auf Discord-Events reagieren und Aktionen auslösen.',
      'Container-Deployment: Flows laufen isoliert und skalierbar.',
      'pycord v2 Engine für moderne Discord-Features.',
    ],
  },
  {
    name: 'Vex0',
    color: '#60a5fa',
    intro: 'Component Registry im shadcn-Stil.',
    points: [
      'Installation: Komponenten per CLI aus der Registry in dein Projekt holen.',
      'Komponenten: fertige, kopierbare UI-Bausteine inklusive Quellcode.',
    ],
  },
  {
    name: 'Vylder',
    color: '#f97316',
    intro: 'Web-App Builder — bald verfügbar.',
    points: [
      'Baue Web-Apps visuell zusammen und deploye sie direkt.',
      'Status: in Entwicklung — über Updates bekommst du den Launch mit.',
    ],
  },
];

export default function PanelDocs({ onNavigate }: { onNavigate: (p: PanelId) => void }) {
  return (
    <>
      <div className="dash-panel-title">Docs</div>
      <p className="dash-panel-sub">Anleitungen und Referenzen zu Flux0, dem Hub und allen Produkten.</p>

      <div className="dpanel-updates">
        {SECTIONS.map((s, i) => (
          <details className="dpanel-update" key={s.name} open={i === 0}>
            <summary className="dpanel-update-head">
              <span className="dpanel-update-dot" style={{ background: s.color }} />
              <span className="dpanel-update-main">
                <span className="dpanel-update-title">{s.name}</span>
                <span className="dpanel-update-meta">{s.intro}</span>
              </span>
              <svg className="dpanel-update-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9l6 6 6-6" /></svg>
            </summary>
            <div className="dpanel-update-body">
              <ul className="dpanel-update-list">
                {s.points.map((p, j) => <li key={j}>{p}</li>)}
              </ul>
            </div>
          </details>
        ))}
      </div>

      <div className="dpanel-foot">
        <button className="dpanel-cta ghost" onClick={() => onNavigate('support')}>Frage offen? Zum Support</button>
      </div>
    </>
  );
}
