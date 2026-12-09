'use client';

import { createContext, useContext, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import Lenis, { type LenisOptions } from 'lenis';
import { gsap, ScrollTrigger, REDUCED_MOTION_QUERY } from './gsap';
import './motion.css';

const LenisContext = createContext<Lenis | null>(null);

/** Zugriff auf die aktive Lenis-Instanz (null bei reduced motion / deaktivierten Routen). */
export function useLenis(): Lenis | null {
  return useContext(LenisContext);
}

export interface SmoothScrollProps {
  children?: ReactNode;
  /** Pfad-Präfixe, auf denen kein Smooth Scroll laufen soll (z. B. Docs mit eigenem Layout). */
  disabledOn?: string[];
  /** Zusätzliche Lenis-Optionen. */
  options?: Omit<LenisOptions, 'autoRaf'>;
}

const DEFAULT_DISABLED = ['/docs'];

/**
 * Lenis Smooth Scroll, synchron mit gsap.ticker + ScrollTrigger.
 * - aus bei prefers-reduced-motion (reagiert live auf Änderungen)
 * - Anchor-Links (#id) laufen über Lenis und respektieren scroll-margin-top
 * - bei Routenwechsel: nach oben (oder zum Hash) + ScrollTrigger.refresh()
 */
export default function SmoothScroll({ children, disabledOn = DEFAULT_DISABLED, options }: SmoothScrollProps) {
  const pathname = usePathname() ?? '/';
  const disabled = disabledOn.some((p) => pathname.startsWith(p));
  const [lenis, setLenis] = useState<Lenis | null>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const optionsRef = useRef(options);
  optionsRef.current = options;

  // React setzt im Dev-StrictMode <html>-Attribute zurück -> motion-ok erneut setzen.
  useLayoutEffect(() => {
    if (!window.matchMedia(REDUCED_MOTION_QUERY).matches) {
      document.documentElement.classList.add('motion-ok');
    }
  }, []);

  useEffect(() => {
    if (disabled) return;
    const mq = window.matchMedia(REDUCED_MOTION_QUERY);
    let instance: Lenis | null = null;

    const tick = (time: number) => instance?.raf(time * 1000);

    const start = () => {
      if (instance) return;
      instance = new Lenis({
        lerp: 0.08,
        smoothWheel: true,
        anchors: true,
        ...optionsRef.current,
        autoRaf: false,
      });
      instance.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      lenisRef.current = instance;
      setLenis(instance);
    };

    const stop = () => {
      if (!instance) return;
      gsap.ticker.remove(tick);
      instance.destroy();
      instance = null;
      lenisRef.current = null;
      setLenis(null);
    };

    const onChange = () => {
      if (mq.matches) {
        stop();
        document.documentElement.classList.remove('motion-ok');
      } else {
        start();
      }
      ScrollTrigger.refresh();
    };

    if (!mq.matches) start();
    mq.addEventListener('change', onChange);
    return () => {
      mq.removeEventListener('change', onChange);
      stop();
    };
  }, [disabled]);

  // Routenwechsel: nach oben bzw. zum Hash-Ziel scrollen.
  const firstRender = useRef(true);
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    const l = lenisRef.current;
    const hash = window.location.hash;
    let target: Element | null = null;
    if (hash.length > 1) {
      try {
        target = document.querySelector(decodeURIComponent(hash));
      } catch {
        target = null;
      }
    }
    if (target) {
      if (l) l.scrollTo(target as HTMLElement);
      else target.scrollIntoView();
    } else if (l) {
      l.scrollTo(0, { immediate: true, force: true });
    } else {
      window.scrollTo(0, 0);
    }
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, [pathname]);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
}
