'use client';

import { useState, useEffect, useRef, useMemo } from 'react';
import type { PanelId } from './DashboardClient';

interface CmdItem {
  id: string;
  label: string;
  group: 'Produkte' | 'Navigation' | 'Aktionen';
  hint?: string;
  icon?: string;        // product icon path
  run: () => void;
}

interface Props {
  isAdmin: boolean;
  onNavigate: (panel: PanelId) => void;
}

const PANELS: { id: PanelId; label: string }[] = [
  { id: 'uebersicht', label: 'Übersicht' },
  { id: 'projekt', label: 'Mein Projekt' },
  { id: 'anfrage', label: 'Neue Anfrage' },
  { id: 'dokumente', label: 'Dokumente' },
  { id: 'support', label: 'Support' },
  { id: 'verbindungen', label: 'Verbindungen' },
  { id: 'docs', label: 'Docs' },
  { id: 'store', label: 'Store' },
  { id: 'updates', label: 'Updates' },
];

const PRODUCTS = [
  { name: 'Vreo', icon: '/products/vreo.png', url: '' },
  { name: 'Vex0', icon: '/products/vex0.png', url: 'https://vex0.dev' },
  { name: 'LumaSpace', icon: '/products/lumaspace.png', url: 'https://lumaspace.de' },
  { name: 'FlowWave', icon: '/products/flowwave.png', url: 'https://flowwave.app' },
  { name: 'Vylder', icon: '/products/vylder.png', url: '' },
];

export default function CommandPalette({ isAdmin, onNavigate }: Props) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [sel, setSel] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const items = useMemo<CmdItem[]>(() => {
    const panels = [...PANELS];
    if (isAdmin) panels.push({ id: 'admin', label: 'Admin' });
    const nav: CmdItem[] = panels.map((p) => ({
      id: `nav-${p.id}`,
      label: p.label,
      group: 'Navigation',
      run: () => { onNavigate(p.id); setOpen(false); },
    }));
    const prod: CmdItem[] = PRODUCTS.map((p) => ({
      id: `prod-${p.name}`,
      label: p.name,
      group: 'Produkte',
      icon: p.icon,
      hint: p.url ? 'Öffnen' : 'Verbindungen',
      run: () => {
        if (p.url) window.open(p.url, '_blank', 'noopener');
        else onNavigate('verbindungen');
        setOpen(false);
      },
    }));
    const actions: CmdItem[] = [
      { id: 'act-discord', label: 'Community (Discord) öffnen', group: 'Aktionen', run: () => { window.open('https://discord.gg/D9GwqWpwHT', '_blank', 'noopener'); setOpen(false); } },
      { id: 'act-logout', label: 'Ausloggen', group: 'Aktionen', run: () => { window.location.href = '/api/logout'; } },
    ];
    return [...prod, ...nav, ...actions];
  }, [isAdmin, onNavigate]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((it) => it.label.toLowerCase().includes(q) || it.group.toLowerCase().includes(q));
  }, [items, query]);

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
      <div className="cmdk" role="dialog" aria-label="Befehle" onMouseDown={(e) => e.stopPropagation()}>
        <div className="cmdk-search">
          <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7" /><path d="M21 21l-4-4" /></svg>
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={onInputKey}
            placeholder="Produkt öffnen oder Befehl suchen…"
            aria-label="Suche"
          />
          <span className="cmdk-esc">esc</span>
        </div>

        <div className="cmdk-list">
          {filtered.length === 0 && <div className="cmdk-empty">Keine Treffer</div>}
          {groups.map((g) => {
            const inGroup = filtered.filter((it) => it.group === g);
            if (inGroup.length === 0) return null;
            return (
              <div key={g} className="cmdk-group">
                <div className="cmdk-group-label">{g}</div>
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
          <span><span className="cmdk-k">↑↓</span> navigieren</span>
          <span><span className="cmdk-k">↵</span> öffnen</span>
          <span className="cmdk-foot-right"><span className="cmdk-k">⌘</span><span className="cmdk-k">K</span> überall</span>
        </div>
      </div>
    </div>
  );
}
