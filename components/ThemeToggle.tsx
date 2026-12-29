'use client';

import { useState, useEffect } from 'react';
import { useLang } from '@/lib/i18n';

type ThemePref = 'light' | 'dark' | 'system';

function SunIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="4" />
      <line x1="12" y1="2"  x2="12" y2="4"  />
      <line x1="12" y1="20" x2="12" y2="22" />
      <line x1="4.22" y1="4.22"  x2="5.64" y2="5.64"  />
      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
      <line x1="2"  y1="12" x2="4"  y2="12" />
      <line x1="20" y1="12" x2="22" y2="12" />
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}

function SystemIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <path d="M12 2a10 10 0 0 1 0 20V2z" fill="currentColor" stroke="none" />
    </svg>
  );
}

export default function ThemeToggle() {
  const { lang } = useLang();
  const [pref, setPref] = useState<ThemePref>('system');

  useEffect(() => {
    const stored = (localStorage.getItem('flux0-theme') as ThemePref) || 'system';
    setPref(stored);
  }, []);

  function apply(p: ThemePref) {
    setPref(p);
    localStorage.setItem('flux0-theme', p);
    const effective =
      p === 'system'
        ? window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
        : p;
    document.documentElement.setAttribute('data-theme', effective);
  }

  return (
    <div className="theme-toggle" role="group" aria-label={lang === 'de' ? 'Farbschema' : 'Colour scheme'}>
      <button className={`theme-btn${pref === 'light'  ? ' theme-btn--active' : ''}`}
        onClick={() => apply('light')}  aria-label={lang === 'de' ? 'Helles Design' : 'Light theme'}>
        <SunIcon />
      </button>
      <button className={`theme-btn${pref === 'dark'   ? ' theme-btn--active' : ''}`}
        onClick={() => apply('dark')}   aria-label={lang === 'de' ? 'Dunkles Design' : 'Dark theme'}>
        <MoonIcon />
      </button>
      <button className={`theme-btn${pref === 'system' ? ' theme-btn--active' : ''}`}
        onClick={() => apply('system')} aria-label={lang === 'de' ? 'Systemeinstellung' : 'System setting'}>
        <SystemIcon />
      </button>
    </div>
  );
}
