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

const NAV_LINKS = [
  { href: '#produkte',                        label: 'Produkte'  },
  { href: '/docs',                            label: 'Docs'      },
  { href: '/store',                           label: 'Store'     },
  { href: '/changelog',                       label: 'Updates'   },
  { href: 'https://discord.gg/flux-network',  label: 'Community', external: true },
];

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

        {/* ── Right: Login + hamburger ───────────── */}
        <div className="site-header-right">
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
              /* × close icon */
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor"
                strokeWidth="1.8" strokeLinecap="round">
                <line x1="1" y1="1" x2="13" y2="13" />
                <line x1="13" y1="1" x2="1" y2="13" />
              </svg>
            ) : (
              /* ≡ hamburger icon */
              <svg width="16" height="12" viewBox="0 0 16 12" fill="none" stroke="currentColor"
                strokeWidth="1.8" strokeLinecap="round">
                <line x1="0" y1="1"  x2="16" y2="1"  />
                <line x1="0" y1="6"  x2="16" y2="6"  />
                <line x1="0" y1="11" x2="16" y2="11" />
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
