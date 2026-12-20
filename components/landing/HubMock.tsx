const PRODUCTS = [
  { name: 'Vreo', cat: 'Discord-Bot · Server', icon: '/products/vreo.png', status: 'Aktiv', cls: 'live', open: true },
  { name: 'Vex0', cat: 'Component Registry', icon: '/products/vex0.png', status: 'Verbunden', cls: 'dev', open: true },
  { name: 'LumaSpace', cat: 'Discord · Community', icon: '/products/lumaspace.png', status: 'Aktiv', cls: 'live', open: true },
  { name: 'FlowWave', cat: 'Automation', icon: '/products/flowwave.png', status: 'Verbunden', cls: 'dev', open: true },
  { name: 'Vylder', cat: 'Web-App Builder', icon: '/products/vylder.png', status: 'Bald', cls: 'soon', open: false },
];

const ACTIVITY = [
  { color: '#a78bfa', title: 'Vreo', desc: '142 neue Server verbunden', time: '2 Min' },
  { color: '#6d4aff', title: 'Flux0', desc: 'Projekt-Phase: Entwicklung', time: '1 Std' },
  { color: '#60a5fa', title: 'Vex0', desc: 'Release v0.4 veröffentlicht', time: 'heute' },
  { color: '#4ade80', title: 'FlowWave', desc: 'Automation „Welcome" aktiviert', time: 'gestern' },
];

const NAV = [
  { id: 'uebersicht', label: 'Übersicht', icon: <><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" /></> },
  { id: 'projekt', label: 'Mein Projekt', icon: <path d="M3 3h8v8H3zm10 0h8v8h-8zM3 13h8v8H3zm13 4v4m-2-2h4" strokeLinecap="round" strokeLinejoin="round" /> },
  { id: 'anfrage', label: 'Neue Anfrage', icon: <><circle cx="12" cy="12" r="9" /><path d="M12 8v8M8 12h8" strokeLinecap="round" /></> },
  { id: 'dokumente', label: 'Dokumente', icon: <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" strokeLinejoin="round" /><polyline points="14 2 14 8 20 8" /></> },
  { id: 'support', label: 'Support', icon: <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" strokeLinejoin="round" /> },
  { id: 'verbindungen', label: 'Verbindungen', icon: <><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" strokeLinecap="round" strokeLinejoin="round" /><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" strokeLinecap="round" strokeLinejoin="round" /></> },
  { id: 'admin', label: 'Admin', icon: <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" strokeLinejoin="round" /> },
];

const RES = [
  { id: 'docs', label: 'Docs', icon: <><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" strokeLinejoin="round" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" strokeLinejoin="round" /></> },
  { id: 'store', label: 'Store', icon: <><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" strokeLinejoin="round" /><line x1="3" y1="6" x2="21" y2="6" /><path d="M16 10a4 4 0 0 1-8 0" strokeLinecap="round" /></> },
  { id: 'updates', label: 'Updates', icon: <><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" strokeLinejoin="round" /><path d="M13.73 21a2 2 0 0 1-3.46 0" strokeLinecap="round" /></> },
];

const ArrowRight = () => (
  <svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);

export type HubHighlight = 'all' | 'products' | 'activity' | 'chart' | 'palette';

/** Das echte Flux0-Hub-Dashboard (Sidebar-Layout) als reine Mock-Grafik.
 *  `highlight` hebt eine Kachel hervor und dimmt den Rest, `palette` legt die ⌘K-Suche darüber. */
export default function HubMock({ highlight = 'all' }: { highlight?: HubHighlight }) {
  return (
    <div className="fxhub" data-spot={highlight === 'all' ? undefined : highlight}>
      {/* Top bar */}
      <div className="hb-topbar">
        <span className="hb-logo"><img src="/products/flux.png" alt="Flux0" /></span>
        <span className="hb-search">
          <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7" /><path d="M21 21l-4-4" /></svg>
          <span>Suchen…</span>
          <kbd>⌘K</kbd>
        </span>
        <span className="hb-tbspacer" />
        <span className="hb-user">
          <span className="hb-uname">Max</span>
          <span className="hb-avatar">M</span>
          <span className="hb-caret">▾</span>
        </span>
      </div>

      <div className="hb-body">
        {/* Sidebar */}
        <aside className="hb-sidebar">
          <nav className="hb-snav">
            {NAV.map((n) => (
              <span key={n.id} className={`hb-snav-item${n.id === 'uebersicht' ? ' active' : ''}`}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">{n.icon}</svg>
                <span>{n.label}</span>
              </span>
            ))}
            <span className="hb-snav-sep" aria-hidden />
            <span className="hb-snav-grouplabel">Ressourcen</span>
            {RES.map((n) => (
              <span key={n.id} className="hb-snav-item">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">{n.icon}</svg>
                <span>{n.label}</span>
              </span>
            ))}
          </nav>
          <div className="hb-sfoot">
            <span className="hb-snav-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" y1="12" x2="9" y2="12" /></svg>
              <span>Ausloggen</span>
            </span>
          </div>
        </aside>

        {/* Main */}
        <div className="hb-main">
          <div className="hb-pad">
            <div className="hb-pagehead">
              <h3>Willkommen zurück, Max</h3>
              <span className="hb-sub">Deine Produkte &amp; Aktivität</span>
            </div>

            <div className="hb-bento">
              {/* Gradient — Projektstatus + Schnellzugriff */}
              <div className="hb-tile hb-feature">
                <span className="hb-flabel">Dein Projekt</span>
                <span className="hb-fval">Entwicklung</span>
                <span className="hb-fdelta">Phase 3 / 4</span>
                <div className="hb-progress">
                  <span className="hb-pseg on" /><span className="hb-pseg on" /><span className="hb-pseg on" /><span className="hb-pseg" />
                </div>
                <p className="hb-fnote">Pro-Paket · Website-Relaunch</p>
                <div className="hb-launch">
                  <span className="hb-llbl">Schnellzugriff</span>
                  <span className="hb-lk"><img src="/products/vreo.png" alt="Vreo öffnen" /></span>
                  <span className="hb-lk"><img src="/products/vex0.png" alt="Vex0 öffnen" /></span>
                  <span className="hb-lk"><img src="/products/lumaspace.png" alt="LumaSpace öffnen" /></span>
                  <span className="hb-lk more">+2</span>
                </div>
              </div>

              {/* Stats: Dokumente + Offene Tickets */}
              <div className="hb-tile hb-stat">
                <span className="hb-slabel">Dokumente</span>
                <span className="hb-sval">8</span>
                <div className="hb-sfootrow">
                  <span className="hb-delta flat">gesamt</span>
                  <svg className="hb-sicon" viewBox="0 0 24 24" fill="none" stroke="#6d4aff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /></svg>
                </div>
              </div>
              <div className="hb-tile hb-stat">
                <span className="hb-slabel">Offene Tickets</span>
                <span className="hb-sval">2</span>
                <div className="hb-sfootrow">
                  <span className="hb-delta flat">aktuell</span>
                  <svg className="hb-sicon" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>
                </div>
              </div>

              {/* Community chart */}
              <div className="hb-tile hb-chart">
                <div className="hb-chart-head">
                  <h4>Deine Community</h4><span className="hb-hint">1.284 Mitglieder</span>
                </div>
                <svg className="hb-graph" viewBox="0 0 560 150" preserveAspectRatio="none" aria-label="Wachstum deiner Community, steigend.">
                  <defs><linearGradient id="hbcf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6d4aff" stopOpacity="0.22" /><stop offset="1" stopColor="#6d4aff" stopOpacity="0" /></linearGradient></defs>
                  <line x1="0" y1="40" x2="560" y2="40" stroke="rgba(10,12,20,0.06)" />
                  <line x1="0" y1="80" x2="560" y2="80" stroke="rgba(10,12,20,0.06)" />
                  <line x1="0" y1="120" x2="560" y2="120" stroke="rgba(10,12,20,0.06)" />
                  <path d="M15,118 L83,108 L151,111 L219,95 L287,86 L355,76 L423,64 L491,48 L545,32 L545,140 L15,140 Z" fill="url(#hbcf)" />
                  <path d="M15,118 L83,108 L151,111 L219,95 L287,86 L355,76 L423,64 L491,48 L545,32" fill="none" stroke="#6d4aff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  <circle cx="545" cy="32" r="4" fill="#6d4aff" />
                </svg>
                <div className="hb-months"><span>Apr</span><span>Mai</span><span>Jun</span><span>Jul</span><span>Aug</span><span>Sep</span><span>Okt</span><span>Nov</span><span>Dez</span></div>
              </div>

              {/* Products */}
              <div className="hb-tile hb-products">
                <h4>Deine Produkte</h4>
                <div className="hb-thead"><span>Produkt</span><span>Zugriff</span><span>Aktion</span></div>
                {PRODUCTS.map((p) => (
                  <div className="hb-prow" key={p.name}>
                    <div className="hb-pprod">
                      <img src={p.icon} alt="" />
                      <div><div className="hb-pn">{p.name}</div><div className="hb-pc">{p.cat}</div></div>
                    </div>
                    <span className={`hb-status ${p.cls}`}>{p.status}</span>
                    {p.open ? (
                      <span className="hb-open">Öffnen <ArrowRight /></span>
                    ) : (
                      <span className="hb-open off">Warteliste</span>
                    )}
                  </div>
                ))}
              </div>

              {/* Activity */}
              <div className="hb-tile hb-activity">
                <h4>Deine Aktivität</h4>
                <div className="hb-feed">
                  {ACTIVITY.map((e) => (
                    <div className="hb-ev" key={e.desc}>
                      <span className="hb-evdot" style={{ background: e.color }} />
                      <div className="hb-evtx"><b>{e.title}</b><span>{e.desc}</span></div>
                      <span className="hb-evtime">{e.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile-only: floating menu button like the real dashboard */}
      <span className="hb-fab" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><line x1="3" y1="8" x2="21" y2="8" /><line x1="3" y1="16" x2="21" y2="16" /></svg>
      </span>

      {highlight === 'palette' && (
        <div className="hb-cmdk" aria-hidden="true">
          <div className="hb-cmdk-card">
            <div className="hb-cmdk-search">
              <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7" /><path d="M21 21l-4-4" /></svg>
              <span>Produkt oder Aktion öffnen…</span>
              <kbd>esc</kbd>
            </div>
            <div className="hb-cmdk-group">Produkte</div>
            {[
              { k: 'vreo', n: 'Vreo', c: 'Discord-Bot' },
              { k: 'vex0', n: 'Vex0', c: 'Component Registry' },
              { k: 'lumaspace', n: 'LumaSpace', c: 'Community' },
            ].map((r, i) => (
              <div key={r.k} className={`hb-cmdk-row${i === 0 ? ' is-active' : ''}`}>
                <img src={`/products/${r.k}.png`} alt="" />
                <span className="hb-cmdk-n">{r.n}</span>
                <span className="hb-cmdk-c">{r.c}</span>
                {i === 0 && <em>↵ öffnen</em>}
              </div>
            ))}
            <div className="hb-cmdk-group">Navigation</div>
            <div className="hb-cmdk-row">
              <span className="hb-cmdk-ic">◧</span>
              <span className="hb-cmdk-n">Übersicht</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
