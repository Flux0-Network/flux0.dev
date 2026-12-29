import { NextResponse } from 'next/server';
import { kvCmd, kvAvailable } from '@/lib/server';

/**
 * Öffentliche, aggregierte Netzwerk-Zahlen für die Landing-/Community-Seite.
 *
 * Liest die per /api/ingest gemeldeten Server aller Kunden zusammen und gibt
 * NUR Summen zurück — bewusst keine Servernamen oder IDs, damit keine fremden
 * Communities öffentlich werden.
 *
 * Hinweis: flux0:guilds:{userId} ist nicht nach Produkt getrennt, die Summe
 * umfasst daher alle Flux0-Produkte, die Guilds melden.
 */
export const revalidate = 3600;

interface Guild {
  id?: unknown;
  members?: unknown;
}

const EMPTY = { servers: 0, members: 0, available: false };

export async function GET() {
  if (!kvAvailable()) return NextResponse.json(EMPTY);

  const userIds = await kvCmd<string[]>('SMEMBERS', 'flux0:users:all');
  if (!Array.isArray(userIds) || userIds.length === 0) {
    return NextResponse.json(EMPTY);
  }

  const raws = await Promise.all(
    userIds.map((id) => kvCmd<string>('GET', `flux0:guilds:${id}`).catch(() => null)),
  );

  // Pro Server-ID nur einmal zaehlen (ein Server kann bei mehreren Kunden auftauchen).
  const byGuild = new Map<string, number>();

  for (const raw of raws) {
    if (typeof raw !== 'string' || !raw) continue;
    let list: Guild[];
    try {
      list = JSON.parse(raw) as Guild[];
    } catch {
      continue;
    }
    if (!Array.isArray(list)) continue;

    for (const g of list) {
      if (!g || g.id == null) continue;
      const id = String(g.id);
      const members = Number(g.members) || 0;
      const seen = byGuild.get(id);
      if (seen === undefined || members > seen) byGuild.set(id, members);
    }
  }

  const servers = byGuild.size;
  let members = 0;
  for (const m of byGuild.values()) members += m;

  return NextResponse.json(
    { servers, members, available: servers > 0 },
    { headers: { 'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400' } },
  );
}
