export const locales = ['en', 'pt'] as const;
export type Locale = (typeof locales)[number];

/** English is the primary audience (international recruiters). */
export const defaultLocale: Locale = 'en';
export const localeCookie = 'NEXT_LOCALE';

export const htmlLang: Record<Locale, string> = { en: 'en', pt: 'pt-BR' };
export const ogLocale: Record<Locale, string> = { en: 'en_US', pt: 'pt_BR' };
export const localeName: Record<Locale, string> = { en: 'English', pt: 'Português' };

export type Localized<T> = Record<Locale, T>;

export function isLocale(value: string | undefined | null): value is Locale {
  return !!value && (locales as readonly string[]).includes(value);
}

/** Replaces (or adds) the locale prefix of a pathname, keeping the rest intact. */
export function swapLocale(pathname: string, to: Locale): string {
  const rest = pathname.replace(/^\/(en|pt)(?=\/|$)/, '');
  return `/${to}${rest === '/' ? '' : rest}`;
}

/** Picks the best supported locale from an Accept-Language header. */
export function matchAcceptLanguage(header: string | null): Locale | null {
  if (!header) return null;
  const ranked = header
    .split(',')
    .map((part) => {
      const [tag, q] = part.trim().split(';q=');
      return { tag: tag.toLowerCase(), q: q ? Number(q) : 1 };
    })
    .filter((x) => x.tag && !Number.isNaN(x.q))
    .sort((a, b) => b.q - a.q);
  for (const { tag } of ranked) {
    const base = tag.split('-')[0];
    if (isLocale(base)) return base;
  }
  return null;
}

/** Persists the visitor's language choice for one year (read by proxy.ts on `/`). */
export function saveLocalePreference(locale: Locale) {
  document.cookie = `${localeCookie}=${locale}; path=/; max-age=31536000; samesite=lax`;
}
