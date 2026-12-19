import { NextResponse } from 'next/server';
import { getSession, kvCmd } from '@/lib/server';

export const dynamic = 'force-dynamic';

function parseHash(raw: unknown): Record<string, string> {
  if (!raw) return {};
  if (Array.isArray(raw)) {
    const o: Record<string, string> = {};
    for (let i = 0; i < raw.length - 1; i += 2) o[String(raw[i])] = String(raw[i + 1]);
    return o;
  }
  if (typeof raw === 'object') {
    const o: Record<string, string> = {};
    for (const [k, v] of Object.entries(raw as Record<string, unknown>)) o[k] = String(v);
    return o;
  }
  return {};
}

const num = (v: string | undefined) => {
  const n = Number(v);
  return Number.isFinite(n) ? n : 0;
};

export async function GET() {
  const user = await getSession();
  if (!user) return NextResponse.json({ error: 'not_authenticated' }, { status: 401 });

  const [statsRaw, connRaw, tsRaw, guildsRaw, settingsRaw] = await Promise.all([
    kvCmd('HGETALL', `flux0:stats:${user.id}`),
    kvCmd('HGETALL', `flux0:connections:${user.id}`),
    kvCmd('HGETALL', `flux0:ts:members:${user.id}`),
    kvCmd('GET', `flux0:guilds:${user.id}`),
    kvCmd('HGETALL', `flux0:settings:${user.id}`),
  ]);

  const stats = parseHash(statsRaw);
  const connections = parseHash(connRaw);
  const ts = parseHash(tsRaw);
  const settings = parseHash(settingsRaw);

  // Available communities (owned servers where Vreo is present), reported by the product.
  let communities: { id: string; name: string; members: number }[] = [];
  if (typeof guildsRaw === 'string' && guildsRaw) {
    try {
      const parsed = JSON.parse(guildsRaw) as { id?: unknown; name?: unknown; members?: unknown }[];
      if (Array.isArray(parsed)) {
        communities = parsed
          .filter((g) => g && g.id != null)
          .map((g) => ({ id: String(g.id), name: String(g.name ?? 'Server'), members: num(String(g.members ?? 0)) }));
      }
    } catch { /* ignore malformed */ }
  }

  // Selected community: a specific guild id, or "all" (sum of everything).
  const selectedCommunity = communities.some((c) => c.id === settings.community) ? settings.community : 'all';

  // Members + chart depend on the selection.
  let members: number;
  let chartSrc: Record<string, string>;
  if (selectedCommunity !== 'all') {
    const picked = communities.find((c) => c.id === selectedCommunity);
    members = picked ? picked.members : 0;
    chartSrc = parseHash(await kvCmd('HGETALL', `flux0:tsg:${user.id}:${selectedCommunity}`));
  } else {
    members = num(stats.vreo_members);
    chartSrc = ts;
  }

  // Chart: last up to 9 daily member counts, sorted by date key (YYYY-MM-DD)
  const chart = Object.keys(chartSrc)
    .sort()
    .slice(-9)
    .map((d) => ({ d, v: num(chartSrc[d]) }));

  return NextResponse.json({
    reach: num(stats.reach_total),
    servers: num(stats.vreo_servers),
    members,
    connections,
    chart,
    communities,
    selectedCommunity,
    // true once any product has reported something for this user
    hasData: Object.keys(stats).length > 0 || Object.keys(connections).length > 0 || chart.length > 0 || communities.length > 0,
  });
}
