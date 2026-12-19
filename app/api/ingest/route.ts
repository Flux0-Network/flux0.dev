import { NextResponse } from 'next/server';
import { kvCmd, kvAvailable } from '@/lib/server';

export const dynamic = 'force-dynamic';

/**
 * Ingest endpoint for Flux0 products (Vreo, LumaSpace, FlowWave, …).
 * Auth: header `x-flux0-key` must match env INGEST_SECRET.
 * Body: {
 *   userId: string,              // the Flux0 user this data belongs to
 *   product?: string,            // e.g. "vreo"
 *   stats?: Record<string,number|string>,   // HSET into flux0:stats:{userId}
 *   connection?: Record<string,string>,     // HSET into flux0:connections:{userId}
 *   event?: { type?: string, text: string },// LPUSH into flux0:activity:{userId}
 *   memberSnapshot?: number       // today's member count → flux0:ts:members:{userId}
 * }
 */
export async function POST(req: Request) {
  const secret = process.env.INGEST_SECRET;
  const provided = req.headers.get('x-flux0-key');
  if (!secret || provided !== secret) {
    return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  }
  if (!kvAvailable()) {
    return NextResponse.json({ error: 'kv_not_configured' }, { status: 503 });
  }

  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: 'bad_json' }, { status: 400 });
  }

  const userId = body.userId;
  if (!userId || typeof userId !== 'string') {
    return NextResponse.json({ error: 'missing_userId' }, { status: 400 });
  }

  const product = typeof body.product === 'string' ? body.product : 'flux0';
  const ops: Promise<unknown>[] = [];

  if (body.stats && typeof body.stats === 'object') {
    const args: unknown[] = ['HSET', `flux0:stats:${userId}`];
    for (const [k, v] of Object.entries(body.stats as Record<string, unknown>)) args.push(k, String(v));
    if (args.length > 2) ops.push(kvCmd(...args));
  }

  if (body.connection && typeof body.connection === 'object') {
    const args: unknown[] = ['HSET', `flux0:connections:${userId}`];
    for (const [k, v] of Object.entries(body.connection as Record<string, unknown>)) args.push(k, String(v));
    if (args.length > 2) ops.push(kvCmd(...args));
  }

  const event = body.event as { type?: string; text?: string } | undefined;
  if (event && typeof event === 'object' && typeof event.text === 'string' && event.text.trim()) {
    const entry = JSON.stringify({
      product,
      type: typeof event.type === 'string' ? event.type : 'info',
      text: event.text.trim(),
      ts: Date.now(),
    });
    ops.push(kvCmd('LPUSH', `flux0:activity:${userId}`, entry));
    ops.push(kvCmd('LTRIM', `flux0:activity:${userId}`, 0, 99));
  }

  const date = new Date().toISOString().slice(0, 10);

  if (typeof body.memberSnapshot === 'number' && Number.isFinite(body.memberSnapshot)) {
    ops.push(kvCmd('HSET', `flux0:ts:members:${userId}`, date, String(body.memberSnapshot)));
  }

  // Per-server breakdown → selectable communities + per-guild daily snapshots.
  if (Array.isArray(body.guilds)) {
    const list = (body.guilds as { id?: unknown; name?: unknown; members?: unknown }[])
      .filter((g) => g && g.id != null)
      .map((g) => ({ id: String(g.id), name: String(g.name ?? 'Server'), members: Number(g.members) || 0 }));
    if (list.length > 0) {
      ops.push(kvCmd('SET', `flux0:guilds:${userId}`, JSON.stringify(list)));
      for (const g of list) {
        ops.push(kvCmd('HSET', `flux0:tsg:${userId}:${g.id}`, date, String(g.members)));
      }
    }
  }

  if (ops.length === 0) {
    return NextResponse.json({ error: 'nothing_to_ingest' }, { status: 400 });
  }

  await Promise.all(ops);
  return NextResponse.json({ ok: true });
}
