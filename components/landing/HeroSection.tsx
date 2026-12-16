import Link from 'next/link';

const PRODUCTS = [
  { name: 'Vreo',      desc: 'Discord-Bot für Server-Management', status: 'Live',  statusColor: '#4ade80', accent: '#a78bfa', bar: 78 },
  { name: 'Vex0',      desc: 'Component Registry für Next.js',    status: 'Beta',  statusColor: '#fb923c', accent: '#60a5fa', bar: 54 },
  { name: 'LumaSpace', desc: 'Discord-Bot für Communities',        status: 'Live',  statusColor: '#4ade80', accent: '#fbbf24', bar: 66 },
  { name: 'FlowWave',  desc: 'Automation & Workflow Tools',        status: 'Dev',   statusColor: '#60a5fa', accent: '#4ade80', bar: 42 },
  { name: 'Vylder',    desc: 'Web-App Builder',                    status: 'Soon',  statusColor: '#555',    accent: '#f97316', bar: 35 },
];

export default function HeroSection() {
  return (
    <section className="hero hero--center container">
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

      <div className="hero-mockup" data-reveal data-reveal-delay="280">
        <div className="mockup-glow" aria-hidden />
        <div className="mockup-window">
          <div className="mockup-bar">
            <span className="mockup-dot" style={{ background: '#ff5f57' }} />
            <span className="mockup-dot" style={{ background: '#febc2e' }} />
            <span className="mockup-dot" style={{ background: '#28c840' }} />
            <div className="mockup-tabs">
              {PRODUCTS.map((p, i) => (
                <span key={p.name} className={`mockup-tab${i === 0 ? ' is-active' : ''}`}>
                  {p.name}
                </span>
              ))}
            </div>
          </div>
          <div className="mockup-body">
            <aside className="mockup-side">
              {['Dashboard', 'Projekte', 'Tickets', 'Analytics', 'Settings'].map((n, i) => (
                <span key={n} className={`mockup-nav${i === 0 ? ' is-active' : ''}`}>{n}</span>
              ))}
            </aside>
            <div className="mockup-main">
              <div className="mockup-stats">
                {PRODUCTS.slice(0, 4).map((p) => (
                  <div key={p.name} className="mockup-stat">
                    <span className="mockup-stat-dot" style={{ background: p.accent, color: p.accent }} />
                    <span className="mockup-stat-name">{p.name}</span>
                    <span className="mockup-stat-status" style={{ color: p.statusColor }}>{p.status}</span>
                  </div>
                ))}
              </div>
              <div className="mockup-rows">
                {PRODUCTS.map((p) => (
                  <div key={p.name} className="mockup-row">
                    <span className="mockup-row-bar" style={{ background: p.accent, color: p.accent, width: `${p.bar}%` }} />
                    <span className="mockup-row-label">{p.desc}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
