import { NextRequest, NextResponse } from 'next/server';
import { getSession, isAdmin, kvCmd, kvAvailable } from '@/lib/server';

export const dynamic = 'force-dynamic';

async function requireAdmin() {
  const user = await getSession();
  if (!user) return { error: NextResponse.json({ error: 'not_authenticated' }, { status: 401 }), user: null };
  if (!isAdmin(user.id)) return { error: NextResponse.json({ error: 'forbidden' }, { status: 403 }), user: null };
  return { error: null, user };
}

interface EmailRecord { id: string; email: string; }

/**
 * Create / assign a project to a customer who uses the normal login.
 *  - contact with "@"  → email: assign to the existing email-account if it has
 *    logged in before, otherwise store a PENDING project that is auto-claimed on
 *    the customer's first email login.
 *  - contact without "@" → treated as a user id (e.g. Discord id): assign the
 *    project directly; a minimal profile is created so the customer shows up.
 */
export async function POST(request: NextRequest) {
  const { error } = await requireAdmin();
  if (error) return error;
  if (!kvAvailable()) return NextResponse.json({ error: 'kv_not_configured' }, { status: 503 });

  const body = await request.json() as { contact?: string; name?: string; paket?: string; note?: string; status?: number };
  const contact = (body.contact || '').trim();
  if (!contact) return NextResponse.json({ error: 'missing_contact' }, { status: 400 });

  const now = Date.now();
  const base = {
    manual: true as const,
    name: body.name?.trim() || undefined,
    paket: body.paket?.trim() || 'Individuell',
    note: body.note?.trim().slice(0, 500) || undefined,
    status: typeof body.status === 'number' ? body.status : 0,
    createdAt: now,
  };

  // ── Email ─────────────────────────────────────────────────────────────────
  if (contact.includes('@')) {
    const email = contact.toLowerCase();
    const recRaw = await kvCmd<string>('GET', `flux0:email_user:${email}`);

    if (recRaw) {
      // Customer already registered with this email → assign directly
      const rec = (typeof recRaw === 'string' ? JSON.parse(recRaw) : recRaw) as EmailRecord;
      const userId = rec.id;
      const proj = { ...base, userId, email, username: email.split('@')[0], global_name: base.name || email.split('@')[0] };
      await kvCmd('SET', `flux0:req:${userId}`, JSON.stringify(proj));
      await kvCmd('SADD', 'flux0:requests', userId);
      return NextResponse.json({ ok: true, claimed: true, userId });
    }

    // Not registered yet → pending, claimed on first login
    const proj = { ...base, email, pending: true, username: email.split('@')[0], global_name: base.name || email.split('@')[0] };
    await kvCmd('SET', `flux0:req:pending:${email}`, JSON.stringify(proj));
    await kvCmd('SADD', 'flux0:requests:pending', email);
    return NextResponse.json({ ok: true, pending: true, email });
  }

  // ── User id (Discord etc.) ──────────────────────────────────────────────────
  const userId = contact;
  const profRaw = await kvCmd<string>('GET', `flux0:user:${userId}`);
  if (!profRaw) {
    // Create a minimal profile so the customer appears in the user list
    const profile = {
      id: userId,
      username: base.name || `Kunde ${userId.slice(-4)}`,
      global_name: base.name || `Kunde ${userId.slice(-4)}`,
      avatar: null,
      provider: 'manual',
      earlyAccess: true,
      firstSeen: now,
      lastLogin: now,
      loginCount: 0,
    };
    await kvCmd('SET', `flux0:user:${userId}`, JSON.stringify(profile));
    await kvCmd('SADD', 'flux0:users:all', userId);
  }
  const prof = profRaw ? (typeof profRaw === 'string' ? JSON.parse(profRaw) : profRaw) as Record<string, unknown> : null;
  const proj = { ...base, userId, username: prof?.username ?? (base.name || null), global_name: base.name || prof?.global_name || prof?.username || null, avatar: prof?.avatar ?? null };
  await kvCmd('SET', `flux0:req:${userId}`, JSON.stringify(proj));
  await kvCmd('SADD', 'flux0:requests', userId);
  return NextResponse.json({ ok: true, userId });
}

export async function DELETE(request: NextRequest) {
  const { error } = await requireAdmin();
  if (error) return error;
  if (!kvAvailable()) return NextResponse.json({ error: 'kv_not_configured' }, { status: 503 });

  const body = await request.json() as { email?: string };
  const email = (body.email || '').trim().toLowerCase();
  if (!email) return NextResponse.json({ error: 'missing_email' }, { status: 400 });

  await kvCmd('DEL', `flux0:req:pending:${email}`);
  await kvCmd('SREM', 'flux0:requests:pending', email);
  return NextResponse.json({ ok: true });
}
