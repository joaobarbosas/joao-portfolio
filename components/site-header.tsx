'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { htmlLang, localeName, saveLocalePreference, swapLocale, type Locale } from '@/lib/i18n';

export function LanguageLink({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const other: Locale = locale === 'pt' ? 'en' : 'pt';
  return (
    <Link href={swapLocale(pathname, other)} hrefLang={htmlLang[other]} lang={htmlLang[other]} onClick={() => saveLocalePreference(other)}>
      {localeName[other]}
    </Link>
  );
}

/** Inner pages only. On the homepage the sky takes this place. */
export function SiteHeader({ locale, name }: { locale: Locale; name: string }) {
  if (usePathname() === `/${locale}`) return null;
  return (
    <header className="page site-header">
      <Link href={`/${locale}`}>{name}</Link>
      <LanguageLink locale={locale} />
    </header>
  );
}
