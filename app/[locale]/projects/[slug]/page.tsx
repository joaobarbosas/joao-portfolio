import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { BridgeDrawing } from '@/components/bridge-svg';
import { Icon } from '@/components/icon';
import { home } from '@/lib/content/home';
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
  const at = projects.indexOf(project);
  const prev = projects[(at - 1 + projects.length) % projects.length];
  const next = projects[(at + 1) % projects.length];

  return (
    <article className="case" id="content" tabIndex={-1}>
      <header className="wrap case-head">
        <Link className="back" href={`/${locale}#projects`}>
          <Icon name="left" /> {t.all}
        </Link>
        <h1>{project.name}</h1>
        <p className="lead">{project.summary[locale]}</p>
        <dl>
          <div>
            <dt>{t.type}</dt>
            <dd>{project.kind[locale]}</dd>
          </div>
          <div>
            <dt>{t.stack}</dt>
            <dd>{project.stack.join(', ')}</dd>
          </div>
          <div>
            <dt>{t.source}</dt>
            <dd>
              <a href={project.repo}>
                {project.repo.replace('https://', '')} <Icon name="external" />
              </a>
            </dd>
          </div>
        </dl>
      </header>

      <div className="wrap">
        <Block title={t.context}>
          <p>{project.context[locale]}</p>
          <p>{project.problem[locale]}</p>
        </Block>

        <section className="case-wide">
          <h2>{t.architecture}</h2>
          <ol className="flow" role="list" style={{ '--steps': project.flow.length } as React.CSSProperties}>
            {project.flow.map((s, i) => (
              <li key={i}>
                <strong>{s.label[locale]}</strong>
                <span>{typeof s.tech === 'string' ? s.tech : s.tech[locale]}</span>
                {s.note && <small>{s.note[locale]}</small>}
              </li>
            ))}
          </ol>
        </section>

        <section className="case-wide">
          <h2>{t.fromCode}</h2>
          <CodeExcerpt artifact={project.artifact} locale={locale} />
        </section>

        <Block title={t.decisions}>
          {project.decisions.map((d) => (
            <div key={d.title.en} className="decision">
              <h3>{d.title[locale]}</h3>
              <p>{d.body[locale]}</p>
            </div>
          ))}
        </Block>

        <Block title={t.quality}>
          <List items={project.quality[locale]} />
        </Block>

        <Block title={t.limitations}>
          <List items={project.limitations[locale]} />
        </Block>
      </div>

      <footer className="closing">
        <nav className="wrap" aria-label={home[locale].projects.title}>
          <Link href={`/${locale}/projects/${prev.slug}`}>
            <small>{t.previous}</small>
            <span>
              <Icon name="left" />
              {prev.name}
            </span>
          </Link>
          <Link href={`/${locale}/projects/${next.slug}`}>
            <small>{t.next}</small>
            <span>
              {next.name}
              <Icon name="right" />
            </span>
          </Link>
        </nav>
        <BridgeDrawing className="iron" />
      </footer>
    </article>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="facts">
      <h2>{title}</h2>
      <div className="body-text">{children}</div>
    </section>
  );
}

function List({ items }: { items: string[] }) {
  return (
    <ul role="list">
      {items.map((x) => (
        <li key={x}>{x}</li>
      ))}
    </ul>
  );
}
