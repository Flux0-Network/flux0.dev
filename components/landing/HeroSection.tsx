import Link from 'next/link';

const PRODUCTS = [
  { name: 'Vreo',      desc: 'Discord-Bot für Server-Management', status: 'Live',  statusColor: '#4ade80', accent: '#a78bfa' },
  { name: 'Vex0',      desc: 'Component Registry für Next.js',    status: 'Beta',  statusColor: '#fb923c', accent: '#60a5fa' },
  { name: 'LumaSpace', desc: 'Discord-Bot für Communities',        status: 'Live',  statusColor: '#4ade80', accent: '#fbbf24' },
  { name: 'FlowWave',  desc: 'Automation & Workflow Tools',        status: 'Dev',   statusColor: '#60a5fa', accent: '#4ade80' },
  { name: 'Vylder',    desc: 'Web-App Builder',                    status: 'Soon',  statusColor: '#555',    accent: '#f97316' },
];

const ROW = 'FLUX0 · BAUEN · SHIPPEN · WACHSEN · ';
const ROWS = Array.from({ length: 22 }, (_, i) =>
  ROW.repeat(14).slice(i % ROW.length)
);

export default function HeroSection() {
  return (
    <section className="hero hero--center container">
      <div className="hero-bg-text" aria-hidden>
        {ROWS.map((row, i) => (
          <div
            key={i}
            className="hero-bg-row"
            style={{ whiteSpace: 'nowrap', overflow: 'hidden' }}
          >
            {row}
          </div>
        ))}
      </div>
      <p className="hero-eyebrow" data-reveal>Flux0 · Studio & Produkte</p>
      <h1 className="hero-title" data-reveal data-reveal-delay="80">
        Bauen. Shippen. <em>Wachsen.</em>
      </h1>
      <p className="hero-sub" data-reveal data-reveal-delay="140">
        Wir bauen Discord-Bots, Web-Apps und Developer-Tools —
        von der ersten Idee bis zum fertigen Produkt.
      </p>
      <div className="hero-cta" data-reveal data-reveal-delay="200">
        <Link href="#produkte" className="btn-primary">Produkte ansehen</Link>
        <a
          href="https://discord.gg/D9GwqWpwHT"
          target="_blank"
          rel="noopener"
          className="btn-ghost"
        >
          Community
        </a>
      </div>

      <div className="hero-cards" data-reveal data-reveal-delay="280">
        {PRODUCTS.map((p) => (
          <div key={p.name} className="hcard">
            <div className="hcard-top">
              <span className="hcard-name">{p.name}</span>
              <span className="hcard-status" style={{ color: p.statusColor, background: `${p.statusColor}18` }}>
                {p.status}
              </span>
            </div>
            <span className="hcard-desc">{p.desc}</span>
            <div className="hcard-bar" style={{ background: p.accent }} />
          </div>
        ))}
      </div>
    </section>
  );
}
