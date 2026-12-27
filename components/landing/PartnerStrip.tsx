'use client';

import { useLang } from '@/lib/i18n';

interface Partner {
  name: string;
  url: string;
}

const PARTNERS: Partner[] = [
  { name: 'Busbahnhof', url: 'https://discord.gg/busbahnhof' },
  { name: 'NYTRO', url: 'https://discord.gg/f4wJM8jPTv' },
];

export default function PartnerStrip() {
  const { lang } = useLang();
  const t = (de: string, en: string) => (lang === 'de' ? de : en);

  return (
    <section className="partner-strip" aria-label={t('Partner', 'Partners')}>
      <div className="partner-head">
        <span className="partner-eyebrow">{t('Partner', 'Partners')}</span>
        <p className="partner-sub">
          {t('Communities, mit denen wir zusammenarbeiten', 'Communities we work with')}
        </p>
      </div>

      <div className="partner-row">
        {PARTNERS.map((p) => (
          <a
            key={p.name}
            href={p.url}
            target="_blank"
            rel="noopener noreferrer"
            className="partner-item"
            aria-label={p.name}
          >
            <span>{p.name}</span>
          </a>
        ))}
      </div>
    </section>
  );
}
