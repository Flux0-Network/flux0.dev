import { NextRequest, NextResponse } from 'next/server';
import { modrinthDownloads } from '@/lib/modrinth';

// Modrinth-Downloadzahlen höchstens einmal pro Stunde neu holen
export const revalidate = 3600;

export async function GET(request: NextRequest) {
  const slug = request.nextUrl.searchParams.get('slug');
  if (!slug) return NextResponse.json({ error: 'missing_slug' }, { status: 400 });

  const downloads = await modrinthDownloads(slug);
  return NextResponse.json(
    { slug, downloads },
    { headers: { 'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400' } },
  );
}
