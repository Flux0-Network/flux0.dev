import Link from 'next/link';

export default function HeroSection() {
  return (
    <section className="hero container">
      <div className="hero-grid">
        <div className="hero-content">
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
            <div className="hero-stats" data-reveal data-reveal-delay="240">
              <span><b>6</b> Produkte</span>
              <span className="hero-stats-sep" />
              <span><b>1.200+</b> Community-Mitglieder</span>
              <span className="hero-stats-sep" />
              <span><b>Open Source</b></span>
            </div>
          </div>
        </div>
        <div className="hero-visual" data-reveal data-reveal-delay="120" />
      </div>
    </section>
  );
}
