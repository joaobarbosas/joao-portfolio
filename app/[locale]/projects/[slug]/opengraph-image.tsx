import { ogCard, ogSize } from '@/lib/og';
import { isLocale, defaultLocale, locales } from '@/lib/i18n';
import { getProject, projects } from '@/lib/content/projects';

export const size = ogSize;
export const contentType = 'image/png';
export const alt = 'João Pedro Sanches';

export function generateStaticParams() {
  return locales.flatMap((locale) => projects.map((p) => ({ locale, slug: p.slug })));
}

export default async function Image({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale: raw, slug } = await params;
  const locale = isLocale(raw) ? raw : defaultLocale;
  const project = getProject(slug) ?? projects[0];
  return ogCard({
    kicker: 'João Pedro Sanches',
    title: project.name,
    subtitle: project.summary[locale],
  });
}
