import { NextResponse, type NextRequest } from 'next/server';

import { AUTH_COOKIE, isAuthorized } from '@/lib/auth';

/** Sends visitors without the demo password cookie to /login (only when DEMO_PASSWORD is set). */
export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (pathname.startsWith('/login') || pathname.startsWith('/api/login')) return NextResponse.next();
  if (await isAuthorized(request.cookies.get(AUTH_COOKIE)?.value)) return NextResponse.next();
  if (pathname.startsWith('/api/')) return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });
  const url = request.nextUrl.clone();
  url.pathname = '/login';
  // Keep only ?lang= so a shared link like /?lang=pt still opens the login page in that language.
  const lang = request.nextUrl.searchParams.get('lang');
  url.search = lang === 'pt' || lang === 'en' ? `?lang=${lang}` : '';
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|webp)$).*)'],
};
