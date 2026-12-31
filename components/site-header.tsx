'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { htmlLang, localeName, saveLocalePreference, swapLocale, type Locale } from '@/lib/i18n';

/** Home link (on inner pages) and the other language. */
export function SiteHeader({ locale, name }: { locale: Locale; name: string }) {
  const pathname = usePathname();
  const other: Locale = locale === 'pt' ? 'en' : 'pt';
  const isHome = pathname === `/${locale}`;
  return (
    <header className="page site-header">
      {isHome ? <span /> : <Link href={`/${locale}`}>{name}</Link>}
      <Link href={swapLocale(pathname, other)} hrefLang={htmlLang[other]} lang={htmlLang[other]} onClick={() => saveLocalePreference(other)}>
        {localeName[other]}
      </Link>
    </header>
  );
}
