'use client';

import { Pinned } from '@/components/motion';
import HubMock, { type HubHighlight } from './HubMock';
import { useLang } from '@/lib/i18n';

function Scene({ eyebrow, h, p, highlight }: { eyebrow: string; h: string; p: string; highlight: HubHighlight }) {
  const pan = highlight === 'products' || highlight === 'activity' ? 'bottom' : 'top';
  return (
    <div className="feat-scene">
      <div className="feat-cap">
        <span className="feat-eyebrow">{eyebrow}</span>
        <h3 className="feat-h">{h}</h3>
        <p className="feat-p">{p}</p>
      </div>
      <div className="feat-visual" data-pan={pan}>
        <HubMock highlight={highlight} />
      </div>
    </div>
  );
}

const SCENES: { eyebrow: { de: string; en: string }; h: { de: string; en: string }; p: { de: string; en: string }; highlight: HubHighlight; key: string }[] = [
  {
    key: 'u',
    eyebrow: { de: 'Der Flux0 Hub', en: 'The Flux0 Hub' },
    h: { de: 'Alles auf einen Blick.', en: 'Everything at a glance.' },
    p: {
      de: 'Dein Projekt-Status, Dokumente, offene Tickets und das Wachstum deiner Community — zusammengefasst auf einer Startseite.',
      en: 'Your project status, documents, open tickets and your community growth — all brought together on one home screen.',
    },
    highlight: 'all',
  },
  {
    key: 'p',
    eyebrow: { de: '⌘K · Command-Palette', en: '⌘K · Command palette' },
    h: { de: 'Von überall erreichbar.', en: 'Reachable from anywhere.' },
    p: {
      de: 'Ein Tastendruck öffnet jedes Produkt und jede Aktion — ohne Klicken durch Menüs. Dein ganzes Studio, eine Suche.',
      en: 'One keystroke opens every product and action — no clicking through menus. Your whole studio, one search.',
    },
    highlight: 'palette',
  },
  {
    key: 'pr',
    eyebrow: { de: 'Deine Produkte', en: 'Your products' },
    h: { de: 'Alle Produkte, ein Login.', en: 'All products, one login.' },
    p: {
      de: 'Vreo, Vex0, LumaSpace und mehr — verbunden über einen Account. Status auf einen Blick, mit einem Klick geöffnet.',
      en: 'Vreo, Vex0, LumaSpace and more — connected through one account. Status at a glance, opened with a single click.',
    },
    highlight: 'products',
  },
  {
    key: 'a',
    eyebrow: { de: 'Live-Aktivität', en: 'Live activity' },
    h: { de: 'Immer up to date.', en: 'Always up to date.' },
    p: {
      de: 'Jedes Ereignis aus deinen Produkten landet im Hub — Server-Joins, Releases, Automationen. Echtzeit, an einem Ort.',
      en: 'Every event from your products lands in the Hub — server joins, releases, automations. Real time, in one place.',
    },
    highlight: 'activity',
  },
];

export default function HubFeatureScroll() {
  const { lang } = useLang();
  return (
    <Pinned
      id="features"
      className="feat-pinned container"
      stepLength={90}
      steps={SCENES.map((s) => (
        <Scene key={s.key} eyebrow={s.eyebrow[lang]} h={s.h[lang]} p={s.p[lang]} highlight={s.highlight} />
      ))}
    />
  );
}
