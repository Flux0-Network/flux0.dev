import Link from 'next/link';

const PRODUCTS = [
  { name: 'Vreo',      desc: 'Discord-Bot für Server-Management', status: 'Live',  color: '#a78bfa', statusColor: '#4ade80', icon: '/vreo-icon.png' },
  { name: 'Vex0',      desc: 'Component Registry für Next.js',    status: 'Beta',  color: '#60a5fa', statusColor: '#fb923c', icon: '/vex0-icon.png' },
  { name: 'LumaSpace', desc: 'Discord-Bot für Communities',        status: 'Live',  color: '#fbbf24', statusColor: '#4ade80', icon: '/lumaspace-icon.png' },
  { name: 'FlowWave',  desc: 'Automation & Workflow Tools',        status: 'Dev',   color: '#4ade80', statusColor: '#60a5fa', icon: '/flowwave-icon.png' },
  { name: 'Vylder',    desc: 'Web-App Builder',                    status: 'Soon',  color: '#f97316', statusColor: '#444',    icon: '/vylder-icon.png' },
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

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
        gap: '12px',
        marginTop: 'clamp(2.5rem, 5vw, 4rem)',
      }}>
        {PRODUCTS.map((p, i) => (
          <div
            key={p.name}
            className="hpc"
            style={{ animationDelay: `${0.5 + i * 0.08}s` } as React.CSSProperties}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
              <div style={{
                width: 36,
                height: 36,
                borderRadius: 10,
                background: `${p.color}18`,
                border: `1px solid ${p.color}35`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden',
              }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.icon} alt={p.name} style={{ width: 24, height: 24, objectFit: 'contain' }} />
              </div>
              <span style={{
                fontSize: '0.65rem',
                fontWeight: 700,
                letterSpacing: '0.06em',
                textTransform: 'uppercase' as const,
                color: p.statusColor,
                background: `${p.statusColor}18`,
                padding: '3px 9px',
                borderRadius: 100,
              }}>
                {p.status}
              </span>
            </div>
            <div style={{ fontSize: '0.95rem', fontWeight: 700, letterSpacing: '-0.01em', marginBottom: 4 }}>
              {p.name}
            </div>
            <div style={{ fontSize: '0.78rem', color: 'var(--t2)', lineHeight: 1.5 }}>
              {p.desc}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
