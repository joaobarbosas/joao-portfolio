import type { MetadataRoute } from 'next';
import { htmlLang, locales } from '@/lib/i18n';
import { projects } from '@/lib/content/projects';
import { siteUrl } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();
  const paths = ['', ...projects.map((p) => `/projects/${p.slug}`)];
  return paths.flatMap((path) =>
    locales.map((locale) => ({
      url: `${base}/${locale}${path}`,
      changeFrequency: 'monthly' as const,
      priority: path === '' ? (locale === 'en' ? 1 : 0.9) : 0.7,
      alternates: {
        languages: Object.fromEntries(locales.map((l) => [htmlLang[l], `${base}/${l}${path}`])),
      },
    })),
  );
}
