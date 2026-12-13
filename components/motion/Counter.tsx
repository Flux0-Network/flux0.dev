'use client';

import { useRef, type CSSProperties } from 'react';
import { gsap, useGSAP, NO_PREFERENCE } from './gsap';

export interface CounterProps {
  /** Zielwert. */
  value: number;
  prefix?: string;
  suffix?: string;
  /** Nachkommastellen. */
  decimals?: number;
  /** Dauer in Sekunden. */
  duration?: number;
  /** Zahlenformat (Default de-DE, also 1.234,5). */
  locale?: string;
  className?: string;
  style?: CSSProperties;
}

/**
 * Zahl zählt hoch, sobald sie ins Bild scrollt.
 * Server / reduced motion: der finale Wert steht direkt da.
 */
export default function Counter({
  value,
  prefix = '',
  suffix = '',
  decimals = 0,
  duration = 1.6,
  locale = 'de-DE',
  className,
  style,
}: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const numRef = useRef<HTMLSpanElement>(null);

  const format = (n: number) =>
    `${prefix}${n.toLocaleString(locale, { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}${suffix}`;
  const final = format(value);

  useGSAP(
    () => {
      const node = numRef.current?.firstChild;
      if (!node || !ref.current) return;
      const mm = gsap.matchMedia();
      mm.add(NO_PREFERENCE, () => {
        const state = { v: 0 };
        // nodeValue statt textContent: React behält seinen Text-Knoten.
        node.nodeValue = format(0);
        gsap.to(state, {
          v: value,
          duration,
          ease: 'power2.out',
          scrollTrigger: { trigger: ref.current, start: 'top 90%', once: true },
          onUpdate: () => {
            node.nodeValue = format(state.v);
          },
        });
        return () => {
          node.nodeValue = final;
        };
      });
      return () => mm.revert();
    },
    { scope: ref, dependencies: [value, prefix, suffix, decimals, duration, locale] },
  );

  return (
    <span ref={ref} className={className} style={style}>
      <span className="motion-sr-only">{final}</span>
      <span ref={numRef} aria-hidden="true">
        {final}
      </span>
    </span>
  );
}
