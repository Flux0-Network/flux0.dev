'use client';

import Link from 'next/link';
import { useLang } from '@/lib/i18n';

export default function HeroSection() {
  const { lang } = useLang();
  return (
    <section className="hero hero--center container">
      <h1 className="hero-title" data-reveal data-reveal-delay="80">
        {lang === 'de' ? (
          <>Wir bauen <em>Discord-Bots</em>, Web-Apps und Developer-Tools.</>
        ) : (
          <>We build <em>Discord bots</em>, web apps and developer tools.</>
        )}
      </h1>
      <p className="hero-sub" data-reveal data-reveal-delay="140">
        {lang === 'de'
          ? 'Von der ersten Idee bis zum fertigen Produkt — ein Studio, ein Workspace.'
          : 'From the first idea to the finished product — one studio, one workspace.'}
      </p>
      <div className="hero-cta" data-reveal data-reveal-delay="200">
        <Link href="#produkte" className="btn-primary">
          {lang === 'de' ? 'Produkte ansehen' : 'View products'}
        </Link>
        <a
          href="https://discord.gg/flux-network"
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
