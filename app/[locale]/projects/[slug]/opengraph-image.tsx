import { ogCard, ogSize } from '@/lib/og';
import { isLocale, defaultLocale, locales } from '@/lib/i18n';
import { getProject, projects } from '@/lib/content/projects';
import { ui } from '@/lib/content/ui';

export const size = ogSize;
export const contentType = 'image/png';
export const alt = 'Case study — João Pedro Sanches';

export function generateStaticParams() {
  return locales.flatMap((locale) => projects.map((p) => ({ locale, slug: p.slug })));
}

export default async function Image({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale: raw, slug } = await params;
  const locale = isLocale(raw) ? raw : defaultLocale;
  const project = getProject(slug) ?? projects[0];
  return ogCard({
    kicker: `${ui[locale].project.caseStudy} · ${project.kind[locale]} · João Pedro Sanches`,
    title: project.name,
    subtitle: project.summary[locale],
  });
}
