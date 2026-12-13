import Link from 'next/link';

export default function HeroSection() {
  return (
    <section className="hero container">
      <p className="hero-eyebrow" data-reveal>Flux0 · Studio & Produkte</p>
      <h1 className="hero-title" data-reveal data-reveal-delay="80">
        BAUEN.<br />
        SHIPPEN.<br />
        <em>WACHSEN.</em>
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
    </section>
  );
}
