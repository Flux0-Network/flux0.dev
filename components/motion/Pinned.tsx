'use client';

import { useRef, type ReactNode } from 'react';
import { gsap, useGSAP, ScrollTrigger, markReady, NO_PREFERENCE } from './gsap';

export interface PinnedProps {
  /** Die einzelnen Schritte (z. B. "So funktioniert's"). */
  steps: ReactNode[];
  /** Optionaler Kopf (Label, Headline) links bzw. über den Schritten. */
  intro?: ReactNode;
  className?: string;
  id?: string;
  /** Scroll-Strecke pro Schritt in % der Viewport-Höhe. */
  stepLength?: number;
  /** Ab dieser Breite wird gepinnt (darunter: normale Liste). Default 768. */
  minWidth?: number;
}

/**
 * Pinnt die Section, während die Schritte per ScrollTrigger-Scrub durchwechseln.
 * Server / reduced motion / schmale Screens: alle Schritte als normale Liste.
 */
export default function Pinned({ steps, intro, className, id, stepLength = 70, minWidth = 768 }: PinnedProps) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add(`(min-width: ${minWidth}px) and ${NO_PREFERENCE}`, () => {
        const items = gsap.utils.toArray<HTMLElement>('.motion-pinned__step', el);
        const dots = gsap.utils.toArray<HTMLElement>('.motion-pinned__dot', el);
        if (items.length < 2) return;
        el.classList.add('is-pinned');
        gsap.set(items.slice(1), { autoAlpha: 0, y: 40 });

        const setActive = (i: number) => {
          el.dataset.step = String(i);
          dots.forEach((d, j) => d.toggleAttribute('data-active', j === i));
        };
        setActive(0);

        const tl = gsap.timeline({
          defaults: { ease: 'power2.inOut', duration: 1 },
          scrollTrigger: {
            trigger: el,
            start: 'top top',
            end: `+=${(items.length - 1) * stepLength}%`,
            pin: true,
            scrub: 0.6,
            anticipatePin: 1,
            onUpdate: (self) => setActive(Math.round(self.progress * (items.length - 1))),
          },
        });
        items.forEach((item, i) => {
          if (i === 0) return;
          tl.to(items[i - 1], { autoAlpha: 0, y: -40 }).to(item, { autoAlpha: 1, y: 0 }, '<0.3');
        });

        return () => {
          el.classList.remove('is-pinned');
          delete el.dataset.step;
        };
      });
      markReady(el);
      ScrollTrigger.refresh();
      return () => mm.revert();
    },
    { scope: ref, dependencies: [steps.length, stepLength, minWidth] },
  );

  return (
    <section ref={ref} id={id} className={className ? `motion-pinned ${className}` : 'motion-pinned'}>
      <div className="motion-pinned__inner">
        {intro ? <div className="motion-pinned__intro">{intro}</div> : null}
        <div className="motion-pinned__stage">
          <ol className="motion-pinned__steps">
            {steps.map((step, i) => (
              <li key={i} className="motion-pinned__step">
                {step}
              </li>
            ))}
          </ol>
          <div className="motion-pinned__dots" aria-hidden="true">
            {steps.map((_, i) => (
              <span key={i} className="motion-pinned__dot" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
