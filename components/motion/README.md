# Motion-Kit

Kleines Animations-Kit für flux0.dev: GSAP (ScrollTrigger, SplitText, quickTo) + Lenis.
Alles strikt monochrom (Weiß/Schwarz/Grau, wenig Alpha). Import immer über `@/components/motion`.

**Grundregeln**
- Auf dem Server und bei `prefers-reduced-motion: reduce` ist der Inhalt immer fertig und sichtbar.
- `<MotionScript />` setzt vor dem ersten Paint `motion-ok` auf `<html>`. Nur dann blendet `motion.css` animierte Elemente bis zur Hydration aus. Fällt JS aus, wird nach 3 s trotzdem alles sichtbar.
- Alle Animationen laufen in `useGSAP` bzw. `gsap.matchMedia()` und räumen sich selbst auf.

## SmoothScroll
Lenis, gekoppelt an `gsap.ticker` + ScrollTrigger. Bei reduced motion aus, auf `/docs` auch (Default `disabledOn`). Anchor-Links (`#id`) laufen über Lenis und beachten `scroll-margin-top`. Beim Routenwechsel geht's nach oben (oder zum Hash).
```tsx
// app/(landing)/layout.tsx
<MotionScript />
<SmoothScroll>{children}</SmoothScroll>
<Grain />
```
`useLenis()` gibt dir die Instanz (oder `null`), z. B. `lenis?.scrollTo('#faq')`.

## Reveal
Fade + Slide-Up beim Reinscrollen. Mit `stagger` werden die direkten Kinder nacheinander animiert. Über `as` behältst du das Original-Tag bzw. die Klasse.
```tsx
<Reveal className="faq-grid" stagger={0.06} y={20} delay={0} once>
  {items}
</Reveal>
```

## SplitReveal
Text fährt wort- (`words`), zeilen- (`lines`) oder buchstabenweise (`chars`) aus einer Maske hoch. Screenreader lesen eine sr-only Kopie.
```tsx
<SplitReveal as="p" type="lines" delay={0.3}>Software, die bleibt.</SplitReveal>
```
Nur reine Strings als Kinder. `trigger="scroll"` startet erst, wenn der Text sichtbar ist.

## Magnetic
Zieht den Button leicht zum Cursor und lässt ihn zurückfedern. Nur mit Maus, nicht auf Touch.
```tsx
<Magnetic strength={0.3}><a className="btn-primary" href="#">Los →</a></Magnetic>
```

## CursorGlow
Weicher, weißer Lichtkegel, der dem Cursor in der Karte folgt (CSS-Variablen, kein Re-Render).
```tsx
<CursorGlow className="luma-mock" size={320} intensity={0.07}>…</CursorGlow>
```

## Grain
Animiertes Film-Grain über der ganzen Seite, nur CSS. Ersetzt das statische `body::after`-Grain.
```tsx
<Grain opacity={0.045} />
```

## Pinned
Pinnt eine Section, während die Schritte per Scrub durchwechseln (für „So funktioniert's“). Unter `minWidth` und bei reduced motion wird eine normale Liste angezeigt.
```tsx
<Pinned
  intro={<h2 className="section-title">So läuft's.</h2>}
  steps={[<Step1 key="1" />, <Step2 key="2" />, <Step3 key="3" />]}
  stepLength={70}
/>
```

## Counter
Zahl zählt hoch, sobald sie sichtbar ist (deutsches Zahlenformat).
```tsx
<Counter value={1234} suffix="+" duration={1.6} />
```

## useReducedMotion
```tsx
const reduced = useReducedMotion(); // auf dem Server & während der Hydration: true
```
Im Effekt lieber `prefersReducedMotion()` aus `./gsap` oder `gsap.matchMedia()` nehmen.
