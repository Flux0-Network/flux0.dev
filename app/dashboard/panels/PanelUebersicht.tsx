const PRODUCTS = [
  { name: 'Vreo', cat: 'Discord-Bot · Server', icon: '/products/vreo.png', status: 'Aktiv', cls: 'live', open: true },
  { name: 'Vex0', cat: 'Component Registry', icon: '/products/vex0.png', status: 'Verbunden', cls: 'dev', open: true },
  { name: 'LumaSpace', cat: 'Discord · Community', icon: '/products/lumaspace.png', status: 'Aktiv', cls: 'live', open: true },
  { name: 'FlowWave', cat: 'Automation', icon: '/products/flowwave.png', status: 'Verbunden', cls: 'dev', open: true },
  { name: 'Vylder', cat: 'Web-App Builder', icon: '/products/vylder.png', status: 'Bald', cls: 'soon', open: false },
];

const ACTIVITY = [
  { color: '#6d4aff', title: 'Server „Lumen"', desc: '+40 neue Mitglieder', time: '2 Min' },
  { color: '#15a34a', title: 'Ticket beantwortet', desc: 'Support-Antwort gesendet', time: '1 Std' },
  { color: '#2563eb', title: 'Vex0', desc: 'Komponente „DataTable" installiert', time: 'heute' },
  { color: '#ea580c', title: 'FlowWave', desc: 'Automation „Welcome" aktiviert', time: 'gestern' },
];

const Arrow = () => (
  <svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);

interface Props {
  userName: string;
  openTickets: number;
}

export default function PanelUebersicht({ userName, openTickets }: Props) {
  const first = (userName || '').trim().split(/\s+/)[0] || 'willkommen';

  return (
    <>
      <div className="ov-head">
        <h2>Willkommen zurück, {first}</h2>
        <span className="ov-sub">Deine Produkte &amp; Aktivität</span>
      </div>

      <div className="ov-bento">
        {/* Gradient welcome / quick-launch */}
        <div className="ov-tile ov-feature">
          <span className="ov-flabel">Deine Reichweite</span>
          <span className="ov-fval">4.820</span>
          <span className="ov-fdelta">▲ 9 % diese Woche</span>
          <p className="ov-fnote">Mitglieder über deine verbundenen Communities und Server.</p>
          <div className="ov-launch">
            <span className="ov-llbl">Schnellzugriff</span>
            <span className="ov-lk"><img src="/products/vreo.png" alt="Vreo" /></span>
            <span className="ov-lk"><img src="/products/vex0.png" alt="Vex0" /></span>
            <span className="ov-lk"><img src="/products/lumaspace.png" alt="LumaSpace" /></span>
            <span className="ov-lk more">+2</span>
          </div>
        </div>

        {/* Personal stats */}
        <div className="ov-tile ov-stat">
          <span className="ov-slabel">Deine Server</span>
          <span className="ov-sval">12</span>
          <div className="ov-sfoot">
            <span className="ov-delta up">▲ 2 neu</span>
            <svg className="ov-spark" viewBox="0 0 60 24" preserveAspectRatio="none"><polyline fill="none" stroke="#15a34a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" points="2,20 11,18 20,16 29,15 38,12 47,10 58,6" /></svg>
          </div>
        </div>
        <div className="ov-tile ov-stat">
          <span className="ov-slabel">Offene Tickets</span>
          <span className="ov-sval">{openTickets}</span>
          <div className="ov-sfoot">
            <span className="ov-delta flat">diese Woche</span>
            <svg className="ov-spark" viewBox="0 0 60 24" preserveAspectRatio="none"><polyline fill="none" stroke="#2563eb" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" points="2,9 11,11 20,8 29,12 38,10 47,13 58,11" /></svg>
          </div>
        </div>

        {/* Chart */}
        <div className="ov-tile ov-chart">
          <div className="ov-chart-head">
            <h3>Deine Community</h3><span className="ov-hint">Mitglieder gesamt</span>
            <div className="ov-tabs"><span className="ov-tab">7T</span><span className="ov-tab">30T</span><span className="ov-tab active">90T</span></div>
          </div>
          <svg className="ov-graph" viewBox="0 0 560 150" preserveAspectRatio="none" aria-label="Wachstum deiner Community über neun Monate, steigend.">
            <defs><linearGradient id="ovcf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6d4aff" stopOpacity="0.22" /><stop offset="1" stopColor="#6d4aff" stopOpacity="0" /></linearGradient></defs>
            <line x1="0" y1="40" x2="560" y2="40" stroke="rgba(10,12,20,0.06)" />
            <line x1="0" y1="80" x2="560" y2="80" stroke="rgba(10,12,20,0.06)" />
            <line x1="0" y1="120" x2="560" y2="120" stroke="rgba(10,12,20,0.06)" />
            <path d="M15,118 L83,108 L151,111 L219,95 L287,86 L355,76 L423,64 L491,48 L545,32 L545,140 L15,140 Z" fill="url(#ovcf)" />
            <path d="M15,118 L83,108 L151,111 L219,95 L287,86 L355,76 L423,64 L491,48 L545,32" fill="none" stroke="#6d4aff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="545" cy="32" r="4" fill="#6d4aff" />
          </svg>
          <div className="ov-months"><span>Apr</span><span>Mai</span><span>Jun</span><span>Jul</span><span>Aug</span><span>Sep</span><span>Okt</span><span>Nov</span><span>Dez</span></div>
        </div>

        {/* Your products */}
        <div className="ov-tile ov-products">
          <h3>Deine Produkte</h3>
          <div className="ov-thead"><span>Produkt</span><span>Zugriff</span><span>Aktion</span></div>
          {PRODUCTS.map((p) => (
            <div className="ov-prow" key={p.name}>
              <div className="ov-pprod">
                <img src={p.icon} alt="" />
                <div><div className="ov-pn">{p.name}</div><div className="ov-pc">{p.cat}</div></div>
              </div>
              <span className={`ov-status ${p.cls}`}>{p.status}</span>
              {p.open ? <span className="ov-open">Öffnen <Arrow /></span> : <span className="ov-open off">Warteliste</span>}
            </div>
          ))}
        </div>

        {/* Your activity */}
        <div className="ov-tile ov-activity">
          <h3>Deine Aktivität</h3>
          <div className="ov-feed">
            {ACTIVITY.map((e) => (
              <div className="ov-ev" key={e.title}>
                <span className="ov-evdot" style={{ background: e.color }} />
                <div className="ov-evtx"><b>{e.title}</b><span>{e.desc}</span></div>
                <span className="ov-evtime">{e.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
