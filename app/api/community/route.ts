import { NextResponse } from 'next/server';
import { getSession, kvCmd, kvAvailable } from '@/lib/server';

export const dynamic = 'force-dynamic';

/** Speichert, welche Community (Server-ID) im Hub ausgewählt ist. `all` = Summe aller Server. */
export async function POST(req: Request) {
  const user = await getSession();
  if (!user) return NextResponse.json({ error: 'not_authenticated' }, { status: 401 });
  if (!kvAvailable()) return NextResponse.json({ error: 'kv_not_configured' }, { status: 503 });

  let body: { community?: unknown };
  try {
    body = (await req.json()) as { community?: unknown };
  } catch {
    return NextResponse.json({ error: 'bad_json' }, { status: 400 });
  }

  const community = typeof body.community === 'string' ? body.community.trim() : '';
  if (!community) return NextResponse.json({ error: 'missing_community' }, { status: 400 });
  // Only digits (guild id) or the literal "all" are allowed.
  if (community !== 'all' && !/^\d{1,22}$/.test(community)) {
    return NextResponse.json({ error: 'invalid_community' }, { status: 400 });
  }

  await kvCmd('HSET', `flux0:settings:${user.id}`, 'community', community);
  return NextResponse.json({ ok: true, community });
}
