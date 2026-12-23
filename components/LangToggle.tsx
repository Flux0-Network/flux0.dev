'use client';

import { useLang } from '@/lib/i18n';

export default function LangToggle() {
  const { lang, setLang } = useLang();
  return (
    <div className="lang-toggle" role="group" aria-label="Sprache / Language">
      <button
        className={`lang-btn${lang === 'de' ? ' lang-btn--active' : ''}`}
        onClick={() => setLang('de')}
        aria-label="Deutsch"
        aria-pressed={lang === 'de'}
      >
        DE
      </button>
      <button
        className={`lang-btn${lang === 'en' ? ' lang-btn--active' : ''}`}
        onClick={() => setLang('en')}
        aria-label="English"
        aria-pressed={lang === 'en'}
      >
        EN
      </button>
    </div>
  );
}
