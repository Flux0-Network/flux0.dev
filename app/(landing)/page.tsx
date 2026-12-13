import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/landing/Navbar';
import HeroSection from '@/components/landing/HeroSection';
import SiteFooter from '@/components/landing/SiteFooter';
import CookieNotice from '@/components/landing/CookieNotice';
import IntroOverlay from '@/components/landing/IntroOverlay';
import { UPDATES } from './changelog/updates-data';

export const metadata: Metadata = {
  title: 'Flux0 · Studio & Produkte',
  description: 'Flux0 baut Discord-Bots, Web-Apps und Developer-Tools. LumaSpace, Vreo, FlowWave, Vylder und mehr.',
  openGraph: {
    type: 'website',
    url: 'https://flux0.dev/',
    title: 'Flux0 · Studio & Produkte',
    description: 'Digitales Produktstudio — Discord-Bots, Web-Apps, Minecraft-Plugins.',
    images: [{ url: 'https://flux0.dev/og-image.png', width: 1200, height: 630 }],
    siteName: 'Flux0',
    locale: 'de_DE',
  },
  twitter: {
    card: 'summary_large_image',
    site: '@flux0dev',
    title: 'Flux0 · Studio & Produkte',
    description: 'Digitales Produktstudio — Discord-Bots, Web-Apps, Minecraft-Plugins.',
    images: ['https://flux0.dev/og-image.png'],
  },
  alternates: { canonical: 'https://flux0.dev/' },
};

const PRODUCTS = [
  { num: '01', name: 'LumaSpace', desc: 'KI-gestütztes Team-Dashboard', status: 'live',  statusLabel: 'LIVE',  href: 'https://lumaspace.de/',             external: true  },
  { num: '02', name: 'Vreo',       desc: 'All-in-one Discord-Bot',        status: 'beta',  statusLabel: 'BETA',  href: 'https://vreo.app',                  external: true  },
  { num: '03', name: 'FlowWave',   desc: 'Developer-Framework für Flows', status: 'beta',  statusLabel: 'BETA',  href: 'https://flowwave.app',              external: true  },
  { num: '04', name: 'Vylder',     desc: 'TradingView-Indikatoren',       status: 'live',  statusLabel: 'LIVE',  href: '/changelog',                        external: false },
  { num: '05', name: 'Vex0',       desc: 'Discord XP & Leveling System',  status: 'dev',   statusLabel: 'DEV',   href: '/changelog',                        external: false },
  { num: '06', name: 'PrismLobby', desc: 'Minecraft-Lobby-Plugin',        status: 'live',  statusLabel: 'LIVE',  href: '/store',                            external: false },
];

export default function LandingPage() {
  const latestUpdates = UPDATES.slice(0, 5);

  return (
    <>
      <IntroOverlay />
      <Navbar />
      <main>

        {/* ── Hero ───────────────────────────────── */}
        <HeroSection />

        {/* ── Products ───────────────────────────── */}
        <section id="produkte" className="work-section">
          <div className="container">
            <div className="work-header" data-reveal>
              <span className="work-header-title">Produkte</span>
              <span className="work-header-count">0{PRODUCTS.length}</span>
            </div>
            <div className="work-list">
              {PRODUCTS.map((p, i) => (
                <a
                  key={p.num}
                  href={p.href}
                  className="work-item"
                  data-reveal
                  data-reveal-delay={i * 60}
                  target={p.external ? '_blank' : undefined}
                  rel={p.external ? 'noopener' : undefined}
                >
                  <span className="work-num">{p.num}</span>
                  <span className="work-item-name">{p.name}</span>
                  <span className="work-item-desc">{p.desc}</span>
                  <span className={`work-item-status ws-${p.status}`}>{p.statusLabel}</span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* ── Spotlight: Vreo ────────────────────── */}
        <section className="spotlight">
          <div className="container">
            <div className="spotlight-inner" data-reveal>
              <div className="spotlight-text">
                <p className="spotlight-label">
                  Vreo
                  <span className="spotlight-label-status ws-beta">BETA</span>
                </p>
                <h2 className="spotlight-title">
                  Der Bot,<br />
                  den dein<br />
                  Server braucht.
                </h2>
                <p className="spotlight-desc">
                  Economy, XP, Moderation, Geburtstage, Zähl-Spiel — alles in einem Bot.
                  Einrichtung in 5 Minuten, keine Kompromisse.
                </p>
                <ul className="spotlight-features">
                  <li>Vollständige Wirtschaft mit Börse und Krypto</li>
                  <li>XP, Level und Rollen-Belohnungen</li>
                  <li>AI-Assistent per DM erreichbar</li>
                  <li>Server entdecken &amp; Partner-Programm</li>
                </ul>
                <a href="https://vreo.app" target="_blank" rel="noopener" className="btn-primary">
                  vreo.app →
                </a>
              </div>
              <div className="spotlight-visual" aria-hidden="true">
                <span style={{ color: 'var(--t3)', fontSize: '0.8rem', fontWeight: 600 }}>vreo.app</span>
              </div>
            </div>
          </div>
        </section>

        {/* ── Spotlight: LumaSpace ───────────────── */}
        <section className="spotlight">
          <div className="container">
            <div className="spotlight-inner spotlight-inner--flip" data-reveal>
              <div className="spotlight-text">
                <p className="spotlight-label">
                  LumaSpace
                  <span className="spotlight-label-status ws-live">LIVE</span>
                </p>
                <h2 className="spotlight-title">
                  Dein Team.<br />
                  Eine<br />
                  Plattform.
                </h2>
                <p className="spotlight-desc">
                  KI-gestütztes Dashboard für Teams — Checklisten, Projekte,
                  Knowledge-Base und Metriken an einem Ort.
                </p>
                <ul className="spotlight-features">
                  <li>Projekte, Aufgaben und Sprints</li>
                  <li>Integrierte Knowledge-Base mit KI-Suche</li>
                  <li>Team-Metriken und Reports</li>
                  <li>Rollenbasierte Zugriffsrechte</li>
                </ul>
                <a href="https://lumaspace.de/" target="_blank" rel="noopener" className="btn-primary">
                  lumaspace.de →
                </a>
              </div>
              <div className="spotlight-visual" aria-hidden="true">
                <span style={{ color: 'var(--t3)', fontSize: '0.8rem', fontWeight: 600 }}>lumaspace.de</span>
              </div>
            </div>
          </div>
        </section>

        {/* ── Changelog strip ────────────────────── */}
        <section className="cl-strip">
          <div className="container">
            <div className="cl-strip-header" data-reveal>
              <h2 className="cl-strip-title">Updates</h2>
              <Link href="/changelog" className="btn-ghost" style={{ fontSize: '0.82rem', padding: '7px 14px' }}>
                Alle ansehen →
              </Link>
            </div>
            <div className="cl-strip-list">
              {latestUpdates.map((u, i) => (
                <Link key={u.slug} href={`/changelog/${u.slug}`} className="cl-strip-item" data-reveal data-reveal-delay={i * 50}>
                  <span className="cl-strip-date">{u.date}</span>
                  <span className="cl-strip-name">{u.title}</span>
                  <span className="cl-strip-desc">{(u as { tagline?: string }).tagline ?? ''}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA ────────────────────────────────── */}
        <section className="cta-band">
          <div className="container">
            <h2 className="cta-band-title" data-reveal>Werde Teil<br />der Community.</h2>
            <p className="cta-band-sub" data-reveal data-reveal-delay="80">
              Tritt unserem Discord bei und bleib auf dem neuesten Stand aller Produkte.
            </p>
            <div className="cta-band-actions" data-reveal data-reveal-delay="140">
              <a
                href="https://discord.gg/D9GwqWpwHT"
                target="_blank"
                rel="noopener"
                className="btn-primary"
              >
                Discord beitreten
              </a>
              <Link href="/changelog" className="btn-ghost">Updates ansehen</Link>
            </div>
          </div>
        </section>

      </main>
      <SiteFooter />
      <CookieNotice />
    </>
  );
}
