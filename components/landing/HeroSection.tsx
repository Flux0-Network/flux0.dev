import Link from 'next/link';

export default function HeroSection() {
  return (
    <section className="hero hero--center container">
      <h1 className="hero-title" data-reveal data-reveal-delay="80">
        Wir bauen <em>Discord-Bots</em>, Web-Apps und Developer-Tools.
      </h1>
      <p className="hero-sub" data-reveal data-reveal-delay="140">
        Von der ersten Idee bis zum fertigen Produkt — ein Studio, ein Workspace.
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
