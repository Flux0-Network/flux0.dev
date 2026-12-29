'use client';

import { useLang } from '@/lib/i18n';

export default function CommunityHero() {
  const { lang } = useLang();

  return (
    <section className="hero hero--center container">
      <span className="hero-eyebrow" data-reveal>
        Community
      </span>

      <h1 className="hero-title" data-reveal data-reveal-delay="80">
        {lang === 'de' ? (
          <>Werde Teil von <em>Flux Network</em>.</>
        ) : (
          <>Become part of <em>Flux Network</em>.</>
        )}
      </h1>

      <p className="hero-sub" data-reveal data-reveal-delay="140">
        {lang === 'de'
          ? 'Eine aktive Community rund um Technik, Gaming und Entwicklung — komm auf unseren Discord.'
          : 'An active community around tech, gaming and development — come join us on Discord.'}
      </p>

      <div className="hero-cta" data-reveal data-reveal-delay="200">
        <a
          href="https://discord.gg/flux-network"
          target="_blank"
          rel="noopener"
          className="btn-primary"
        >
          {lang === 'de' ? 'Discord beitreten' : 'Join Discord'}
        </a>
        <a href="#themen" className="btn-ghost">
          {lang === 'de' ? 'Themen ansehen' : 'Browse topics'}
        </a>
      </div>
    </section>
  );
}
