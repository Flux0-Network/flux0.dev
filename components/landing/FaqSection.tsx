'use client';

import { useLang } from '@/lib/i18n';

const FAQS: { q: { de: string; en: string }; a: { de: string; en: string } }[] = [
  {
    q: { de: 'Was ist Flux0?', en: 'What is Flux0?' },
    a: {
      de: 'Flux0 ist ein Studio, das Discord-Bots, Web-Apps und Developer-Tools baut — von der ersten Idee bis zum fertigen Produkt. Dazu gehören eigene Produkte wie Vreo, Vex0, LumaSpace und FlowWave.',
      en: 'Flux0 is a studio that builds Discord bots, web apps and developer tools — from the first idea to the finished product. That includes our own products like Vreo, Vex0, LumaSpace and FlowWave.',
    },
  },
  {
    q: { de: 'Wie läuft eine Anfrage ab?', en: 'How does a request work?' },
    a: {
      de: 'Du stellst im Hub eine Anfrage mit deinem Vorhaben. Wir melden uns in der Regel innerhalb von 24 Stunden mit einer ersten Einschätzung und den nächsten Schritten — von Anfrage über Design und Entwicklung bis zum Launch.',
      en: 'You submit a request with your idea in the Hub. We usually get back to you within 24 hours with a first assessment and the next steps — from request through design and development to launch.',
    },
  },
  {
    q: { de: 'Was ist der Flux0 Hub?', en: 'What is the Flux0 Hub?' },
    a: {
      de: 'Der Hub ist dein Workspace für alles von Flux0: Projektstatus, Dokumente, Support-Tickets, verbundene Produkte und deine Community-Zahlen — alles an einem Ort, erreichbar über einen Account.',
      en: 'The Hub is your workspace for everything from Flux0: project status, documents, support tickets, connected products and your community numbers — all in one place, with a single account.',
    },
  },
  {
    q: { de: 'Welche Produkte gibt es?', en: 'What products are there?' },
    a: {
      de: 'Vreo (Discord-Bot), Vex0 (Component Registry), LumaSpace (Community), FlowWave (Automation) und bald Vylder (Web-App Builder). Verbundene Produkte tauchen direkt in deinem Hub auf.',
      en: 'Vreo (Discord bot), Vex0 (component registry), LumaSpace (community), FlowWave (automation) and soon Vylder (web-app builder). Connected products show up right in your Hub.',
    },
  },
  {
    q: { de: 'Brauche ich einen Account für Updates?', en: 'Do I need an account for updates?' },
    a: {
      de: 'Docs, Store und Updates erreichst du über das Dashboard. Mit einem Account bekommst du Release-Updates, deinen Projektstatus und Support gebündelt mit — einmal einloggen, alles im Blick.',
      en: 'Docs, Store and Updates are available through the dashboard. With an account you get release updates, your project status and support bundled together — log in once, see everything.',
    },
  },
  {
    q: { de: 'Was kostet das?', en: 'What does it cost?' },
    a: {
      de: 'Das hängt vom Umfang ab. Stell einfach eine unverbindliche Anfrage im Hub — du bekommst eine klare Einschätzung, bevor etwas startet.',
      en: 'It depends on the scope. Just submit a no-obligation request in the Hub — you get a clear assessment before anything starts.',
    },
  },
];

const Chevron = () => (
  <svg className="faq-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M6 9l6 6 6-6" />
  </svg>
);

export default function FaqSection() {
  const { lang } = useLang();
  return (
    <section className="faq container" id="faq">
      <div className="faq-head">
        <span className="faq-eyebrow">FAQ</span>
        <h2 className="faq-title">{lang === 'de' ? 'Häufige Fragen.' : 'Frequently asked questions.'}</h2>
        <p className="faq-sub">
          {lang === 'de'
            ? 'Alles Wichtige zu Flux0, dem Hub und wie wir arbeiten.'
            : 'Everything important about Flux0, the Hub and how we work.'}
        </p>
      </div>
      <div className="faq-list">
        {FAQS.map((f, i) => (
          <details className="faq-item" key={i} name="faq">
            <summary className="faq-q">
              {f.q[lang]}
              <Chevron />
            </summary>
            <div className="faq-a"><p>{f.a[lang]}</p></div>
          </details>
        ))}
      </div>
    </section>
  );
}
