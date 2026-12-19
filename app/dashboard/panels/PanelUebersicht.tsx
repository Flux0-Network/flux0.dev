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

import type { ProjectData } from '@/lib/types';

const Arrow = () => (
  <svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);

const PROJECT_STEPS = ['Anfrage', 'Design', 'Entwicklung', 'Launch'];

interface Props {
  userName: string;
  openTickets: number;
  docsCount: number;
  project: ProjectData | null;
}

export default function PanelUebersicht({ userName, openTickets, docsCount, project }: Props) {
  const first = (userName || '').trim().split(/\s+/)[0] || 'willkommen';
  const phase = project ? Math.min(PROJECT_STEPS.length - 1, Math.max(0, project.status ?? 0)) : -1;

  return (
    <>
      <div className="ov-head">
        <h2>Willkommen zurück, {first}</h2>
        <span className="ov-sub">Deine Produkte &amp; Aktivität</span>
      </div>

      <div className="ov-bento">
        {/* Gradient — real project status + quick-launch */}
        <div className="ov-tile ov-feature">
          <span className="ov-flabel">Dein Projekt</span>
          {project ? (
            <>
              <span className="ov-fval">{PROJECT_STEPS[phase]}</span>
              <span className="ov-fdelta">Phase {phase + 1} / {PROJECT_STEPS.length}</span>
              <div className="ov-progress" aria-hidden>
                {PROJECT_STEPS.map((s, i) => (
                  <span key={s} className={`ov-progress-seg${i <= phase ? ' on' : ''}`} />
                ))}
              </div>
              <p className="ov-fnote">{project.paket ? `${project.paket} · ` : ''}{project.name || 'Dein Website-Projekt'}</p>
            </>
          ) : (
            <>
              <span className="ov-fval">Noch keins</span>
              <p className="ov-fnote">Du hast noch kein aktives Projekt. Stelle eine Anfrage — wir melden uns innerhalb von 24h.</p>
            </>
          )}
          <div className="ov-launch">
            <span className="ov-llbl">Schnellzugriff</span>
            <span className="ov-lk"><img src="/products/vreo.png" alt="Vreo" /></span>
            <span className="ov-lk"><img src="/products/vex0.png" alt="Vex0" /></span>
            <span className="ov-lk"><img src="/products/lumaspace.png" alt="LumaSpace" /></span>
            <span className="ov-lk more">+2</span>
          </div>
        </div>

        {/* Personal stats (real) */}
        <div className="ov-tile ov-stat">
          <span className="ov-slabel">Dokumente</span>
          <span className="ov-sval">{docsCount}</span>
          <div className="ov-sfoot">
            <span className="ov-delta flat">gesamt</span>
            <svg className="ov-spark" viewBox="0 0 24 24" fill="none" stroke="#6d4aff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ width: 20, height: 20 }}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /></svg>
          </div>
        </div>
        <div className="ov-tile ov-stat">
          <span className="ov-slabel">Offene Tickets</span>
          <span className="ov-sval">{openTickets}</span>
          <div className="ov-sfoot">
            <span className="ov-delta flat">aktuell</span>
            <svg className="ov-spark" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ width: 20, height: 20 }}><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>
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
