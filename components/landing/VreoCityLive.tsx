'use client';

import { useEffect, useState } from 'react';
import { useLang } from '@/lib/i18n';

const BASE = 'https://vreo.app';

/** Live-Karte von Vreo City: ein fertig gerendertes Bild, alle 5 Minuten neu (nur bei sichtbarem Tab). */
export default function VreoCityLive() {
  const { lang } = useLang();
  const [src, setSrc] = useState(`${BASE}/city/live.webp`);
  const [label, setLabel] = useState('');

  useEffect(() => {
    let alive = true;
    const info = () => {
      fetch(`${BASE}/city/live.json`).then((r) => r.json()).then((d) => { if (alive && d?.label) setLabel(d.label); }).catch(() => {});
    };
    info();
    const t = setInterval(() => {
      if (document.hidden) return;
      const next = `${BASE}/city/live.webp?t=${Math.floor(Date.now() / 300000)}`;
      const img = new Image();
      img.onload = () => { if (alive) setSrc(next); };
      img.src = next;
      info();
    }, 300000);
    return () => { alive = false; clearInterval(t); };
  }, []);

  const de = lang === 'de';
  return (
    <section className="vcl container" aria-labelledby="vcl-h">
      <div className="vcl-head">
        <span className="vcl-eyebrow">Vreo City · Beta</span>
        <h2 id="vcl-h" className="vcl-h">{de ? 'Eine Stadt, die gerade lebt.' : 'A city that is alive right now.'}</h2>
        <p className="vcl-p">
          {de
            ? 'Diese Karte zeigt eine echte Vreo-Stadt, live von einem Discord-Server. Mitglieder kaufen Häuser, bauen Villen und kassieren Miete, alles mit den Coins ihres Servers.'
            : 'This map shows a real Vreo city, live from a Discord server. Members buy homes, build villas and collect rent, all with their server’s coins.'}
        </p>
      </div>
      <a className="vcl-map" href={`${BASE}/#city`} target="_blank" rel="noopener">
        {/* eslint-disable-next-line @next/next/no-img-element -- externes, gecachtes Live-Bild */}
        <img src={src} alt={de ? 'Live-Karte einer Vreo-Stadt' : 'Live map of a Vreo city'} loading="lazy" decoding="async" width={1840} height={1052} />
        <span className="vcl-live"><i />{label ? `Live · ${label}` : 'Live'}</span>
      </a>
      <div className="vcl-foot">
        <span>☀️ {de ? 'Tag und Nacht nach echter Uhrzeit' : 'Day and night by real time'}</span>
        <span>🏝 {de ? 'Villen, Penthouses, Flughafen' : 'Villas, penthouses, airport'}</span>
        <span>✈️ {de ? 'In andere Städte fliegen' : 'Fly to other cities'}</span>
        <a className="prodsc-cta" href={`${BASE}`} target="_blank" rel="noopener">{de ? 'Vreo ansehen' : 'Check out Vreo'}</a>
      </div>
    </section>
  );
}
