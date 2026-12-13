/**
 * Zentrale GSAP-Registrierung für das Motion-Kit.
 * Alle Motion-Komponenten importieren gsap & Plugins von hier,
 * damit die Plugins genau einmal (und nur im Browser) registriert werden.
 */
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { useGSAP } from '@gsap/react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);
}

export const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';
export const NO_PREFERENCE = '(prefers-reduced-motion: no-preference)';
export const FINE_POINTER_QUERY = '(hover: hover) and (pointer: fine)';

/** true, wenn der Nutzer reduzierte Bewegung bevorzugt (oder wir auf dem Server sind). */
export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return true;
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

/** true bei Maus/Trackpad (kein Touch). */
export function hasFinePointer(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia(FINE_POINTER_QUERY).matches;
}

/**
 * Markiert ein Element als "hydriert". Solange das Attribut fehlt, blendet
 * motion.css das Element aus (nur wenn <html> die Klasse `motion-ok` hat),
 * damit es vor dem Animationsstart nicht kurz aufblitzt.
 */
export function markReady(el: Element | null) {
  el?.setAttribute('data-motion-ready', '');
}

export { gsap, ScrollTrigger, SplitText, useGSAP };
