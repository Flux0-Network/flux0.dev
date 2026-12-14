import Link from 'next/link';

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
    </section>
  );
}
