import type { ProjectData } from '@/lib/types';
import type { HubStats, ActivityItem } from '../DashboardClient';

const Arrow = () => (
  <svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);

const PROJECT_STEPS = ['Anfrage', 'Design', 'Entwicklung', 'Launch'];

// Products with their connection key + default (fallback) status.
const PRODUCTS = [
  { name: 'Vreo', key: 'vreo', cat: 'Discord-Bot · Server', icon: '/products/vreo.png', url: '' },
  { name: 'Vex0', key: 'vex0', cat: 'Component Registry', icon: '/products/vex0.png', url: 'https://vex0.dev' },
  { name: 'LumaSpace', key: 'lumaspace', cat: 'Discord · Community', icon: '/products/lumaspace.png', url: 'https://lumaspace.de' },
  { name: 'FlowWave', key: 'flowwave', cat: 'Automation', icon: '/products/flowwave.png', url: 'https://flowwave.app' },
  { name: 'Vylder', key: 'vylder', cat: 'Web-App Builder', icon: '/products/vylder.png', url: '' },
];

const PCOLOR: Record<string, string> = {
  vreo: '#a78bfa', vex0: '#60a5fa', lumaspace: '#fbbf24', flowwave: '#4ade80', vylder: '#f97316', flux0: '#6d4aff',
};

function connStatus(v?: string): { label: string; cls: string } {
  switch ((v || '').toLowerCase()) {
    case 'active': return { label: 'Aktiv', cls: 'live' };
    case 'connected': return { label: 'Verbunden', cls: 'dev' };
    case 'soon': return { label: 'Bald', cls: 'soon' };
    default: return { label: v || 'Nicht verbunden', cls: 'soon' };
  }
}

function relTime(ts?: number): string {
  if (!ts) return '';
  const s = Math.floor((Date.now() - ts) / 1000);
  if (s < 60) return 'jetzt';
  if (s < 3600) return `${Math.floor(s / 60)} Min`;
  if (s < 86400) return `${Math.floor(s / 3600)} Std`;
  if (s < 172800) return 'gestern';
  return new Date(ts).toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit' });
}

function buildChart(vals: number[]) {
  const x0 = 15, x1 = 545, yTop = 20, yBot = 130;
  const n = vals.length;
  const max = Math.max(...vals, 1);
  const min = Math.min(...vals, 0);
  const span = max - min || 1;
  const pts = vals.map((v, i) => {
    const x = n === 1 ? (x0 + x1) / 2 : x0 + (x1 - x0) * (i / (n - 1));
    const y = yBot - (yBot - yTop) * ((v - min) / span);
    return [x, y] as const;
  });
  const line = pts.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
  const last = pts[n - 1];
  const area = `${line} L${last[0].toFixed(1)},140 L${pts[0][0].toFixed(1)},140 Z`;
  return { line, area, last };
}

interface Props {
  userName: string;
  openTickets: number;
  docsCount: number;
  project: ProjectData | null;
  stats: HubStats | null;
  activity: ActivityItem[];
  onSelectCommunity?: (id: string) => void;
}

export default function PanelUebersicht({ userName, openTickets, docsCount, project, stats, activity, onSelectCommunity }: Props) {
  const first = (userName || '').trim().split(/\s+/)[0] || 'willkommen';
  const phase = project ? Math.min(PROJECT_STEPS.length - 1, Math.max(0, project.status ?? 0)) : -1;

  const chartVals = (stats?.chart || []).map((c) => c.v);
  const chartDates = (stats?.chart || []).map((c) => c.d);
  const chart = chartVals.length >= 2 ? buildChart(chartVals) : null;
  const members = stats?.members ?? 0;
  const communities = stats?.communities ?? [];
  const selectedCommunity = stats?.selectedCommunity || 'all';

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

        {/* Community chart (real when data exists) */}
        <div className="ov-tile ov-chart">
          <div className="ov-chart-head">
            <h3>Deine Community</h3>
            <span className="ov-hint">{members > 0 ? `${members.toLocaleString('de-DE')} Mitglieder` : 'Mitglieder gesamt'}</span>
            {communities.length > 0 && (
              <select
                className="ov-community-select"
                value={selectedCommunity}
                onChange={(e) => onSelectCommunity?.(e.target.value)}
                aria-label="Community auswählen"
              >
                <option value="all">Alle Server</option>
                {communities.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            )}
          </div>
          {chart ? (
            <>
              <svg className="ov-graph" viewBox="0 0 560 150" preserveAspectRatio="none" aria-label="Wachstum deiner Community.">
                <defs><linearGradient id="ovcf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6d4aff" stopOpacity="0.22" /><stop offset="1" stopColor="#6d4aff" stopOpacity="0" /></linearGradient></defs>
                <line x1="0" y1="40" x2="560" y2="40" stroke="rgba(10,12,20,0.06)" />
                <line x1="0" y1="80" x2="560" y2="80" stroke="rgba(10,12,20,0.06)" />
                <line x1="0" y1="120" x2="560" y2="120" stroke="rgba(10,12,20,0.06)" />
                <path d={chart.area} fill="url(#ovcf)" />
                <path d={chart.line} fill="none" stroke="#6d4aff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx={chart.last[0]} cy={chart.last[1]} r="4" fill="#6d4aff" />
              </svg>
              <div className="ov-months">
                {chartDates.map((d) => (
                  <span key={d}>{d.slice(8, 10)}.{d.slice(5, 7)}</span>
                ))}
              </div>
            </>
          ) : members > 0 ? (
            <div className="ov-members-now">
              <span className="ov-members-val">{members.toLocaleString('de-DE')}</span>
              <span className="ov-members-lbl">Mitglieder aktuell · der Verlauf erscheint, sobald mehr Tageswerte vorliegen.</span>
            </div>
          ) : (
            <div className="ov-empty-chart">Noch keine Community-Daten. Sobald Vreo oder LumaSpace verbunden sind, erscheint hier dein Wachstum.</div>
          )}
        </div>

        {/* Your products (status from connections, fallback soon) */}
        <div className="ov-tile ov-products">
          <h3>Deine Produkte</h3>
          <div className="ov-thead"><span>Produkt</span><span>Zugriff</span><span>Aktion</span></div>
          {PRODUCTS.map((p) => {
            const st = connStatus(stats?.connections?.[p.key]);
            const canOpen = !!p.url && st.cls !== 'soon';
            return (
              <div className="ov-prow" key={p.name}>
                <div className="ov-pprod">
                  <img src={p.icon} alt="" />
                  <div><div className="ov-pn">{p.name}</div><div className="ov-pc">{p.cat}</div></div>
                </div>
                <span className={`ov-status ${st.cls}`}>{st.label}</span>
                {canOpen
                  ? <a className="ov-open" href={p.url} target="_blank" rel="noopener">Öffnen <Arrow /></a>
                  : <span className="ov-open off">{st.cls === 'soon' ? 'Warteliste' : '—'}</span>}
              </div>
            );
          })}
        </div>

        {/* Your activity (real feed) */}
        <div className="ov-tile ov-activity">
          <h3>Deine Aktivität</h3>
          {activity.length > 0 ? (
            <div className="ov-feed">
              {activity.slice(0, 6).map((e, i) => (
                <div className="ov-ev" key={`${e.ts ?? i}-${i}`}>
                  <span className="ov-evdot" style={{ background: PCOLOR[(e.product || 'flux0').toLowerCase()] || '#6d4aff' }} />
                  <div className="ov-evtx">
                    <b>{e.product ? e.product.charAt(0).toUpperCase() + e.product.slice(1) : 'Flux0'}</b>
                    <span>{e.text}</span>
                  </div>
                  <span className="ov-evtime">{relTime(e.ts)}</span>
                </div>
              ))}
            </div>
          ) : (
            <div className="ov-empty-feed">Noch keine Aktivität. Ereignisse aus deinen Produkten erscheinen hier.</div>
          )}
        </div>
      </div>
    </>
  );
}
