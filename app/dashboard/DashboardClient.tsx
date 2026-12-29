'use client';

import { useEffect, useRef, useState } from 'react';
import type { UserData, ProjectData, DocItem, Ticket, AdminUser } from '@/lib/types';
import DiscordAvatar from '@/components/DiscordAvatar';
import { useLang } from '@/lib/i18n';
import LangToggle from '@/components/LangToggle';
import TopBar from './TopBar';
import Sidebar from './Sidebar';
import CommandPalette from './CommandPalette';
import PanelUebersicht from './panels/PanelUebersicht';
import PanelProjekt from './panels/PanelProjekt';
import PanelAnfrage from './panels/PanelAnfrage';
import PanelDokumente from './panels/PanelDokumente';
import PanelSupport from './panels/PanelSupport';
import PanelVerbindungen from './panels/PanelVerbindungen';
import PanelDocs from './panels/PanelDocs';
import PanelStore from './panels/PanelStore';
import PanelUpdates from './panels/PanelUpdates';
import PanelAdmin from './panels/PanelAdmin';

type View = 'loading' | 'login' | 'dashboard';
type EmailStatus = 'idle' | 'loading' | 'error';

export type PanelId = 'uebersicht' | 'projekt' | 'anfrage' | 'dokumente' | 'support' | 'verbindungen' | 'docs' | 'store' | 'updates' | 'admin';

const DISCORD_AUTH_URL = '/api/auth/discord';

export interface ActivityItem { product?: string; type?: string; text: string; ts?: number }
export interface Community { id: string; name: string; members: number }
export interface HubStats {
  reach: number;
  servers: number;
  members: number;
  connections: Record<string, string>;
  chart: { d: string; v: number }[];
  communities?: Community[];
  selectedCommunity?: string;
  hasData: boolean;
}

export default function DashboardClient() {
  const { lang } = useLang();
  const [view, setView] = useState<View>('loading');
  const [user, setUser] = useState<UserData | null>(null);
  const [project, setProject] = useState<ProjectData | null>(null);
  const [docs, setDocs] = useState<DocItem[]>([]);
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [activity, setActivity] = useState<ActivityItem[]>([]);
  const [stats, setStats] = useState<HubStats | null>(null);
  const [activePanel, setActivePanel] = useState<PanelId>('uebersicht');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setMobileMenuOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileMenuOpen]);
  const [errorMsg, setErrorMsg]       = useState<string | null>(null);
  const [emailVal, setEmailVal]       = useState('');
  const [passVal, setPassVal]         = useState('');
  const [emailStatus, setEmailStatus] = useState<EmailStatus>('idle');
  const [emailErr, setEmailErr]       = useState<string | null>(null);

  const initialized = useRef(false);

  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;

    // URL error from OAuth callback
    const urlError = new URLSearchParams(window.location.search).get('error');
    if (urlError) setErrorMsg(urlError);

    // Restore last active panel
    try {
      const saved = localStorage.getItem('flux0-dash-section') as PanelId | null;
      if (saved) setActivePanel(saved);
    } catch {}

    fetch('/api/me', { credentials: 'include' })
      .then(r => {
        if (!r.ok) throw new Error(String(r.status));
        return r.json() as Promise<UserData>;
      })
      .then(data => {
        setUser(data);
        setView('dashboard');

        // Load user data (docs + activity feed)
        fetch('/api/user-data', { credentials: 'include' })
          .then(r => r.ok ? r.json() : null)
          .then((json: { docs?: DocItem[]; events?: ActivityItem[] } | null) => {
            if (json?.docs) setDocs(json.docs);
            if (json?.events) setActivity(json.events);
          }).catch(() => {});

        // Load cross-product stats
        loadStats();

        // Load project
        fetch('/api/my-project', { credentials: 'include' })
          .then(r => r.ok ? r.json() : null)
          .then((p: ProjectData | null) => { if (p) setProject(p); })
          .catch(() => {});

        // Load tickets
        fetch('/api/ticket', { credentials: 'include' })
          .then(r => r.ok ? r.json() : null)
          .then((json: { tickets?: Ticket[] } | null) => { if (json?.tickets) setTickets(json.tickets); })
          .catch(() => {});
      })
      .catch(() => setView('login'));
  }, []);

  async function handleEmailLogin(e: React.FormEvent) {
    e.preventDefault();
    setEmailErr(null);
    setEmailStatus('loading');
    try {
      const res = await fetch('/api/auth/email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ email: emailVal, password: passVal }),
      });
      const data = await res.json() as { ok?: boolean; error?: string };
      if (data.ok) {
        window.location.reload();
      } else {
        setEmailErr(data.error || 'Fehler beim Login.');
        setEmailStatus('error');
      }
    } catch {
      setEmailErr('Verbindungsfehler.');
      setEmailStatus('error');
    }
  }

  function navigate(panel: PanelId) {
    setActivePanel(panel);
    setMobileMenuOpen(false);
    try { localStorage.setItem('flux0-dash-section', panel); } catch {}
  }

  function loadStats() {
    fetch('/api/stats', { credentials: 'include' })
      .then(r => r.ok ? r.json() : null)
      .then((s: HubStats | null) => { if (s) setStats(s); })
      .catch(() => {});
  }

  async function selectCommunity(id: string) {
    setStats(prev => (prev ? { ...prev, selectedCommunity: id } : prev));
    try {
      await fetch('/api/community', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ community: id }),
      });
    } catch {}
    loadStats();
  }

  if (view === 'loading') {
    return (
      <div className="dash-app" style={{ alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ color: 'var(--dim)', fontSize: '0.9rem' }}>{lang === 'de' ? 'Wird geladen…' : 'Loading…'}</div>
      </div>
    );
  }

  if (view === 'login') {
    const ERRORS: Record<string, { de: string; en: string }> = {
      cancelled: { de: 'Login abgebrochen.', en: 'Login cancelled.' },
      token: { de: 'Discord hat keinen gültigen Token zurückgegeben.', en: 'Discord did not return a valid token.' },
      server: { de: 'Interner Fehler beim Login.', en: 'Internal error during login.' },
    };
    const errorText = errorMsg ? (ERRORS[errorMsg]?.[lang] ?? (lang === 'de' ? 'Unbekannter Fehler.' : 'Unknown error.')) : null;
    return (
      <div className="dash-app" style={{ alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ position: 'absolute', top: 18, right: 18 }}><LangToggle /></div>
        {errorText && (
          <div style={{ marginBottom: 16, padding: '10px 16px', background: 'rgba(245,158,11,.1)', border: '1px solid #f59e0b', borderRadius: 10, color: '#f59e0b', fontSize: '0.85rem', maxWidth: 400, textAlign: 'center' }}>
            {errorText}
          </div>
        )}
        <div className="dash-login-card">
          <img src="/flux-logo.png" alt="Flux Network" style={{ height: 26, width: 'auto', marginBottom: 24 }} />
          <h2 style={{ marginBottom: 6 }}>{lang === 'de' ? 'Anmelden' : 'Sign in'}</h2>
          <p style={{ marginBottom: 20 }}>
            {lang === 'de'
              ? 'Early Access & Beta-Releases, für alle die eingeloggt sind.'
              : 'Early access & beta releases, for everyone who is signed in.'}
          </p>

          {/* Email form */}
          <form onSubmit={handleEmailLogin} style={{ display: 'flex', flexDirection: 'column', gap: 12, width: '100%' }}>
            <input
              type="email"
              placeholder="Email"
              value={emailVal}
              onChange={e => setEmailVal(e.target.value)}
              required
              disabled={emailStatus === 'loading'}
              className="dash-login-input"
            />
            <input
              type="password"
              placeholder={lang === 'de' ? 'Passwort (min. 6 Zeichen)' : 'Password (min. 6 characters)'}
              value={passVal}
              onChange={e => setPassVal(e.target.value)}
              required
              disabled={emailStatus === 'loading'}
              className="dash-login-input"
            />
            {emailErr && (
              <div style={{ fontSize: '0.78rem', color: '#f87171', textAlign: 'center' }}>{emailErr}</div>
            )}
            <button type="submit" className="dash-login-email-btn" disabled={emailStatus === 'loading'}>
              {emailStatus === 'loading'
                ? (lang === 'de' ? 'Wird geladen…' : 'Loading…')
                : (lang === 'de' ? 'Anmelden / Registrieren →' : 'Sign in / Register →')}
            </button>
          </form>

          <div className="dash-login-divider"><span>{lang === 'de' ? 'oder' : 'or'}</span></div>

          <a href={DISCORD_AUTH_URL} className="btn-discord">
            <DiscordIcon size={18} />
            {lang === 'de' ? 'Mit Discord einloggen' : 'Sign in with Discord'}
          </a>
          <p style={{ fontSize: '0.72rem', color: 'var(--dim)', marginTop: 16, textAlign: 'center' }}>
            {lang === 'de' ? 'Neue Email-Adresse? Konto wird automatisch erstellt.' : 'New email address? An account is created automatically.'}
          </p>
        </div>
      </div>
    );
  }

  if (!user) return null;

  const userName = user.global_name || user.username || '';

  return (
    <div className="dash-app">
      <CommandPalette isAdmin={!!user.isAdmin} onNavigate={navigate} />
      {/* Mobile header */}
      <div className="dash-mobile-header">
        <img src="/flux-logo.png" alt="Flux0" className="dash-mobile-logo" style={{ height: 26, width: 'auto' }} />
        <button
          className="dash-mobile-search"
          onClick={() => window.dispatchEvent(new Event('flux0-open-cmdk'))}
          aria-label={lang === 'de' ? 'Befehle suchen' : 'Search commands'}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="7" /><path d="M21 21l-4-4" /></svg>
          <span>{lang === 'de' ? 'Suchen…' : 'Search…'}</span>
        </button>
        <div className="dash-mobile-avatar">
          <DiscordAvatar id={user.id} avatar={user.avatar} username={userName} size={60} style={{ width: '100%', height: '100%' }} />
        </div>
      </div>

      {/* Floating menu button (mobile, bottom-right) */}
      {!mobileMenuOpen && (
        <button
          className="dash-fab"
          onClick={() => setMobileMenuOpen(true)}
          aria-label={lang === 'de' ? 'Menü öffnen' : 'Open menu'}
          aria-expanded={mobileMenuOpen}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
            <line x1="3" y1="8" x2="21" y2="8" />
            <line x1="3" y1="16" x2="21" y2="16" />
          </svg>
        </button>
      )}


      {/* Desktop top bar */}
      <TopBar user={user} userName={userName} />

      <div className="dash-body">
        <div
          className={`dash-mobile-backdrop${mobileMenuOpen ? ' open' : ''}`}
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden
        />
        <Sidebar
          isAdmin={user.isAdmin}
          activePanel={activePanel}
          onNavigate={navigate}
          mobileOpen={mobileMenuOpen}
          onCloseMobile={() => setMobileMenuOpen(false)}
        />
        <main className="dash-main">
          <div className={`dash-panel${activePanel === 'uebersicht' ? ' active' : ''}`}>
            <PanelUebersicht
              userName={userName}
              openTickets={tickets.filter(t => t.status === 'open').length}
              docsCount={docs.length}
              project={project}
              stats={stats}
              activity={activity}
              onSelectCommunity={selectCommunity}
            />
          </div>
          <div className={`dash-panel${activePanel === 'projekt' ? ' active' : ''}`}>
            <div className="dash-panel-title">{lang === 'de' ? 'Mein Projekt' : 'My project'}</div>
            <p className="dash-panel-sub">{lang === 'de' ? 'Status und Fortschritt deines aktuellen Projekts.' : 'Status and progress of your current project.'}</p>
            <PanelProjekt project={project} />
          </div>
          <div className={`dash-panel${activePanel === 'anfrage' ? ' active' : ''}`}>
            <div className="dash-panel-title">{lang === 'de' ? 'Neue Anfrage' : 'New request'}</div>
            <p className="dash-panel-sub">{lang === 'de' ? 'Erzähl uns von deinem Vorhaben — wir melden uns innerhalb von 24 Stunden.' : 'Tell us about your idea — we get back to you within 24 hours.'}</p>
            <PanelAnfrage />
          </div>
          <div className={`dash-panel${activePanel === 'dokumente' ? ' active' : ''}`}>
            <div className="dash-panel-title">{lang === 'de' ? 'Dokumente' : 'Documents'}</div>
            <p className="dash-panel-sub">{lang === 'de' ? 'Angebote, Rechnungen und Verträge an einem Ort.' : 'Quotes, invoices and contracts in one place.'}</p>
            <PanelDokumente docs={docs} />
          </div>
          <div className={`dash-panel${activePanel === 'support' ? ' active' : ''}`}>
            <div className="dash-panel-title">Support</div>
            <p className="dash-panel-sub">{lang === 'de' ? 'Stell eine Frage oder verfolge den Status deiner Tickets.' : 'Ask a question or track the status of your tickets.'}</p>
            <PanelSupport tickets={tickets} onTicketAdded={t => setTickets(prev => [t, ...prev])} />
          </div>
          <div className={`dash-panel${activePanel === 'verbindungen' ? ' active' : ''}`}>
            <div className="dash-panel-title">{lang === 'de' ? 'Verbindungen' : 'Connections'}</div>
            <p className="dash-panel-sub">{lang === 'de' ? 'Verbinde deine Produkte mit dem Hub und behalte alles im Blick.' : 'Connect your products to the Hub and keep an eye on everything.'}</p>
            <PanelVerbindungen user={user} userName={userName} />
          </div>
          <div className={`dash-panel${activePanel === 'docs' ? ' active' : ''}`}>
            <PanelDocs onNavigate={navigate} />
          </div>
          <div className={`dash-panel${activePanel === 'store' ? ' active' : ''}`}>
            <PanelStore onNavigate={navigate} />
          </div>
          <div className={`dash-panel${activePanel === 'updates' ? ' active' : ''}`}>
            <PanelUpdates />
          </div>
          {user.isAdmin && (
            <div className={`dash-panel dash-panel-admin${activePanel === 'admin' ? ' active' : ''}`}>
              <PanelAdmin />
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

function DiscordIcon({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 71 55" fill="currentColor">
      <path d="M60.1 4.9A58.5 58.5 0 0 0 45.5.7a.2.2 0 0 0-.2.1 40.7 40.7 0 0 0-1.8 3.7 54 54 0 0 0-16.2 0A37.7 37.7 0 0 0 25.5.8a.2.2 0 0 0-.2-.1A58.4 58.4 0 0 0 10.7 4.9a.2.2 0 0 0-.1.1C1.6 18.1-.9 31 .3 43.7a.2.2 0 0 0 .1.1 58.8 58.8 0 0 0 17.7 9 .2.2 0 0 0 .2-.1 42 42 0 0 0 3.6-5.9.2.2 0 0 0-.1-.3 38.7 38.7 0 0 1-5.5-2.6.2.2 0 0 1 0-.4l1.1-.8a.2.2 0 0 1 .2 0c11.6 5.3 24.1 5.3 35.5 0a.2.2 0 0 1 .2 0l1.1.8a.2.2 0 0 1 0 .4 36 36 0 0 1-5.5 2.6.2.2 0 0 0-.1.3 47.1 47.1 0 0 0 3.6 5.9.2.2 0 0 0 .2.1 58.6 58.6 0 0 0 17.8-9 .2.2 0 0 0 .1-.1c1.5-15.2-2.5-28-10.6-39.7a.2.2 0 0 0-.1-.1ZM23.7 36.1c-3.5 0-6.4-3.2-6.4-7.2s2.8-7.2 6.4-7.2c3.6 0 6.5 3.3 6.4 7.2 0 4-2.8 7.2-6.4 7.2Zm23.7 0c-3.5 0-6.4-3.2-6.4-7.2s2.8-7.2 6.4-7.2c3.6 0 6.5 3.3 6.4 7.2 0 4-2.8 7.2-6.4 7.2Z" />
    </svg>
  );
}
