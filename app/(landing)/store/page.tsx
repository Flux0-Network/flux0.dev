import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { modrinthDownloads } from '@/lib/modrinth';

// Download-Zahlen höchstens einmal pro Stunde neu von Modrinth holen
export const revalidate = 3600;

export const metadata: Metadata = {
  title: 'Store · Flux Network',
  description: 'Plugins, Mods und Tools von Flux Network. Kostenlos auf Modrinth verfügbar.',
  openGraph: {
    type: 'website',
    url: 'https://flux0.dev/store',
    title: 'Store · Flux Network',
    description: 'Plugins, Mods und Tools von Flux Network. Kostenlos auf Modrinth verfügbar.',
    siteName: 'Flux0',
  },
};

type Platform = 'modrinth';
type Category = 'Plugin' | 'Mod' | 'Datapack';

interface StoreItem {
  slug: string;
  name: string;
  category: Category;
  platform: Platform;
  platformUrl?: string;
  mcVersion: string;
  loader: string;
  server?: string;
  desc: string;
  version: string;
  tags: string[];
  downloads?: number;
  comingSoon?: boolean;
}

const ITEMS: StoreItem[] = [
  {
    slug: 'prismlobby',
    name: 'PrismLobby',
    category: 'Plugin',
    platform: 'modrinth',
    platformUrl: 'https://modrinth.com/plugin/prismlobby',
    mcVersion: '1.21.1',
    loader: 'Paper',
    server: 'Lyxora',
    desc: 'Lobby-Management Plugin für PaperMC-Server. Verwaltet Lobby-Bereiche, Spieler-Routing und bietet eine flexible Konfiguration für Server-Admins.',
    version: 'v1.0',
    tags: ['Lobby', 'Utility', 'Admin'],
    downloads: 65,
  },
  {
    slug: 'prismquests',
    name: 'PrismQuests',
    category: 'Plugin',
    platform: 'modrinth',
    mcVersion: '1.21.1',
    loader: 'Paper',
    server: 'Lyxora',
    desc: 'Quest-System Plugin für PaperMC-Server. Erstelle und verwalte Quests, Belohnungen und Fortschritte für deine Spieler.',
    version: 'v1.0',
    tags: ['Quests', 'Progression'],
    comingSoon: true,
  },
  {
    slug: 'prismeconomy',
    name: 'PrismEconomy',
    category: 'Plugin',
    platform: 'modrinth',
    mcVersion: '1.21.1',
    loader: 'Paper',
    server: 'Lyxora',
    desc: 'Wirtschaftssystem für PaperMC-Server. Währung, Shops, Transaktionen und eine vollständige Economy-API für andere Plugins.',
    version: 'v1.0',
    tags: ['Economy', 'Money', 'Shop'],
    comingSoon: true,
  },
  {
    slug: 'prismteam',
    name: 'PrismTeam',
    category: 'Plugin',
    platform: 'modrinth',
    mcVersion: '1.21.1',
    loader: 'Paper',
    server: 'Lyxora',
    desc: 'Team-Management Plugin für PaperMC-Server. Spieler können Teams gründen, Mitglieder einladen und gemeinsam Ziele verfolgen.',
    version: 'v1.0',
    tags: ['Teams', 'Social'],
    comingSoon: true,
  },
  {
    slug: 'prismboard',
    name: 'PrismBoard',
    category: 'Plugin',
    platform: 'modrinth',
    mcVersion: '1.21.1',
    loader: 'Paper',
    server: 'Lyxora',
    desc: 'Scoreboard & Leaderboard Plugin für PaperMC-Server. Zeigt Statistiken, Rankings und Live-Daten direkt im Scoreboard an.',
    version: 'v1.0',
    tags: ['Scoreboard', 'Stats'],
    comingSoon: true,
  },
  {
    slug: 'prismpets',
    name: 'PrismPets',
    category: 'Plugin',
    platform: 'modrinth',
    mcVersion: '1.21.1',
    loader: 'Paper',
    server: 'Lyxora',
    desc: 'Haustier-System für PaperMC-Server. Spieler können Haustiere sammeln, leveln und anpassen.',
    version: 'v1.0',
    tags: ['Pets', 'Cosmetics'],
    comingSoon: true,
  },
];

const MODRINTH_ICON = (
  <svg width="14" height="14" viewBox="0 0 512 514" fill="currentColor" aria-hidden="true">
    <path d="M503.16 323.56a248.5 248.5 0 0 1-44.67 83.17 251.26 251.26 0 0 1-72.57 60.46 254.63 254.63 0 0 1-93.6 27.14v-71.47a181.3 181.3 0 0 0 65.72-19.7 179.65 179.65 0 0 0 51.74-43.1 177.19 177.19 0 0 0 31.84-59.13 173.45 173.45 0 0 0 5.46-67.42 177.86 177.86 0 0 0-19.5-66.06 179.6 179.6 0 0 0-42.62-53.49A181.26 181.26 0 0 0 326.3 80.09a183.44 183.44 0 0 0-70.3-7.62V.78a255.88 255.88 0 0 1 95.18 23.52 258.49 258.49 0 0 1 77.3 57.62 262.52 262.52 0 0 1 50.59 85.44 266.62 266.62 0 0 1 14.29 99.08 265.51 265.51 0 0 1-9.08 55.12z"/>
    <path d="M256 480.11a224.34 224.34 0 0 1-87.45-17.44 227.69 227.69 0 0 1-72.69-49.23A230.9 230.9 0 0 1 48 340.56a233.53 233.53 0 0 1-9.4-78.56 234.34 234.34 0 0 1 24.63-91.7A232.06 232.06 0 0 1 120 103.4a228.33 228.33 0 0 1 75.28-39.49A225.78 225.78 0 0 1 256 56.68v71.19a155.32 155.32 0 0 0-57.73 9.65 157 157 0 0 0-50.8 29.24 158 158 0 0 0-37.08 48.23 160.1 160.1 0 0 0-14.74 62.37 162.11 162.11 0 0 0 7.47 54.73 160.14 160.14 0 0 0 31.37 51.18 157.6 157.6 0 0 0 50.37 36.19 155.56 155.56 0 0 0 65.07 15.17v71.48a2.21 2.21 0 0 1-1 .01z"/>
  </svg>
);

const CATEGORY_COLORS: Record<Category, { bg: string; border: string; text: string }> = {
  Plugin:   { bg: 'rgba(139,92,246,0.1)',  border: 'rgba(139,92,246,0.3)',  text: '#a78bfa' },
  Mod:      { bg: 'rgba(59,130,246,0.1)',  border: 'rgba(59,130,246,0.3)',  text: '#60a5fa' },
  Datapack: { bg: 'rgba(245,158,11,0.1)', border: 'rgba(245,158,11,0.3)', text: '#fbbf24' },
};

function PluginIcon({ name }: { name: string }) {
  return (
    <div className="store-item-icon">
      <span>{name.slice(0, 2)}</span>
    </div>
  );
}

export default async function StorePage({ searchParams }: { searchParams?: Promise<Record<string, string | string[] | undefined>> }) {
  const embed = ((await searchParams) || {}).embed === '1';
  if (!embed) redirect('/dashboard');
  const items = await Promise.all(ITEMS.map(async item => {
    if (item.platform !== 'modrinth' || !item.platformUrl || item.comingSoon) return item;
    const live = await modrinthDownloads(item.slug);
    return live === null ? item : { ...item, downloads: live };
  }));
  const prism = items.find(i => i.slug === 'prismlobby')?.downloads;
  return (
    <div className="embed-page">
      {/* HERO */}
      <div className="store-hero">
        <div className="container">
          <div className="section-label-row" style={{ justifyContent: 'center', marginBottom: '16px' }}>
            <span className="dot dot--grün" />
            STORE
          </div>
        </div>
      </div>

      {/* WEB SERVICES */}
      <section className="store-section">
        <div className="container">
          <div className="store-section-label">
            <span className="dot dot--blau" />
            WEBSEITEN
          </div>
          <h2 className="store-section-title">Wir bauen deine Webseite.</h2>
          <p className="store-section-sub">
            Professionelle Webseiten — gebaut, gepflegt und rechtlich auf dem neuesten Stand gehalten.
          </p>

          <div className="ws-grid">
            <div className="ws-card">
              <div className="ws-card-icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/>
                </svg>
              </div>
              <h3 className="ws-card-title">Webseiten-Entwicklung</h3>
              <p className="ws-card-desc">
                Moderne, schnelle Webseiten mit Next.js — individuell gestaltet, mobiloptimiert und SEO-ready. Von der Landing Page bis zum kompletten Auftritt.
              </p>
              <ul className="ws-card-list">
                <li>Design & Umsetzung nach deinen Wünschen</li>
                <li>Mobiloptimiert & schnell</li>
                <li>Domain, Hosting & Deployment</li>
                <li>Impressum & Datenschutzerklärung</li>
              </ul>
            </div>

            <div className="ws-card">
              <div className="ws-card-icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 20h9M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>
                </svg>
              </div>
              <h3 className="ws-card-title">Wartung & Pflege</h3>
              <p className="ws-card-desc">
                Wir halten deine Webseite aktuell — Inhalte anpassen, rechtliche Änderungen einpflegen und technische Updates durchführen.
              </p>
              <ul className="ws-card-list">
                <li>Regelmäßige Inhaltsaktualisierungen</li>
                <li>Impressum & Datenschutz aktuell halten</li>
                <li>Technische Updates & Bugfixes</li>
                <li>Ansprechpartner bei Fragen</li>
              </ul>
            </div>

            <div className="ws-card ws-card--cta">
              <div className="ws-card-icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                </svg>
              </div>
              <h3 className="ws-card-title">Interesse?</h3>
              <p className="ws-card-desc">
                Schreib uns auf Discord oder per E-Mail — wir besprechen dein Projekt und machen dir ein Angebot.
              </p>
              <a
                href="https://discord.gg/flux-network"
                className="store-card-cta"
                target="_blank"
                rel="noopener noreferrer"
                style={{ marginTop: 'auto' }}
              >
                <span>Discord schreiben</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M7 17L17 7M17 7H7M17 7v10"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ITEMS */}
      <section className="store-section" style={{ paddingTop: 0 }}>
        <div className="container">

          <div className="store-section-label">
            <span className="dot" style={{ background: '#1bd96a' }} />
            PLUGINS
          </div>
          <h2 className="store-section-title">Verfügbare Plugins</h2>
          <p className="store-section-sub">
            Alle Plugins werden aktiv gepflegt und sind kostenlos auf Modrinth verfügbar.
          </p>

          <div className="store-milestone">
            <div className="store-milestone-icon">🎉</div>
            <div className="store-milestone-text">
              <span className="store-milestone-title">{(prism ?? 65).toLocaleString('de-DE')} Downloads — Danke!</span>
              <span className="store-milestone-sub">PrismLobby steht bei {(prism ?? 65).toLocaleString('de-DE')} Downloads auf Modrinth. Danke an jeden, der das Plugin heruntergeladen und ausprobiert hat!</span>
            </div>
          </div>

          <div className="store-grid">
            {items.filter(i => i.category === 'Plugin').map(item => {
              const cat = CATEGORY_COLORS[item.category];
              return (
                <div key={item.slug} className={`store-card${item.comingSoon ? ' store-card--upcoming' : ''}`}>
                  <div className="store-card-top">
                    <div className="store-card-badges">
                      <span
                        className="store-badge"
                        style={{ background: cat.bg, borderColor: cat.border, color: cat.text }}
                      >
                        {item.category}
                      </span>
                      <span className="store-badge store-badge--modrinth">
                        {MODRINTH_ICON}
                        Modrinth
                      </span>
                      {item.downloads !== undefined && (
                        <span className="store-badge store-badge--downloads">
                          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3v13M5 14l7 7 7-7"/><path d="M5 21h14"/></svg>
                          {item.downloads.toLocaleString('de-DE')}
                        </span>
                      )}
                      {item.comingSoon && (
                        <span className="store-badge store-badge--soon">Bald</span>
                      )}
                    </div>
                  </div>

                  <div className="store-card-body">
                    <PluginIcon name={item.name} />
                    <div>
                      <div className="store-card-name">{item.name}</div>
                      <div className="store-card-version">{item.version}</div>
                    </div>
                  </div>

                  <p className="store-card-desc">{item.desc}</p>

                  <div className="store-card-meta">
                    {[
                      { label: 'MC', val: item.mcVersion },
                      { label: 'Loader', val: item.loader },
                      ...(item.server ? [{ label: 'Server', val: item.server }] : []),
                    ].map(m => (
                      <div key={m.label} className="store-meta-item">
                        <span className="store-meta-label">{m.label}</span>
                        <span className="store-meta-val">{m.val}</span>
                      </div>
                    ))}
                  </div>

                  <div className="store-card-tags">
                    {item.tags.map(tag => (
                      <span key={tag} className="mc-tag">
                        <span className="mc-tag-dot" />
                        {tag}
                      </span>
                    ))}
                  </div>

                  {item.comingSoon ? (
                    <div className="store-card-cta store-card-cta--disabled">
                      <span>In Entwicklung</span>
                    </div>
                  ) : (
                    <a
                      href={item.platformUrl}
                      className="store-card-cta"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span>Auf Modrinth ansehen</span>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M7 17L17 7M17 7H7M17 7v10"/>
                      </svg>
                    </a>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
