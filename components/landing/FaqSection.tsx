const FAQS = [
  {
    q: 'Was ist Flux0?',
    a: 'Flux0 ist ein Studio, das Discord-Bots, Web-Apps und Developer-Tools baut — von der ersten Idee bis zum fertigen Produkt. Dazu gehören eigene Produkte wie Vreo, Vex0, LumaSpace und FlowWave.',
  },
  {
    q: 'Wie läuft eine Anfrage ab?',
    a: 'Du stellst im Hub eine Anfrage mit deinem Vorhaben. Wir melden uns in der Regel innerhalb von 24 Stunden mit einer ersten Einschätzung und den nächsten Schritten — von Anfrage über Design und Entwicklung bis zum Launch.',
  },
  {
    q: 'Was ist der Flux0 Hub?',
    a: 'Der Hub ist dein Workspace für alles von Flux0: Projektstatus, Dokumente, Support-Tickets, verbundene Produkte und deine Community-Zahlen — alles an einem Ort, erreichbar über einen Account.',
  },
  {
    q: 'Welche Produkte gibt es?',
    a: 'Vreo (Discord-Bot), Vex0 (Component Registry), LumaSpace (Community), FlowWave (Automation) und bald Vylder (Web-App Builder). Verbundene Produkte tauchen direkt in deinem Hub auf.',
  },
  {
    q: 'Brauche ich einen Account für Updates?',
    a: 'Docs, Store und Updates erreichst du über das Dashboard. Mit einem Account bekommst du Release-Updates, deinen Projektstatus und Support gebündelt mit — einmal einloggen, alles im Blick.',
  },
  {
    q: 'Was kostet das?',
    a: 'Das hängt vom Umfang ab. Stell einfach eine unverbindliche Anfrage im Hub — du bekommst eine klare Einschätzung, bevor etwas startet.',
  },
];

const Chevron = () => (
  <svg className="faq-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M6 9l6 6 6-6" />
  </svg>
);

export default function FaqSection() {
  return (
    <section className="faq container" id="faq">
      <div className="faq-head">
        <span className="faq-eyebrow">FAQ</span>
        <h2 className="faq-title">Häufige Fragen.</h2>
        <p className="faq-sub">Alles Wichtige zu Flux0, dem Hub und wie wir arbeiten.</p>
      </div>
      <div className="faq-list">
        {FAQS.map((f, i) => (
          <details className="faq-item" key={i} name="faq">
            <summary className="faq-q">
              {f.q}
              <Chevron />
            </summary>
            <div className="faq-a"><p>{f.a}</p></div>
          </details>
        ))}
      </div>
    </section>
  );
}
