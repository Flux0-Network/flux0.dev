import { NextResponse, type NextRequest } from 'next/server';

const BYPASS_KEY    = process.env.MAINTENANCE_KEY ?? 'flux0admin';
const BYPASS_COOKIE = 'flux0_bypass';
const MAINTENANCE_PATH = '/wartung';

export function middleware(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;

  // Only intercept the root landing page
  if (pathname !== '/') return NextResponse.next();

  const key    = searchParams.get('key');
  const cookie = request.cookies.get(BYPASS_COOKIE)?.value;

  // ?key=SECRET → set bypass cookie, redirect to /
  if (key === BYPASS_KEY) {
    const url = request.nextUrl.clone();
    url.searchParams.delete('key');
    const res = NextResponse.redirect(url);
    res.cookies.set(BYPASS_COOKIE, '1', {
      httpOnly: true,
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 24 * 30, // 30 days
    });
    return res;
  }

  // No bypass cookie → redirect to maintenance page
  if (cookie !== '1') {
    const url = request.nextUrl.clone();
    url.pathname = MAINTENANCE_PATH;
    return NextResponse.rewrite(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next|api|favicon|.*\\..*).*)'],
};
