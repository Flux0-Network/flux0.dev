'use client';

import { useEffect, useState } from 'react';
import { useLang } from '@/lib/i18n';

interface Counts {
  members: number | null;
  online: number | null;
}

export default function DiscordStats() {
  const { lang } = useLang();
  const [counts, setCounts] = useState<Counts>({ members: null, online: null });

  useEffect(() => {
    let alive = true;
    fetch('https://discord.com/api/v9/invites/flux-network?with_counts=true')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!alive || !data) return;
        setCounts({
          members: typeof data.approximate_member_count === 'number' ? data.approximate_member_count : null,
          online: typeof data.approximate_presence_count === 'number' ? data.approximate_presence_count : null,
        });
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  // Erst beim Rendern formatieren, damit ein Sprachwechsel auch die Zahlen umstellt.
  const locale = lang === 'de' ? 'de-DE' : 'en-US';
  const fmt = (n: number | null) => (n === null ? '-' : n.toLocaleString(locale));

  return (
    <div className="discord-card-stats">
      <div className="discord-stat">
        <span className="discord-stat-val">{fmt(counts.members)}</span>
        <span className="discord-stat-label">{lang === 'de' ? 'Mitglieder' : 'Members'}</span>
      </div>
      <div className="discord-stat discord-stat-online">
        <span className="discord-stat-val">{fmt(counts.online)}</span>
        <span className="discord-stat-label">Online</span>
      </div>
    </div>
  );
}
