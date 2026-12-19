import { Pinned } from '@/components/motion';

interface Product {
  key: string; name: string; cat: string; color: string; url: string;
  status: string; soon?: boolean; desc: string; tags: string[];
}

const PRODUCTS: Product[] = [
  { key: 'vreo', name: 'Vreo', cat: 'Discord-Bot', color: '#a78bfa', url: 'https://vreo.app', status: 'Live', desc: 'Discord-Bot mit Börse, Economy, Moderation und einem Assistenten, der zurückschreibt — alles in einem.', tags: ['Börse', 'Economy', 'Moderation', 'Assistent'] },
  { key: 'vex0', name: 'Vex0', cat: 'Component Registry', color: '#60a5fa', url: 'https://vex0.dev', status: 'Live', desc: 'Fertige UI-Komponenten im shadcn-Stil — per CLI direkt in dein Projekt geholt, inklusive Quellcode.', tags: ['Components', 'CLI', 'shadcn'] },
  { key: 'lumaspace', name: 'LumaSpace', cat: 'Community', color: '#fbbf24', url: 'https://lumaspace.de', status: 'Live', desc: 'Community-Plattform rund um Discord — eigene Seiten, Mitglieder-Verwaltung und Events an einem Ort.', tags: ['Community', 'Events', 'Mitglieder'] },
  { key: 'flowwave', name: 'FlowWave', cat: 'Automation', color: '#4ade80', url: 'https://flowwave.app', status: 'Live', desc: 'Automationen per Web-Builder zusammenklicken — auf Events reagieren und Aktionen auslösen, ganz ohne Code.', tags: ['Automation', 'No-Code', 'Events'] },
  { key: 'vylder', name: 'Vylder', cat: 'Web-App Builder', color: '#f97316', url: '', status: 'Bald', soon: true, desc: 'Web-Apps visuell zusammenbauen und direkt deployen. Aktuell in Entwicklung — über Updates bekommst du den Launch mit.', tags: ['Web-Apps', 'Builder', 'Deploy'] },
];

const Arrow = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);

function Scene({ p }: { p: Product }) {
  return (
    <div className="prodsc-scene" style={{ ['--pc' as string]: p.color }}>
      <div className="prodsc-cap">
        <span className="prodsc-eyebrow">{p.cat}</span>
        <h3 className="prodsc-h">{p.name}</h3>
        <p className="prodsc-p">{p.desc}</p>
        <div className="prodsc-tags">
          {p.tags.map((t) => <span key={t} className="prodsc-tag">{t}</span>)}
        </div>
        {p.url ? (
          <a className="prodsc-cta" href={p.url} target="_blank" rel="noopener">{p.name} öffnen <Arrow /></a>
        ) : (
          <span className="prodsc-cta soon">Bald verfügbar</span>
        )}
      </div>
      <div className="prodsc-visual">
        <div className="prodsc-card">
          <span className={`prodsc-badge${p.soon ? ' soon' : ''}`}>{p.status}</span>
          <span className="prodsc-icon"><img src={`/products/${p.key}.png`} alt={p.name} /></span>
          <b className="prodsc-name">{p.name}</b>
          <span className="prodsc-cat">{p.cat}</span>
        </div>
      </div>
    </div>
  );
}

export default function ProductScroll() {
  return (
    <Pinned
      id="produkte"
      className="prodsc-pinned container"
      stepLength={80}
      intro={
        <div className="prodsc-intro">
          <span className="prodsc-intro-eyebrow">Produkte</span>
          <h2 className="prodsc-intro-h">Ein Studio, viele Produkte.</h2>
        </div>
      }
      steps={PRODUCTS.map((p) => <Scene key={p.key} p={p} />)}
    />
  );
}
