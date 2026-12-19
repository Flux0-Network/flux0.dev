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

  const [statsRaw, connRaw, tsRaw] = await Promise.all([
    kvCmd('HGETALL', `flux0:stats:${user.id}`),
    kvCmd('HGETALL', `flux0:connections:${user.id}`),
    kvCmd('HGETALL', `flux0:ts:members:${user.id}`),
  ]);

  const stats = parseHash(statsRaw);
  const connections = parseHash(connRaw);
  const ts = parseHash(tsRaw);

  // Chart: last up to 9 daily member counts, sorted by date key (YYYY-MM-DD)
  const chart = Object.keys(ts)
    .sort()
    .slice(-9)
    .map((d) => ({ d, v: num(ts[d]) }));

  return NextResponse.json({
    reach: num(stats.reach_total),
    servers: num(stats.vreo_servers),
    members: num(stats.vreo_members),
    connections,
    chart,
    // true once any product has reported something for this user
    hasData: Object.keys(stats).length > 0 || Object.keys(connections).length > 0 || chart.length > 0,
  });
}
