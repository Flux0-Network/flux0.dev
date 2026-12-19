const PRODUCTS = [
  { name: 'Vreo', cat: 'Discord-Bot · Server', icon: '/products/vreo.png', status: 'Aktiv', cls: 'live', open: true },
  { name: 'Vex0', cat: 'Component Registry', icon: '/products/vex0.png', status: 'Verbunden', cls: 'dev', open: true },
  { name: 'LumaSpace', cat: 'Discord · Community', icon: '/products/lumaspace.png', status: 'Aktiv', cls: 'live', open: true },
  { name: 'FlowWave', cat: 'Automation', icon: '/products/flowwave.png', status: 'Verbunden', cls: 'dev', open: true },
  { name: 'Vylder', cat: 'Web-App Builder', icon: '/products/vylder.png', status: 'Bald', cls: 'soon', open: false },
];

const ACTIVITY = [
  { color: '#6d4aff', title: 'Server „Lumen"', desc: '+40 neue Mitglieder', time: '2 Min' },
  { color: '#15a34a', title: 'Ticket #318', desc: 'Von dir beantwortet', time: '1 Std' },
  { color: '#2563eb', title: 'Vex0', desc: 'Komponente „DataTable" installiert', time: 'heute' },
  { color: '#ea580c', title: 'FlowWave', desc: 'Automation „Welcome" aktiviert', time: 'gestern' },
];

const ArrowRight = () => (
  <svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);

export type HubHighlight = 'all' | 'products' | 'activity' | 'chart' | 'palette';

/** Das echte Flux0-Hub-Dashboard als reine Mock-Grafik. `highlight` hebt eine Kachel hervor
 *  und dimmt den Rest (macro-Style), `palette` legt die ⌘K-Suche darüber. */
export default function HubMock({ highlight = 'all' }: { highlight?: HubHighlight }) {
  return (
    <div className="fxhub" data-spot={highlight === 'all' ? undefined : highlight}>
      <div className="hb-topbar">
        <div className="hb-brand"><img src="/products/flux.png" alt="Flux0" /> Flux0</div>
        <nav className="hb-nav">
          <span className="is-active">Übersicht</span>
          <span>Produkte</span>
          <span>Community</span>
          <span>Account</span>
        </nav>
        <div className="hb-right">
          <span className="hb-search">
            <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7" /><path d="M21 21l-4-4" /></svg> Suchen…
          </span>
          <span className="hb-user">
            <span className="hb-avatar">M</span>
            <span className="hb-uname">Max</span>
            <svg viewBox="0 0 24 24"><path d="M6 9l6 6 6-6" /></svg>
          </span>
        </div>
      </div>

      <div className="hb-pad">
        <div className="hb-pagehead">
          <h3>Willkommen zurück, Max</h3>
          <span className="hb-sub">Deine Produkte &amp; Aktivität</span>
        </div>

        <div className="hb-bento">
          {/* Gradient welcome / quick-launch */}
          <div className="hb-tile hb-feature">
            <span className="hb-flabel">Deine Reichweite</span>
            <span className="hb-fval">4.820</span>
            <span className="hb-fdelta">▲ 9 % diese Woche</span>
            <p className="hb-fnote">Mitglieder über deine verbundenen Communities und Server.</p>
            <div className="hb-launch">
              <span className="hb-llbl">Schnellzugriff</span>
              <span className="hb-lk"><img src="/products/vreo.png" alt="Vreo öffnen" /></span>
              <span className="hb-lk"><img src="/products/vex0.png" alt="Vex0 öffnen" /></span>
              <span className="hb-lk"><img src="/products/lumaspace.png" alt="LumaSpace öffnen" /></span>
              <span className="hb-lk more">+2</span>
            </div>
          </div>

          {/* Personal stats */}
          <div className="hb-tile hb-stat">
            <span className="hb-slabel">Deine Server</span>
            <span className="hb-sval">12</span>
            <div className="hb-sfoot">
              <span className="hb-delta up">▲ 2 neu</span>
              <svg className="hb-spark" viewBox="0 0 60 24" preserveAspectRatio="none"><polyline fill="none" stroke="#15a34a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" points="2,20 11,18 20,16 29,15 38,12 47,10 58,6" /></svg>
            </div>
          </div>
          <div className="hb-tile hb-stat">
            <span className="hb-slabel">Offene Tickets</span>
            <span className="hb-sval">3</span>
            <div className="hb-sfoot">
              <span className="hb-delta flat">diese Woche</span>
              <svg className="hb-spark" viewBox="0 0 60 24" preserveAspectRatio="none"><polyline fill="none" stroke="#2563eb" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" points="2,9 11,11 20,8 29,12 38,10 47,13 58,11" /></svg>
            </div>
          </div>

          {/* Chart */}
          <div className="hb-tile hb-chart">
            <div className="hb-chart-head">
              <h4>Deine Community</h4><span className="hb-hint">Mitglieder gesamt</span>
              <div className="hb-tabs"><span className="hb-tab">7T</span><span className="hb-tab">30T</span><span className="hb-tab is-active">90T</span></div>
            </div>
            <svg className="hb-graph" viewBox="0 0 560 150" preserveAspectRatio="none" aria-label="Wachstum deiner Community über neun Monate, steigend.">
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
                <div className="hb-ev" key={e.title}>
                  <span className="hb-evdot" style={{ background: e.color }} />
                  <div className="hb-evtx"><b>{e.title}</b><span>{e.desc}</span></div>
                  <span className="hb-evtime">{e.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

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
