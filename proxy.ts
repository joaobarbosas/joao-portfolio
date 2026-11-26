import { NextResponse, type NextRequest } from 'next/server';
import { defaultLocale, isLocale, localeCookie, matchAcceptLanguage } from './lib/i18n';

/**
 * Every page lives under /en or /pt. Requests without a locale prefix are
 * redirected using, in order: the saved preference cookie, the browser's
 * Accept-Language header, then English.
 */
export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const first = pathname.split('/')[1];
  if (isLocale(first)) return NextResponse.next();

  const saved = request.cookies.get(localeCookie)?.value;
  const locale = isLocale(saved)
    ? saved
    : (matchAcceptLanguage(request.headers.get('accept-language')) ?? defaultLocale);

  const url = request.nextUrl.clone();
  url.pathname = `/${locale}${pathname === '/' ? '' : pathname}`;
  url.search = search;
  const response = NextResponse.redirect(url);
  response.headers.set('Vary', 'Accept-Language, Cookie');
  return response;
}

export const config = {
  // Skip Next internals, metadata routes and any file with an extension.
  matcher: ['/((?!_next|api|sitemap.xml|robots.txt|icon|opengraph-image|.*\..*).*)'],
};
