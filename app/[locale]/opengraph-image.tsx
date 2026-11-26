import { ogCard, ogSize } from '@/lib/og';
import { isLocale, defaultLocale, locales } from '@/lib/i18n';
import { ui } from '@/lib/content/ui';

export const size = ogSize;
export const contentType = 'image/png';
export const alt = 'João Pedro Sanches — Software Engineer, Backend & Full Stack';

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function Image({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale = isLocale(raw) ? raw : defaultLocale;
  const t = ui[locale];
  return ogCard({ kicker: t.hero.specialty, title: 'João Pedro Sanches', subtitle: t.hero.intro });
}
