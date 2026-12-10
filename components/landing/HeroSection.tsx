'use client';

import { useEffect, useRef } from 'react';
import { gsap, useGSAP, NO_PREFERENCE } from '@/components/motion/gsap';
import { SplitReveal, Reveal, Magnetic } from '@/components/motion';

const TW_TEXT = 'Tools. Produkte. Indikatoren.';

export default function HeroSection() {
  const twRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = twRef.current;
    if (!el) return;
    el.textContent = '';
    el.classList.remove('done');
    let i = 0;
    let timer: ReturnType<typeof setTimeout>;
    function type() {
      if (!el) return;
      if (i < TW_TEXT.length) { el.textContent += TW_TEXT[i++]; timer = setTimeout(type, 55); }
      else el.classList.add('done');
    }
    timer = setTimeout(type, 200);
    return () => clearTimeout(timer);
  }, []);

  // Hero zoom via GSAP ScrollTrigger — synced to Lenis, eliminates frame-lag from window.scroll
  useGSAP(() => {
    const stage = document.querySelector('.hero-scroll-stage') as HTMLElement | null;
    const inner = document.querySelector('.hero-zoom-inner') as HTMLElement | null;
    if (!stage || !inner) return;
    const mm = gsap.matchMedia();
    mm.add(NO_PREFERENCE, () => {
      // Match original: scale 1→1.18 and opacity 1→0 over 50vh of scroll
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: stage,
          start: 'top top',
          end: `+=${window.innerHeight * 0.5}`,
          scrub: 0.6,
        },
      });
      tl.to(inner, { scale: 1.18, ease: 'none', duration: 1 }, 0);
      // Opacity reaches 0 at 62.5% progress (matches original 1 - progress * 1.6 = 0)
      tl.to(inner, { opacity: 0, ease: 'none', duration: 0.625 }, 0);
    });
    return () => mm.revert();
  }, []);

  return (
    <section className="hero" style={{ overflowX: 'hidden' }}>
      <div className="container hero-layout">
        <div className="hero-text">
          <h1>
            <a href="/" className="hero-name-link"><SplitReveal>Flux Network.</SplitReveal></a><br />
            <span ref={twRef} className="typewriter" />
          </h1>
          <SplitReveal as="p" className="hero-sub" type="lines" delay={0.35} stagger={0.12} duration={1.1}>
            Software, die bleibt. Produkte, Frameworks und Indikatoren, gebaut von Entwicklern, für Entwickler.
          </SplitReveal>
          <Reveal className="hero-ctas" stagger={0.1} delay={0.6} y={20}>
            <Magnetic style={{ width: '100%' }}>
              <a href="#produkte" className="btn-primary">Produkte ansehen →</a>
            </Magnetic>
            <a href="https://discord.gg/D9GwqWpwHT" className="btn-ghost" target="_blank" rel="noopener">Discord joinen</a>
          </Reveal>
        </div>
      </div>

      <div className="scroll-indicator" aria-hidden="true">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </div>
    </section>
  );
}
