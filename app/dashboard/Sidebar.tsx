'use client';

import type { PanelId } from './DashboardClient';

interface NavItem {
  id: PanelId;
  label: string;
  icon: React.ReactNode;
}

const NAV_ITEMS: NavItem[] = [
  {
    id: 'uebersicht', label: 'Übersicht',
    icon: <><rect x="3" y="3" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.7" fill="none" /><rect x="14" y="3" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.7" fill="none" /><rect x="3" y="14" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.7" fill="none" /><rect x="14" y="14" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.7" fill="none" /></>,
  },
  {
    id: 'projekt', label: 'Mein Projekt',
    icon: <path d="M3 3h8v8H3zm10 0h8v8h-8zM3 13h8v8H3zm13 4v4m-2-2h4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" fill="none" />,
  },
  {
    id: 'anfrage', label: 'Neue Anfrage',
    icon: <><circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.7" fill="none" /><path d="M12 8v8M8 12h8" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" /></>,
  },
  {
    id: 'dokumente', label: 'Dokumente',
    icon: <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" fill="none" /><polyline points="14 2 14 8 20 8" stroke="currentColor" strokeWidth="1.7" fill="none" /><line x1="8" y1="13" x2="16" y2="13" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" /><line x1="8" y1="17" x2="12" y2="17" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" /></>,
  },
  {
    id: 'support', label: 'Support',
    icon: <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" fill="none" />,
  },
  {
    id: 'verbindungen', label: 'Verbindungen',
    icon: <><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" fill="none" /><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" fill="none" /></>,
  },
];

const ADMIN_ITEM: NavItem = {
  id: 'admin', label: 'Admin',
  icon: <><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" fill="none" /></>,
};

// Resource pages now reached from the Hub. Docs & Store are embedded panels,
// Updates (changelog) stays an external page.
const RESOURCE_ITEMS: NavItem[] = [
  {
    id: 'docs', label: 'Docs',
    icon: <><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" fill="none" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" fill="none" /></>,
  },
  {
    id: 'store', label: 'Store',
    icon: <><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" fill="none" /><line x1="3" y1="6" x2="21" y2="6" stroke="currentColor" strokeWidth="1.7" /><path d="M16 10a4 4 0 0 1-8 0" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" fill="none" /></>,
  },
];

const UPDATES_LINK = {
  href: '/changelog', label: 'Updates',
  icon: <><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" fill="none" /><path d="M13.73 21a2 2 0 0 1-3.46 0" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" fill="none" /></>,
};

interface Props {
  isAdmin: boolean;
  activePanel: PanelId;
  onNavigate: (panel: PanelId) => void;
  mobileOpen?: boolean;
  onCloseMobile?: () => void;
}

export default function Sidebar({ isAdmin, activePanel, onNavigate, mobileOpen = false, onCloseMobile }: Props) {
  const items = isAdmin ? [...NAV_ITEMS, ADMIN_ITEM] : NAV_ITEMS;

  return (
    <aside className={`dash-sidebar${mobileOpen ? ' is-mobile-open' : ''}`}>
      <div className="dash-sidebar-mobilehead">
        <span className="dash-sidebar-mobiletitle">Menü</span>
        <button className="dash-sidebar-close" onClick={onCloseMobile} aria-label="Menü schließen">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <line x1="5" y1="5" x2="19" y2="19" /><line x1="19" y1="5" x2="5" y2="19" />
          </svg>
        </button>
      </div>
      <nav className="dash-sidenav">
        {items.map(({ id, label, icon }) => (
          <button
            key={id}
            className={`dash-sidenav-item${activePanel === id ? ' active' : ''}`}
            title={label}
            onClick={() => onNavigate(id)}
          >
            <svg className="dash-sidenav-icon" viewBox="0 0 24 24" width="16" height="16">
              {icon}
            </svg>
            <span className="dash-sidenav-label">{label}</span>
          </button>
        ))}

        <div className="dash-sidenav-sep" aria-hidden />
        <span className="dash-sidenav-grouplabel">Ressourcen</span>
        {RESOURCE_ITEMS.map(({ id, label, icon }) => (
          <button
            key={id}
            className={`dash-sidenav-item${activePanel === id ? ' active' : ''}`}
            title={label}
            onClick={() => onNavigate(id)}
          >
            <svg className="dash-sidenav-icon" viewBox="0 0 24 24" width="16" height="16">
              {icon}
            </svg>
            <span className="dash-sidenav-label">{label}</span>
          </button>
        ))}
        <a href={UPDATES_LINK.href} className="dash-sidenav-item" title={UPDATES_LINK.label}>
          <svg className="dash-sidenav-icon" viewBox="0 0 24 24" width="16" height="16">
            {UPDATES_LINK.icon}
          </svg>
          <span className="dash-sidenav-label">{UPDATES_LINK.label}</span>
        </a>
      </nav>
      <div className="dash-sidebar-footer">
        <a href="/api/logout" title="Ausloggen">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
            <polyline points="16 17 21 12 16 7" />
            <line x1="21" y1="12" x2="9" y2="12" />
          </svg>
          <span className="dash-sidenav-label">Ausloggen</span>
        </a>
      </div>
    </aside>
  );
}
