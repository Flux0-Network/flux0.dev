'use client';

import { createContext, useContext, useEffect, useRef, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { ScrollTrigger } from './gsap';

// Lenis removed — native scroll only.
const LenisContext = createContext<null>(null);

export function useLenis() {
  return useContext(LenisContext);
}

export interface SmoothScrollProps {
  children?: ReactNode;
  disabledOn?: string[];
  options?: Record<string, unknown>;
}

export default function SmoothScroll({ children }: SmoothScrollProps) {
  const pathname = usePathname() ?? '/';
  const firstRender = useRef(true);

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    const hash = window.location.hash;
    if (hash.length > 1) {
      try {
        const el = document.querySelector(decodeURIComponent(hash));
        if (el) { el.scrollIntoView(); return; }
      } catch { /* ignore */ }
    }
    window.scrollTo(0, 0);
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, [pathname]);

  return <LenisContext.Provider value={null}>{children}</LenisContext.Provider>;
}
