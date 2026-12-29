'use client';

import { useState, useEffect, useRef, useMemo } from 'react';
import type { PanelId } from './DashboardClient';
import { useLang } from '@/lib/i18n';

const GROUP_LABELS: Record<string, { de: string; en: string }> = {
  Produkte: { de: 'Produkte', en: 'Products' },
  Navigation: { de: 'Navigation', en: 'Navigation' },
  Aktionen: { de: 'Aktionen', en: 'Actions' },
};

interface CmdItem {
  id: string;
  label: string;
  group: 'Produkte' | 'Navigation' | 'Aktionen';
  hint?: string;
  icon?: string;            // product icon path (img)
  svg?: React.ReactNode;    // inline icon (nav / actions)
  run: () => void;
}

interface Props {
  isAdmin: boolean;
  onNavigate: (panel: PanelId) => void;
}

const NAV_ICONS: Record<string, React.ReactNode> = {
  uebersicht: <><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" /></>,
  projekt: <path d="M3 3h8v8H3zm10 0h8v8h-8zM3 13h8v8H3zm13 4v4m-2-2h4" strokeLinecap="round" strokeLinejoin="round" />,
  anfrage: <><circle cx="12" cy="12" r="9" /><path d="M12 8v8M8 12h8" strokeLinecap="round" /></>,
  dokumente: <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" strokeLinejoin="round" /><polyline points="14 2 14 8 20 8" /></>,
  support: <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" strokeLinejoin="round" />,
  verbindungen: <><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" strokeLinecap="round" strokeLinejoin="round" /><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" strokeLinecap="round" strokeLinejoin="round" /></>,
  docs: <><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" strokeLinejoin="round" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" strokeLinejoin="round" /></>,
  store: <><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" strokeLinejoin="round" /><line x1="3" y1="6" x2="21" y2="6" /><path d="M16 10a4 4 0 0 1-8 0" strokeLinecap="round" /></>,
  updates: <><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" strokeLinejoin="round" /><path d="M13.73 21a2 2 0 0 1-3.46 0" strokeLinecap="round" /></>,
  admin: <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" strokeLinejoin="round" />,
};

const ICON_DISCORD = <path d="M19 5a16 16 0 0 0-4-1l-.3.6a12 12 0 0 1 3.5 1.8A14 14 0 0 0 6 5.4 12 12 0 0 1 9.3 4.6L9 4a16 16 0 0 0-4 1C2.5 8.7 2 12.3 2.2 15.8A16 16 0 0 0 7 18l.6-1a10 10 0 0 1-1.6-.8l.4-.3a11 11 0 0 0 9.2 0l.4.3a10 10 0 0 1-1.6.8l.6 1a16 16 0 0 0 4.8-2.2C22 12.3 21.5 8.7 19 5zM9 14c-.7 0-1.3-.7-1.3-1.5S8.3 11 9 11s1.3.7 1.3 1.5S9.7 14 9 14zm6 0c-.7 0-1.3-.7-1.3-1.5S14.3 11 15 11s1.3.7 1.3 1.5S15.7 14 15 14z" strokeLinejoin="round" />;
const ICON_LOGOUT = <><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" strokeLinecap="round" strokeLinejoin="round" /><polyline points="16 17 21 12 16 7" strokeLinecap="round" strokeLinejoin="round" /><line x1="21" y1="12" x2="9" y2="12" strokeLinecap="round" /></>;

const PANELS: { id: PanelId; label: { de: string; en: string } }[] = [
  { id: 'uebersicht', label: { de: 'Übersicht', en: 'Overview' } },
  { id: 'projekt', label: { de: 'Mein Projekt', en: 'My project' } },
  { id: 'anfrage', label: { de: 'Neue Anfrage', en: 'New request' } },
  { id: 'dokumente', label: { de: 'Dokumente', en: 'Documents' } },
  { id: 'support', label: { de: 'Support', en: 'Support' } },
  { id: 'verbindungen', label: { de: 'Verbindungen', en: 'Connections' } },
  { id: 'docs', label: { de: 'Docs', en: 'Docs' } },
  { id: 'store', label: { de: 'Store', en: 'Store' } },
  { id: 'updates', label: { de: 'Updates', en: 'Updates' } },
];

const PRODUCTS = [
  { name: 'Vreo', icon: '/products/vreo.png', url: '' },
  { name: 'Vex0', icon: '/products/vex0.png', url: 'https://vex0.dev' },
  { name: 'LumaSpace', icon: '/products/lumaspace.png', url: 'https://lumaspace.de' },
  { name: 'FlowWave', icon: '/products/flowwave.png', url: 'https://flowwave.app' },
  { name: 'Vylder', icon: '/products/vylder.png', url: '' },
];

export default function CommandPalette({ isAdmin, onNavigate }: Props) {
  const { lang } = useLang();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [sel, setSel] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const items = useMemo<CmdItem[]>(() => {
    const panels = [...PANELS];
    if (isAdmin) panels.push({ id: 'admin', label: { de: 'Admin', en: 'Admin' } });
    const nav: CmdItem[] = panels.map((p) => ({
      id: `nav-${p.id}`,
      label: p.label[lang],
      group: 'Navigation',
      svg: NAV_ICONS[p.id],
      run: () => { onNavigate(p.id); setOpen(false); },
    }));
    const prod: CmdItem[] = PRODUCTS.map((p) => ({
      id: `prod-${p.name}`,
      label: p.name,
      group: 'Produkte',
      icon: p.icon,
      hint: p.url ? (lang === 'de' ? 'Öffnen' : 'Open') : (lang === 'de' ? 'Verbindungen' : 'Connections'),
      run: () => {
        if (p.url) window.open(p.url, '_blank', 'noopener');
        else onNavigate('verbindungen');
        setOpen(false);
      },
    }));
    const actions: CmdItem[] = [
      { id: 'act-discord', label: lang === 'de' ? 'Community (Discord) öffnen' : 'Open community (Discord)', group: 'Aktionen', svg: ICON_DISCORD, run: () => { window.open('https://discord.gg/flux-network', '_blank', 'noopener'); setOpen(false); } },
      { id: 'act-logout', label: lang === 'de' ? 'Ausloggen' : 'Log out', group: 'Aktionen', svg: ICON_LOGOUT, run: () => { window.location.href = '/api/logout'; } },
    ];
    return [...prod, ...nav, ...actions];
  }, [isAdmin, onNavigate, lang]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((it) => it.label.toLowerCase().includes(q) || (GROUP_LABELS[it.group]?.[lang] || it.group).toLowerCase().includes(q));
  }, [items, query, lang]);

  // Global shortcut: Cmd/Ctrl+K, and open via custom event (e.g. a topbar button)
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((v) => !v);
      }
    }
    function onOpen() { setOpen(true); }
    window.addEventListener('keydown', onKey);
    window.addEventListener('flux0-open-cmdk', onOpen);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('flux0-open-cmdk', onOpen);
    };
  }, []);

  // Reset + focus when opened
  useEffect(() => {
    if (open) {
      setQuery('');
      setSel(0);
      const t = setTimeout(() => inputRef.current?.focus(), 20);
      return () => clearTimeout(t);
    }
  }, [open]);

  // Clamp selection to filtered length
  useEffect(() => { setSel((s) => Math.min(s, Math.max(0, filtered.length - 1))); }, [filtered.length]);

  function onInputKey(e: React.KeyboardEvent) {
    if (e.key === 'Escape') { setOpen(false); return; }
    if (e.key === 'ArrowDown') { e.preventDefault(); setSel((s) => Math.min(s + 1, filtered.length - 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setSel((s) => Math.max(s - 1, 0)); }
    else if (e.key === 'Enter') { e.preventDefault(); filtered[sel]?.run(); }
  }

  if (!open) return null;

  // Build grouped render while keeping a flat index for selection
  let idx = -1;
  const groups: CmdItem['group'][] = ['Produkte', 'Navigation', 'Aktionen'];

  return (
    <div className="cmdk-overlay" onMouseDown={() => setOpen(false)}>
      <div className="cmdk" role="dialog" aria-label={lang === 'de' ? 'Befehle' : 'Commands'} onMouseDown={(e) => e.stopPropagation()}>
        <div className="cmdk-search">
          <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7" /><path d="M21 21l-4-4" /></svg>
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={onInputKey}
            placeholder={lang === 'de' ? 'Produkt öffnen oder Befehl suchen…' : 'Open a product or search a command…'}
            aria-label={lang === 'de' ? 'Suche' : 'Search'}
          />
          <span className="cmdk-esc">esc</span>
        </div>

        <div className="cmdk-list">
          {filtered.length === 0 && <div className="cmdk-empty">{lang === 'de' ? 'Keine Treffer' : 'No results'}</div>}
          {groups.map((g) => {
            const inGroup = filtered.filter((it) => it.group === g);
            if (inGroup.length === 0) return null;
            return (
              <div key={g} className="cmdk-group">
                <div className="cmdk-group-label">{GROUP_LABELS[g]?.[lang] || g}</div>
                {inGroup.map((it) => {
                  idx += 1;
                  const active = idx === sel;
                  const myIdx = idx;
                  return (
                    <button
                      key={it.id}
                      className={`cmdk-item${active ? ' active' : ''}`}
                      onMouseEnter={() => setSel(myIdx)}
                      onClick={() => it.run()}
                    >
                      {it.icon
                        ? <img className="cmdk-ic" src={it.icon} alt="" />
                        : it.svg
                        ? <span className="cmdk-ic cmdk-ic--svg"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">{it.svg}</svg></span>
                        : <span className="cmdk-ic cmdk-ic--dot" />}
                      <span className="cmdk-label">{it.label}</span>
                      {it.hint && <span className="cmdk-hint">{it.hint}</span>}
                      {active && <span className="cmdk-enter">↵</span>}
                    </button>
                  );
                })}
              </div>
            );
          })}
        </div>

        <div className="cmdk-foot">
          <span><span className="cmdk-k">↑↓</span> {lang === 'de' ? 'navigieren' : 'navigate'}</span>
          <span><span className="cmdk-k">↵</span> {lang === 'de' ? 'öffnen' : 'open'}</span>
          <span className="cmdk-foot-right"><span className="cmdk-k">⌘</span><span className="cmdk-k">K</span> {lang === 'de' ? 'überall' : 'anywhere'}</span>
        </div>
      </div>
    </div>
  );
}
