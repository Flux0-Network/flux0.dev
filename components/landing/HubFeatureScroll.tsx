import { Pinned } from '@/components/motion';

function SceneUebersicht() {
  return (
    <div className="feat-scene">
      <div className="feat-copy">
        <span className="feat-eyebrow">Übersicht</span>
        <h3 className="feat-h">Alles auf einen Blick.</h3>
        <p className="feat-p">Projekt-Status, deine Server, offene Tickets und das Wachstum deiner Community — zusammengefasst auf einer Startseite.</p>
      </div>
      <div className="feat-visual">
        <div className="fv-card">
          <div className="fv-grad">
            <span className="fv-grad-l">Dein Projekt</span>
            <span className="fv-grad-v">Entwicklung</span>
            <div className="fv-prog"><i className="on" /><i className="on" /><i className="on" /><i /></div>
          </div>
          <div className="fv-col">
            <div className="fv-stat"><span>Deine Server</span><b>12</b></div>
            <div className="fv-stat"><span>Offene Tickets</span><b>2</b></div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ScenePalette() {
  return (
    <div className="feat-scene">
      <div className="feat-copy">
        <span className="feat-eyebrow">⌘K · Command-Palette</span>
        <h3 className="feat-h">Von überall erreichbar.</h3>
        <p className="feat-p">Ein Tastendruck öffnet jedes Produkt und jede Aktion — ohne Klicken durch Menüs. Dein ganzes Studio, eine Suche.</p>
      </div>
      <div className="feat-visual">
        <div className="fv-card fv-palette">
          <div className="fv-search"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7" /><path d="M21 21l-4-4" /></svg><span>Produkt öffnen…</span><kbd>esc</kbd></div>
          <div className="fv-plabel">Produkte</div>
          {[['vreo', 'Vreo'], ['vex0', 'Vex0'], ['lumaspace', 'LumaSpace']].map(([k, n], i) => (
            <div key={k} className={`fv-prow${i === 0 ? ' active' : ''}`}>
              <img src={`/products/${k}.png`} alt="" />
              <span>{n}</span>
              {i === 0 && <em>↵</em>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function SceneProducts() {
  const rows = [
    { k: 'vreo', n: 'Vreo', c: 'Discord-Bot', s: 'Aktiv', cls: 'live' },
    { k: 'vex0', n: 'Vex0', c: 'Component Registry', s: 'Verbunden', cls: 'dev' },
    { k: 'lumaspace', n: 'LumaSpace', c: 'Community', s: 'Aktiv', cls: 'live' },
    { k: 'flowwave', n: 'FlowWave', c: 'Automation', s: 'Verbunden', cls: 'dev' },
  ];
  return (
    <div className="feat-scene">
      <div className="feat-copy">
        <span className="feat-eyebrow">Deine Produkte</span>
        <h3 className="feat-h">Alle Produkte, ein Login.</h3>
        <p className="feat-p">Vreo, Vex0, LumaSpace und mehr — verbunden über einen Account. Status auf einen Blick, mit einem Klick geöffnet.</p>
      </div>
      <div className="feat-visual">
        <div className="fv-card">
          {rows.map((r) => (
            <div key={r.k} className="fv-prod">
              <img src={`/products/${r.k}.png`} alt="" />
              <div className="fv-prod-t"><b>{r.n}</b><span>{r.c}</span></div>
              <span className={`fv-status ${r.cls}`}>{r.s}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function SceneActivity() {
  const evs = [
    { c: '#6d4aff', t: 'Vreo', d: '142 neue Server verbunden', time: '2 Min' },
    { c: '#2563eb', t: 'Vex0', d: 'Release v0.4 veröffentlicht', time: '1 Std' },
    { c: '#4ade80', t: 'FlowWave', d: 'Automation „Welcome" aktiv', time: '3 Std' },
    { c: '#ea580c', t: 'LumaSpace', d: '18 Tickets gelöst', time: 'heute' },
  ];
  return (
    <div className="feat-scene">
      <div className="feat-copy">
        <span className="feat-eyebrow">Live-Aktivität</span>
        <h3 className="feat-h">Immer up to date.</h3>
        <p className="feat-p">Jedes Ereignis aus deinen Produkten landet im Hub — Server-Joins, Releases, Automationen. Echtzeit, an einem Ort.</p>
      </div>
      <div className="feat-visual">
        <div className="fv-card">
          {evs.map((e) => (
            <div key={e.t} className="fv-ev">
              <span className="fv-dot" style={{ background: e.c }} />
              <div className="fv-ev-t"><b>{e.t}</b><span>{e.d}</span></div>
              <span className="fv-time">{e.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function HubFeatureScroll() {
  return (
    <Pinned
      id="features"
      className="feat-pinned container"
      stepLength={80}
      intro={
        <div className="feat-intro">
          <span className="feat-intro-eyebrow">Der Flux0 Hub</span>
          <h2 className="feat-intro-h">Ein Workspace für alle Produkte.</h2>
        </div>
      }
      steps={[<SceneUebersicht key="u" />, <ScenePalette key="p" />, <SceneProducts key="pr" />, <SceneActivity key="a" />]}
    />
  );
}
