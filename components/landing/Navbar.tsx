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
  { href: '#produkte',                       label: 'Produkte'  },
  { href: '/docs',                           label: 'Docs'      },
  { href: '/store',                          label: 'Store'     },
  { href: '/changelog',                      label: 'Updates'   },
  { href: 'https://discord.gg/D9GwqWpwHT',  label: 'Community', external: true },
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
    document.addEventListener('click', fn);
    return () => document.removeEventListener('click', fn);
  }, [menuOpen]);

  useEffect(() => {
    const fn = () => { if (window.innerWidth >= 768) setMenuOpen(false); };
    window.addEventListener('resize', fn);
    return () => window.removeEventListener('resize', fn);
  }, []);

  const displayName = user?.global_name ?? user?.username ?? null;

  return (
    <header ref={headerRef} className={`site-header${scrolled ? ' site-header--scrolled' : ''}`}>
      <div className="site-header-inner">

        {/* ── Left: Logo ────────────────────────── */}
        <Link href="/" className="site-header-logo" aria-label="Flux0 — Startseite">
          <Image src="/flux-logo.png" alt="" width={22} height={22} priority
            style={{ height: '20px', width: 'auto', display: 'block', opacity: 0.9 }} />
          <span className="site-header-wordmark">Flux0</span>
        </Link>

        {/* ── Center: Nav links ─────────────────── */}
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
                  style={{ width: '28px', height: '28px', borderRadius: '50%', objectFit: 'cover',
                    border: '1.5px solid rgba(255,255,255,0.2)', display: 'block' }}
                />
              ) : (
                <span style={{ width: '28px', height: '28px', borderRadius: '50%', background: '#fff',
                  color: '#000', fontSize: '0.75rem', fontWeight: 700, display: 'flex',
                  alignItems: 'center', justifyContent: 'center' }}>
                  {displayName?.[0]?.toUpperCase() ?? '?'}
                </span>
              )}
            </Link>
          ) : (
            <a href="/dashboard" className="site-header-cta">Login</a>
          )}

          <button
            aria-label="Menü"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(v => !v)}
            className="site-header-burger"
          >
            <span className={`burger-line${menuOpen ? ' burger-line--top-open' : ''}`} />
            <span className={`burger-line${menuOpen ? ' burger-line--mid-open' : ''}`} />
            <span className={`burger-line${menuOpen ? ' burger-line--bot-open' : ''}`} />
          </button>
        </div>
      </div>

      {/* ── Mobile menu ────────────────────────────── */}
      <div className={`site-header-mobile${menuOpen ? ' site-header-mobile--open' : ''}`}
           aria-hidden={!menuOpen}>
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
          <a href="/dashboard" className="mobile-nav-cta" onClick={() => setMenuOpen(false)}>
            Login
          </a>
        )}
      </div>
    </header>
  );
}
