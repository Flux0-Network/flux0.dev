import Link from 'next/link';

const PRODUCTS = [
  { name: 'Vreo',       desc: 'Discord-Bot für Server-Management',  status: 'live',  color: '#a78bfa' },
  { name: 'Vex0',       desc: 'Component Registry für Next.js',     status: 'beta',  color: '#60a5fa' },
  { name: 'LumaSpace',  desc: 'Discord-Bot für Communities',         status: 'live',  color: '#fbbf24' },
  { name: 'FlowWave',   desc: 'Automation & Workflow Tools',         status: 'dev',   color: '#4ade80' },
  { name: 'Vylder',     desc: 'Web-App Builder',                     status: 'soon',  color: '#f97316' },
];

export default function HeroSection() {
  return (
    <section className="hero container">
      <p className="hero-eyebrow" data-reveal>Flux0 · Studio & Produkte</p>
      <h1 className="hero-title" data-reveal data-reveal-delay="80">
        Bauen.<br />
        Shippen.<br />
        <em>Wachsen.</em>
      </h1>
      <div className="hero-hr" />
      <div className="hero-bottom" data-reveal data-reveal-delay="160">
        <p className="hero-sub">
          Wir bauen Discord-Bots, Web-Apps und Developer-Tools —
          von der ersten Idee bis zum fertigen Produkt.
        </p>
        <div className="hero-cta">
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
      </div>

      <div className="hero-showcase">
        {PRODUCTS.map((p, i) => (
          <div
            key={p.name}
            className="hero-product-card"
            style={{ animationDelay: `${0.6 + i * 0.1}s`, '--accent-color': p.color } as React.CSSProperties}
          >
            <div className="hpc-dot" style={{ background: p.color }} />
            <div className="hpc-info">
              <span className="hpc-name">{p.name}</span>
              <span className="hpc-desc">{p.desc}</span>
            </div>
            <span className={`work-item-status ws-${p.status}`}>
              {p.status === 'live' ? 'Live' : p.status === 'beta' ? 'Beta' : p.status === 'dev' ? 'Dev' : 'Soon'}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
