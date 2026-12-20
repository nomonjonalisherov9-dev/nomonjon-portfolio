import { NextRequest, NextResponse } from 'next/server';

const LOCALES = ['uz', 'en', 'ru'];

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Statik fayllar va Next ichki yo'llarini o'tkazib yuborish
  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/images') ||
    pathname.startsWith('/api') ||
    pathname.startsWith('/backend') ||
    pathname.includes('.')
  ) {
    return NextResponse.next();
  }

  // Admin panel himoyasi (server-side cookie tekshiruvi)
  if (pathname.startsWith('/admin')) {
    if (pathname === '/admin/login') {
      return NextResponse.next();
    }
    const accessToken = req.cookies.get('access_token')?.value;
    const refreshToken = req.cookies.get('refresh_token')?.value;
    if (!accessToken && !refreshToken) {
      const loginUrl = new URL('/admin/login', req.url);
      return NextResponse.redirect(loginUrl);
    }
    return NextResponse.next();
  }

  // Til prefiksi tekshiruvi (/ -> /uz)
  const hasLocale = LOCALES.some(
    (loc) => pathname === `/${loc}` || pathname.startsWith(`/${loc}/`),
  );

  if (!hasLocale) {
    const url = req.nextUrl.clone();
    url.pathname = `/uz${pathname === '/' ? '' : pathname}`;
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
