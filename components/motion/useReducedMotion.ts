'use client';

import { useSyncExternalStore } from 'react';
import { REDUCED_MOTION_QUERY } from './gsap';

function subscribe(onChange: () => void) {
  const mq = window.matchMedia(REDUCED_MOTION_QUERY);
  mq.addEventListener('change', onChange);
  return () => mq.removeEventListener('change', onChange);
}

const getSnapshot = () => window.matchMedia(REDUCED_MOTION_QUERY).matches;
// Server: so tun, als wäre reduzierte Bewegung aktiv -> finaler, sichtbarer Inhalt.
const getServerSnapshot = () => true;

/**
 * Liefert live, ob `prefers-reduced-motion: reduce` aktiv ist.
 * Auf dem Server und während der Hydration immer `true`.
 * Für Animations-Effekte lieber `prefersReducedMotion()` / `gsap.matchMedia()`
 * direkt im Effekt nutzen, damit der erste Client-Render nicht "flackert".
 */
export function useReducedMotion(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
