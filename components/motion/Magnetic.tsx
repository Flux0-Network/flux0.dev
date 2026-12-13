'use client';

import { useRef, type CSSProperties, type ReactNode } from 'react';
import { gsap, useGSAP, FINE_POINTER_QUERY, NO_PREFERENCE } from './gsap';

export interface MagneticProps {
  children: ReactNode;
  /** Wie stark das Element dem Cursor folgt (0–1). */
  strength?: number;
  className?: string;
  style?: CSSProperties;
}

/**
 * Zieht das Element leicht Richtung Cursor (gsap.quickTo) und federt beim Verlassen zurück.
 * Nur bei feinem Pointer (Maus) und ohne reduced motion.
 */
export default function Magnetic({ children, strength = 0.3, className, style }: MagneticProps) {
  const ref = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add(`${FINE_POINTER_QUERY} and ${NO_PREFERENCE}`, () => {
        const xTo = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3.out' });
        const yTo = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3.out' });

        const onMove = (e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          xTo((e.clientX - (r.left + r.width / 2)) * strength);
          yTo((e.clientY - (r.top + r.height / 2)) * strength);
        };
        const onLeave = () => {
          gsap.to(el, { x: 0, y: 0, duration: 0.9, ease: 'elastic.out(1, 0.35)', overwrite: true });
        };

        el.addEventListener('pointermove', onMove);
        el.addEventListener('pointerleave', onLeave);
        return () => {
          el.removeEventListener('pointermove', onMove);
          el.removeEventListener('pointerleave', onLeave);
          gsap.set(el, { clearProps: 'transform' });
        };
      });
      return () => mm.revert();
    },
    { scope: ref, dependencies: [strength] },
  );

  return (
    <span ref={ref} className={className ? `motion-magnetic ${className}` : 'motion-magnetic'} style={style}>
      {children}
    </span>
  );
}

