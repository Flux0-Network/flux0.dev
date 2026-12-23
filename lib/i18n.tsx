'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

export type Lang = 'de' | 'en';

interface LangCtx {
  lang: Lang;
  setLang: (l: Lang) => void;
}

const Ctx = createContext<LangCtx>({ lang: 'de', setLang: () => {} });

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>('de');

  useEffect(() => {
    try {
      const s = localStorage.getItem('flux0-lang') as Lang | null;
      if (s === 'de' || s === 'en') setLangState(s);
    } catch {}
  }, []);

  useEffect(() => {
    try { document.documentElement.lang = lang; } catch {}
  }, [lang]);

  function setLang(l: Lang) {
    setLangState(l);
    try { localStorage.setItem('flux0-lang', l); } catch {}
  }

  return <Ctx.Provider value={{ lang, setLang }}>{children}</Ctx.Provider>;
}

export function useLang() {
  return useContext(Ctx);
}

/** Pick a value for the current language from a `{ de, en }` pair. */
export function usePick() {
  const { lang } = useContext(Ctx);
  return <T,>(pair: { de: T; en: T }): T => pair[lang];
}
