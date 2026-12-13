'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';

interface MeData {
  id: string;
  avatar: string | null;
  username: string;
  global_name?: string;
}

type ThemePref = 'light' | 'dark' | 'system';

const NAV_LINKS = [
  { href: '#produkte',                        label: 'Produkte'  },
  { href: '/docs',                            label: 'Docs'      },
  { href: '/store',                           label: 'Store'     },
  { href: '/changelog',                       label: 'Updates'   },
  { href: 'https://discord.gg/flux-network',  label: 'Community', external: true },
];

function SunIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="4" />
      <line x1="12" y1="2"  x2="12" y2="4"  />
      <line x1="12" y1="20" x2="12" y2="22" />
      <line x1="4.22" y1="4.22"  x2="5.64" y2="5.64"  />
      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
      <line x1="2"  y1="12" x2="4"  y2="12" />
      <line x1="20" y1="12" x2="22" y2="12" />
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}

function SystemIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <path d="M12 2a10 10 0 0 1 0 20V2z" fill="currentColor" stroke="none" />
    </svg>
  );
}

function ThemeToggle() {
  const [pref, setPref] = useState<ThemePref>('system');

  useEffect(() => {
    const stored = (localStorage.getItem('flux0-theme') as ThemePref) || 'system';
    setPref(stored);
  }, []);

  function apply(p: ThemePref) {
    setPref(p);
    localStorage.setItem('flux0-theme', p);
    const effective =
      p === 'system'
        ? window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
        : p;
    document.documentElement.setAttribute('data-theme', effective);
  }

  return (
    <div className="theme-toggle" role="group" aria-label="Farbschema">
      <button className={`theme-btn${pref === 'light'  ? ' theme-btn--active' : ''}`}
        onClick={() => apply('light')}  aria-label="Helles Design">
        <SunIcon />
      </button>
      <button className={`theme-btn${pref === 'dark'   ? ' theme-btn--active' : ''}`}
        onClick={() => apply('dark')}   aria-label="Dunkles Design">
        <MoonIcon />
      </button>
      <button className={`theme-btn${pref === 'system' ? ' theme-btn--active' : ''}`}
        onClick={() => apply('system')} aria-label="Systemeinstellung">
        <SystemIcon />
      </button>
    </div>
  );
}

export default function Navbar() {
  const [user, setUser]         = useState<MeData | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const headerRef               = useRef<HTMLElement>(null);

  useEffect(() => {
    fetch('/api/me', { credentials: 'include' })
      .then(r => r.ok ? r.json() : null)
      .then((d: MeData | null) => { if (d?.id) setUser(d); })
      .catch(() => {});
  }, []);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const fn = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node))
        setMenuOpen(false);
    };
    document.addEventListener('mousedown', fn);
    return () => document.removeEventListener('mousedown', fn);
  }, [menuOpen]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const displayName = user?.global_name ?? user?.username ?? null;

  return (
    <header ref={headerRef} className={`site-header${scrolled ? ' site-header--scrolled' : ''}`}>
      <div className="site-header-inner">

        {/* ── Logo ───────────────────────────────── */}
        <Link href="/" className="site-header-logo" aria-label="Flux0 — Startseite">
          <Image src="/flux-logo.png" alt="" width={22} height={22} priority
            style={{ height: '20px', width: 'auto', display: 'block' }} />
          <span className="site-header-wordmark">Flux0</span>
        </Link>

        {/* ── Desktop nav (≥1024px) ──────────────── */}
        <nav className="site-header-nav" aria-label="Primary">
          {NAV_LINKS.map(link =>
            link.external ? (
              <a key={link.href} href={link.href} target="_blank" rel="noopener"
                className="site-header-link">
                {link.label}
              </a>
            ) : (
              <Link key={link.href} href={link.href} className="site-header-link">
                {link.label}
              </Link>
            )
          )}
        </nav>

        {/* ── Right: Theme + Login + Hamburger ──── */}
        <div className="site-header-right">
          <ThemeToggle />

          {user ? (
            <Link href="/dashboard" className="site-header-avatar" aria-label="Dashboard">
              {user.avatar ? (
                <Image
                  src={`https://cdn.discordapp.com/avatars/${user.id}/${user.avatar}.png?size=64`}
                  alt={displayName ?? ''}
                  width={28} height={28}
                  style={{ width: '28px', height: '28px', borderRadius: '50%',
                    objectFit: 'cover', display: 'block' }}
                />
              ) : (
                <span className="site-header-avatar-fallback">
                  {displayName?.[0]?.toUpperCase() ?? '?'}
                </span>
              )}
            </Link>
          ) : (
            <a href="/dashboard" className="site-header-cta">Login</a>
          )}

          <button
            aria-label={menuOpen ? 'Menü schließen' : 'Menü öffnen'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(v => !v)}
            className="site-header-burger"
          >
            {menuOpen ? (
              <svg width="13" height="13" viewBox="0 0 14 14" fill="none" stroke="currentColor"
                strokeWidth="2" strokeLinecap="round">
                <line x1="1" y1="1" x2="13" y2="13" />
                <line x1="13" y1="1" x2="1" y2="13" />
              </svg>
            ) : (
              <svg width="16" height="11" viewBox="0 0 16 11" fill="none" stroke="currentColor"
                strokeWidth="1.75" strokeLinecap="round">
                <line x1="0" y1="1"   x2="16" y2="1"   />
                <line x1="0" y1="5.5" x2="16" y2="5.5" />
                <line x1="0" y1="10"  x2="16" y2="10"  />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* ── Floating mobile menu ────────────────── */}
      <div
        className={`site-header-mobile${menuOpen ? ' site-header-mobile--open' : ''}`}
        aria-hidden={!menuOpen}
        role="dialog"
        aria-label="Navigation"
      >
        <nav>
          {NAV_LINKS.map(link =>
            link.external ? (
              <a key={link.href} href={link.href} target="_blank" rel="noopener"
                className="mobile-nav-link" onClick={() => setMenuOpen(false)}>
                {link.label}
              </a>
            ) : link.href.startsWith('#') ? (
              <a key={link.href} href={link.href}
                className="mobile-nav-link" onClick={() => setMenuOpen(false)}>
                {link.label}
              </a>
            ) : (
              <Link key={link.href} href={link.href}
                className="mobile-nav-link" onClick={() => setMenuOpen(false)}>
                {link.label}
              </Link>
            )
          )}
        </nav>
        {!user && (
          <div className="mobile-nav-footer">
            <a href="/dashboard" className="mobile-nav-cta" onClick={() => setMenuOpen(false)}>
              Login
            </a>
          </div>
        )}
      </div>
    </header>
  );
}
