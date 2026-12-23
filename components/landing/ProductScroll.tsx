'use client';

import { Pinned } from '@/components/motion';
import { useLang, type Lang } from '@/lib/i18n';

interface Product {
  key: string; name: string; color: string; url: string; soon?: boolean;
  cat: { de: string; en: string };
  status: { de: string; en: string };
  desc: { de: string; en: string };
  tags: { de: string[]; en: string[] };
}

const PRODUCTS: Product[] = [
  {
    key: 'vreo', name: 'Vreo', color: '#a78bfa', url: 'https://vreo.app',
    cat: { de: 'Discord-Bot', en: 'Discord bot' },
    status: { de: 'Live', en: 'Live' },
    desc: {
      de: 'Discord-Bot mit Börse, Economy, Moderation und einem Assistenten, der zurückschreibt — alles in einem.',
      en: 'A Discord bot with a stock market, economy, moderation and an assistant that writes back — all in one.',
    },
    tags: { de: ['Börse', 'Economy', 'Moderation', 'Assistent'], en: ['Stock market', 'Economy', 'Moderation', 'Assistant'] },
  },
  {
    key: 'vex0', name: 'Vex0', color: '#60a5fa', url: 'https://vex0.dev',
    cat: { de: 'Component Registry', en: 'Component registry' },
    status: { de: 'Live', en: 'Live' },
    desc: {
      de: 'Fertige UI-Komponenten im shadcn-Stil — per CLI direkt in dein Projekt geholt, inklusive Quellcode.',
      en: 'Ready-made UI components in shadcn style — pulled straight into your project via CLI, source code included.',
    },
    tags: { de: ['Components', 'CLI', 'shadcn'], en: ['Components', 'CLI', 'shadcn'] },
  },
  {
    key: 'lumaspace', name: 'LumaSpace', color: '#fbbf24', url: 'https://lumaspace.de',
    cat: { de: 'Community', en: 'Community' },
    status: { de: 'Live', en: 'Live' },
    desc: {
      de: 'Community-Plattform rund um Discord — eigene Seiten, Mitglieder-Verwaltung und Events an einem Ort.',
      en: 'A community platform around Discord — your own pages, member management and events in one place.',
    },
    tags: { de: ['Community', 'Events', 'Mitglieder'], en: ['Community', 'Events', 'Members'] },
  },
  {
    key: 'flowwave', name: 'FlowWave', color: '#4ade80', url: 'https://flowwave.app',
    cat: { de: 'Automation', en: 'Automation' },
    status: { de: 'Live', en: 'Live' },
    desc: {
      de: 'Automationen per Web-Builder zusammenklicken — auf Events reagieren und Aktionen auslösen, ganz ohne Code.',
      en: 'Click together automations in a web builder — react to events and trigger actions, entirely without code.',
    },
    tags: { de: ['Automation', 'No-Code', 'Events'], en: ['Automation', 'No-code', 'Events'] },
  },
  {
    key: 'vylder', name: 'Vylder', color: '#f97316', url: '', soon: true,
    cat: { de: 'Web-App Builder', en: 'Web-app builder' },
    status: { de: 'Bald', en: 'Soon' },
    desc: {
      de: 'Web-Apps visuell zusammenbauen und direkt deployen. Aktuell in Entwicklung — über Updates bekommst du den Launch mit.',
      en: 'Visually assemble web apps and deploy them directly. Currently in development — follow Updates to catch the launch.',
    },
    tags: { de: ['Web-Apps', 'Builder', 'Deploy'], en: ['Web apps', 'Builder', 'Deploy'] },
  },
];

const Arrow = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);

function Scene({ p, lang }: { p: Product; lang: Lang }) {
  return (
    <div className="prodsc-scene" style={{ ['--pc' as string]: p.color }}>
      <div className="prodsc-cap">
        <span className="prodsc-eyebrow">{p.cat[lang]}</span>
        <h3 className="prodsc-h">{p.name}</h3>
        <p className="prodsc-p">{p.desc[lang]}</p>
        <div className="prodsc-tags">
          {p.tags[lang].map((t) => <span key={t} className="prodsc-tag">{t}</span>)}
        </div>
        {p.url ? (
          <a className="prodsc-cta" href={p.url} target="_blank" rel="noopener">
            {lang === 'de' ? `${p.name} öffnen` : `Open ${p.name}`} <Arrow />
          </a>
        ) : (
          <span className="prodsc-cta soon">{lang === 'de' ? 'Bald verfügbar' : 'Coming soon'}</span>
        )}
      </div>
      <div className="prodsc-visual">
        <div className="prodsc-card">
          <span className={`prodsc-badge${p.soon ? ' soon' : ''}`}>{p.status[lang]}</span>
          <span className="prodsc-icon"><img src={`/products/${p.key}.png`} alt={p.name} /></span>
          <b className="prodsc-name">{p.name}</b>
          <span className="prodsc-cat">{p.cat[lang]}</span>
        </div>
      </div>
    </div>
  );
}

export default function ProductScroll() {
  const { lang } = useLang();
  return (
    <Pinned
      id="produkte"
      className="prodsc-pinned container"
      stepLength={80}
      intro={
        <div className="prodsc-intro">
          <span className="prodsc-intro-eyebrow">{lang === 'de' ? 'Produkte' : 'Products'}</span>
          <h2 className="prodsc-intro-h">{lang === 'de' ? 'Ein Studio, viele Produkte.' : 'One studio, many products.'}</h2>
        </div>
      }
      steps={PRODUCTS.map((p) => <Scene key={p.key} p={p} lang={lang} />)}
    />
  );
}
