import type { Metadata } from 'next';
import { htmlLang, ogLocale, type Locale } from './i18n';

/** Canonical + hreflang alternates for a path that exists in every locale. */
export function alternates(locale: Locale, path = ''): Metadata['alternates'] {
  return {
    canonical: `/${locale}${path}`,
    languages: {
      [htmlLang.en]: `/en${path}`,
      [htmlLang.pt]: `/pt${path}`,
      'x-default': `/en${path}`,
    },
  };
}

/** Open Graph fields every page repeats (Next.js merges metadata shallowly). */
export function ogBase(locale: Locale) {
  return {
    siteName: 'João Pedro Sanches',
    locale: ogLocale[locale],
    alternateLocale: (Object.keys(ogLocale) as Locale[]).filter((l) => l !== locale).map((l) => ogLocale[l]),
  };
}
