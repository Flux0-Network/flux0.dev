'use client';

import { useEffect, useRef, type CSSProperties, type ElementType, type ReactNode } from 'react';
import { FINE_POINTER_QUERY } from './gsap';

export interface CursorGlowProps {
  children?: ReactNode;
  as?: ElementType;
  className?: string;
  style?: CSSProperties;
  id?: string;
  /** Radius des Lichtkegels in px. */
  size?: number;
  /** Deckkraft des (weißen) Lichts, monochrom. */
  intensity?: number;
}

/**
 * Weicher, weißer Lichtkegel, der dem Cursor innerhalb der Karte folgt.
 * Setzt nur CSS-Variablen (--glow-x / --glow-y) – kein React-Re-Render.
 * Nur bei feinem Pointer; auf Touch bleibt die Karte unverändert.
 */
export default function CursorGlow({
  children,
  as,
  className,
  style,
  id,
  size = 320,
  intensity = 0.07,
}: CursorGlowProps) {
  const ref = useRef<HTMLDivElement>(null);
  const Tag = (as ?? 'div') as 'div';

  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia(FINE_POINTER_QUERY).matches) return;
    let frame = 0;
    let x = 0;
    let y = 0;
    const apply = () => {
      frame = 0;
      el.style.setProperty('--glow-x', `${x}px`);
      el.style.setProperty('--glow-y', `${y}px`);
    };
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      x = e.clientX - r.left;
      y = e.clientY - r.top;
      if (!frame) frame = requestAnimationFrame(apply);
    };
    el.addEventListener('pointermove', onMove);
    return () => {
      el.removeEventListener('pointermove', onMove);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const vars = { '--glow-size': `${size}px`, '--glow-alpha': intensity } as CSSProperties;

  return (
    <Tag
      ref={ref}
      id={id}
      className={className ? `motion-glow ${className}` : 'motion-glow'}
      style={{ ...vars, ...style }}
    >
      {children}
      <span aria-hidden="true" className="motion-glow__light" />
    </Tag>
  );
}
