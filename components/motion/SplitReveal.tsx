'use client';

import { useRef, type CSSProperties, type ElementType } from 'react';
import { gsap, useGSAP, SplitText, markReady, NO_PREFERENCE } from './gsap';

export interface SplitRevealProps {
  /** Der Text (nur reiner String). */
  children: string;
  as?: ElementType;
  className?: string;
  style?: CSSProperties;
  /** Wörter (Default), Zeilen oder Buchstaben einzeln reinfahren lassen. */
  type?: 'words' | 'lines' | 'chars';
  delay?: number;
  duration?: number;
  stagger?: number;
  /** "load" = sofort beim Mount (Hero), "scroll" = wenn sichtbar. */
  trigger?: 'load' | 'scroll';
}

/**
 * Text, der wort-/zeilenweise aus einer Maske nach oben fährt (GSAP SplitText).
 * Barrierefrei: Screenreader lesen eine sr-only Kopie, die animierte Variante ist aria-hidden.
 */
export default function SplitReveal({
  children,
  as,
  className,
  style,
  type = 'words',
  delay = 0,
  duration = 1,
  stagger = 0.07,
  trigger = 'load',
}: SplitRevealProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const visualRef = useRef<HTMLSpanElement>(null);
  const Tag = (as ?? 'span') as 'span';

  useGSAP(
    () => {
      const el = ref.current;
      const visual = visualRef.current;
      if (!el || !visual) return;
      const mm = gsap.matchMedia();
      mm.add(NO_PREFERENCE, () => {
        const split = SplitText.create(visual, {
          type: type === 'chars' ? 'words,chars' : type,
          mask: type,
          tag: 'span',
          aria: 'none',
          autoSplit: type === 'lines',
          onSplit(self) {
            return gsap.from(self[type], {
              yPercent: 110,
              opacity: 0,
              duration,
              delay,
              stagger,
              ease: 'expo.out',
              ...(trigger === 'scroll'
                ? { scrollTrigger: { trigger: el, start: 'top 85%', once: true } }
                : {}),
            });
          },
        });
        return () => split.revert();
      });
      markReady(el);
      return () => mm.revert();
    },
    { scope: ref, dependencies: [children, type, delay, duration, stagger, trigger] },
  );

  return (
    <Tag ref={ref} className={className} style={style} data-motion="">
      <span className="motion-sr-only">{children}</span>
      <span ref={visualRef} aria-hidden="true" className="motion-split">
        {children}
      </span>
    </Tag>
  );
}
