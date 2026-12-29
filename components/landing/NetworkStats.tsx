'use client';

import { useEffect, useState } from 'react';
import { useLang } from '@/lib/i18n';

interface Stats {
  servers: number;
  members: number;
  available: boolean;
}

export default function NetworkStats() {
  const { lang } = useLang();
  const [stats, setStats] = useState<Stats | null>(null);

  useEffect(() => {
    let alive = true;
    fetch('/api/network-stats')
      .then((r) => (r.ok ? r.json() : null))
      .then((data: Stats | null) => {
        if (alive && data && data.available) setStats(data);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  // Ohne Daten gar nichts rendern statt Nullen zu zeigen.
  if (!stats) return null;

  const locale = lang === 'de' ? 'de-DE' : 'en-US';
  const items = [
    {
      val: stats.servers.toLocaleString(locale),
      label: lang === 'de' ? 'Verbundene Server' : 'Connected servers',
    },
    {
      val: stats.members.toLocaleString(locale),
      label: lang === 'de' ? 'Mitglieder erreicht' : 'Members reached',
    },
  ];

  return (
    <section className="netstats" aria-label={lang === 'de' ? 'Netzwerk-Zahlen' : 'Network numbers'}>
      <div className="container netstats-row">
        {items.map((it) => (
          <div key={it.label} className="netstat">
            <span className="netstat-val">{it.val}</span>
            <span className="netstat-label">{it.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
