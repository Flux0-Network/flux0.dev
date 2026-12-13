/**
 * Winziges Inline-Script (Server Component), das beim HTML-Parsen – also vor
 * dem ersten Paint – `motion-ok` auf <html> setzt, wenn Bewegung erlaubt ist.
 * motion.css versteckt animierte Elemente nur mit dieser Klasse und nur bis
 * zur Hydration. Ohne JS / bei reduced motion bleibt alles sichtbar.
 */
export default function MotionScript() {
  const js = `try{if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('motion-ok')}catch(e){}`;
  return (
    <script
      type={typeof window === 'undefined' ? 'text/javascript' : 'text/plain'}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: js }}
    />
  );
}
