import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CodeExcerpt } from '@/components/code-excerpt';
import { getProject, projects } from '@/lib/content/projects';
import { ui } from '@/lib/content/ui';
import { isLocale, locales } from '@/lib/i18n';
import { alternates, ogBase } from '@/lib/seo';

type Params = Promise<{ locale: string; slug: string }>;

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((locale) => projects.map((p) => ({ locale, slug: p.slug })));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale, slug } = await params;
  const project = getProject(slug);
  if (!isLocale(locale) || !project) return {};
  const title = project.name;
  return {
    title,
    description: project.summary[locale],
    alternates: alternates(locale, `/projects/${slug}`),
    openGraph: { ...ogBase(locale), type: 'article', title, description: project.summary[locale] },
    twitter: { title, description: project.summary[locale] },
  };
}

export default async function ProjectPage({ params }: { params: Params }) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const project = getProject(slug);
  if (!project) notFound();

  const t = ui[locale].project;
  const others = projects.filter((p) => p.slug !== project.slug);

  return (
    <article className="page">
      <h1>{project.name}</h1>
      <p>{project.summary[locale]}</p>
      <p>
        {project.stack.join(', ')}. <a href={project.repo}>{project.repo.replace('https://', '')}</a>
      </p>

      <h2>{t.context}</h2>
      <p>{project.context[locale]}</p>
      <p>{project.problem[locale]}</p>

      <h2>{t.architecture}</h2>
      <ol>
        {project.flow.map((s, i) => (
          <li key={i}>
            {s.label[locale]}: {s.tech}
            {s.note && `. ${s.note[locale]}`}
          </li>
        ))}
      </ol>

      <h2>{t.fromCode}</h2>
      <CodeExcerpt artifact={project.artifact} locale={locale} />

      <h2>{t.decisions}</h2>
      {project.decisions.map((d) => (
        <div key={d.title.en}>
          <h3>{d.title[locale]}</h3>
          <p>{d.body[locale]}</p>
        </div>
      ))}

      <h2>{t.quality}</h2>
      <List items={project.quality[locale]} />

      <h2>{t.limitations}</h2>
      <List items={project.limitations[locale]} />

      <h2>{t.others}</h2>
      <ul>
        {others.map((o) => (
          <li key={o.slug}>
            <Link href={`/${locale}/projects/${o.slug}`}>{o.name}</Link>
          </li>
        ))}
      </ul>
    </article>
  );
}

function List({ items }: { items: string[] }) {
  return (
    <ul>
      {items.map((x) => (
        <li key={x}>{x}</li>
      ))}
    </ul>
  );
}
