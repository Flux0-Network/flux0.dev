import { Pinned } from '@/components/motion';
import HubMock, { type HubHighlight } from './HubMock';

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

export default function HubFeatureScroll() {
  return (
    <Pinned
      id="features"
      className="feat-pinned container"
      stepLength={90}
      steps={[
        <Scene
          key="u"
          eyebrow="Der Flux0 Hub"
          h="Alles auf einen Blick."
          p="Dein Projekt-Status, Dokumente, offene Tickets und das Wachstum deiner Community — zusammengefasst auf einer Startseite."
          highlight="all"
        />,
        <Scene
          key="p"
          eyebrow="⌘K · Command-Palette"
          h="Von überall erreichbar."
          p="Ein Tastendruck öffnet jedes Produkt und jede Aktion — ohne Klicken durch Menüs. Dein ganzes Studio, eine Suche."
          highlight="palette"
        />,
        <Scene
          key="pr"
          eyebrow="Deine Produkte"
          h="Alle Produkte, ein Login."
          p="Vreo, Vex0, LumaSpace und mehr — verbunden über einen Account. Status auf einen Blick, mit einem Klick geöffnet."
          highlight="products"
        />,
        <Scene
          key="a"
          eyebrow="Live-Aktivität"
          h="Immer up to date."
          p="Jedes Ereignis aus deinen Produkten landet im Hub — Server-Joins, Releases, Automationen. Echtzeit, an einem Ort."
          highlight="activity"
        />,
      ]}
    />
  );
}
