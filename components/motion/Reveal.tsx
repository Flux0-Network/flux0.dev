'use client';

import { useRef, type CSSProperties, type ElementType, type ReactNode } from 'react';
import { gsap, useGSAP, markReady, NO_PREFERENCE } from './gsap';

export interface RevealProps {
  children?: ReactNode;
  /** HTML-Tag des Wrappers (Default: div). So bleibt die DOM-Struktur gleich. */
  as?: ElementType;
  className?: string;
  style?: CSSProperties;
  id?: string;
  /** Verzögerung in Sekunden. */
  delay?: number;
  /** Start-Versatz nach unten in px. */
  y?: number;
  /** Dauer in Sekunden. */
  duration?: number;
  /** Wenn gesetzt: statt des Wrappers werden die direkten Kinder gestaffelt animiert (Sekunden zwischen Kindern). */
  stagger?: number;
  /** Nur einmal abspielen (Default) – sonst beim Zurückscrollen wieder ausblenden. */
  once?: boolean;
  /** ScrollTrigger-Start, z. B. "top 85%". */
  start?: string;
}

/**
 * Fade + Slide-Up beim Reinscrollen (GSAP ScrollTrigger).
 * Server/Reduced Motion: Inhalt ist sofort final sichtbar.
 */
export default function Reveal({
  children,
  as,
  className,
  style,
  id,
  delay = 0,
  y = 32,
  duration = 0.9,
  stagger,
  once = true,
  start = 'top 85%',
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const Tag = (as ?? 'div') as 'div';

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add(NO_PREFERENCE, () => {
        const targets = stagger !== undefined ? Array.from(el.children) : el;
        gsap.from(targets, {
          autoAlpha: 0,
          y,
          duration,
          delay,
          stagger: stagger ?? 0,
          ease: 'power3.out',
          // Nach dem Einblenden Inline-Styles entfernen, damit CSS-Hover-Transforms wieder greifen.
          clearProps: once ? 'opacity,visibility,transform' : undefined,
          scrollTrigger: {
            trigger: el,
            start,
            ...(once ? { once: true } : { toggleActions: 'play none none reverse' }),
          },
        });
      });
      markReady(el);
      return () => mm.revert();
    },
    { scope: ref, dependencies: [delay, y, duration, stagger, once, start] },
  );

  return (
    <Tag ref={ref} id={id} className={className} style={style} data-motion="">
      {children}
    </Tag>
  );
}
