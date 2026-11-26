import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { ReactNode } from 'react';
import { Arrow } from '@/components/arrow';
import { CodeExcerpt } from '@/components/code-excerpt';
import { Pipeline } from '@/components/pipeline';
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
  const title = `${project.name} — ${ui[locale].project.caseStudy}`;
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
  const index = projects.indexOf(project);
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  const n = String(index + 1).padStart(2, '0');

  return (
    <article className="pb-8">
      <header className="shell pt-8 sm:pt-12 lg:pt-16">
        <nav aria-label="Breadcrumb" className="label">
          <ol className="flex flex-wrap items-center gap-x-2">
            <li>
              <Link href={`/${locale}#work`} className="link inline-flex min-h-11 items-center gap-1.5">
                <Arrow dir="left" /> {t.breadcrumb}
              </Link>
            </li>
            <li aria-hidden="true" className="text-rule-strong">
              /
            </li>
            <li aria-current="page" className="text-ink">
              {project.name}
            </li>
          </ol>
        </nav>

        <p className="rise label mt-10 flex flex-wrap gap-x-3 sm:mt-16">
          <span className="text-signal">
            {t.caseStudy} {n}
          </span>
          <span>{project.kind[locale]}</span>
        </p>
        <h1 className="rise mt-5 font-serif text-case font-normal tracking-[-0.035em]" style={{ '--d': 1 } as React.CSSProperties}>
          {project.name}
        </h1>

        <div className="mt-10 grid gap-10 border-t border-rule pt-10 lg:mt-14 lg:grid-cols-12 lg:gap-x-8">
          <p className="rise max-w-[36ch] font-serif text-statement lg:col-span-7" style={{ '--d': 2 } as React.CSSProperties}>
            {project.summary[locale]}
          </p>
          <dl className="rise space-y-5 text-[0.9375rem] lg:col-span-4 lg:col-start-9" style={{ '--d': 3 } as React.CSSProperties}>
            <Meta label={t.type}>{project.kind[locale]}</Meta>
            <Meta label={t.scope}>{project.scope[locale]}</Meta>
            <Meta label={t.stack}>
              <span className="font-mono text-[0.8125rem]">{project.stack.join(' · ')}</span>
            </Meta>
            <Meta label={t.links}>
              <span className="flex flex-wrap gap-x-5">
                <a href={project.repo} target="_blank" rel="noopener noreferrer" className="link inline-flex min-h-11 items-center gap-1.5">
                  GitHub <Arrow dir="up-right" />
                </a>
                {project.demo ? (
                  <a href={project.demo} target="_blank" rel="noopener noreferrer" className="link inline-flex min-h-11 items-center gap-1.5">
                    Demo <Arrow dir="up-right" />
                  </a>
                ) : (
                  <span className="inline-flex min-h-11 items-center text-ink-3">{t.noDemo}</span>
                )}
              </span>
            </Meta>
          </dl>
        </div>
      </header>

      <div className="shell mt-14 lg:mt-20">
        <div className="border-y border-ink py-10 lg:py-14">
          <Pipeline stages={project.flow} locale={locale} caption={t.architecture} orient="auto" />
        </div>
      </div>

      <div className="shell">
        <Block index="01" label={`${t.context} / ${t.problem}`}>
          <div className="grid gap-10 md:grid-cols-2 md:gap-x-8">
            <div>
              <h2 className="font-serif text-2xl font-normal">{t.context}</h2>
              <p className="mt-3 text-ink-2">{project.context[locale]}</p>
            </div>
            <div>
              <h2 className="font-serif text-2xl font-normal">{t.problem}</h2>
              <p className="mt-3 text-ink-2">{project.problem[locale]}</p>
            </div>
          </div>
        </Block>

        <Block index="02" label={t.fromCode}>
          <h2 className="sr-only">{t.fromCode}</h2>
          <div className="max-w-[56rem]">
            <CodeExcerpt artifact={project.artifact} locale={locale} label={t.fromCode} />
          </div>
        </Block>

        <Block index="03" label={t.modules}>
          <h2 className="sr-only">{t.modules}</h2>
          <dl className="border-t border-rule">
            {project.modules.map((m) => (
              <div key={m.path} className="grid gap-1 border-b border-rule py-3.5 sm:grid-cols-9 sm:gap-x-8">
                <dt className="font-mono text-[0.8125rem] break-all text-ink sm:col-span-4">{m.path}</dt>
                <dd className="text-[0.9375rem] text-ink-2 sm:col-span-5">{m.role[locale]}</dd>
              </div>
            ))}
          </dl>
        </Block>

        <Block index="04" label={t.decisions}>
          <h2 className="sr-only">{t.decisions}</h2>
          <ol className="space-y-10">
            {project.decisions.map((dcs, i) => (
              <li key={dcs.title.en} className="grid gap-3 sm:grid-cols-[3rem_1fr]" data-reveal>
                <span className="font-mono text-xs leading-8 text-signal">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h3 className="font-serif text-[clamp(1.4rem,1.2rem+0.8vw,1.9rem)] leading-tight font-normal tracking-[-0.01em]">
                    {dcs.title[locale]}
                  </h3>
                  <p className="mt-2 max-w-[64ch] text-ink-2">{dcs.body[locale]}</p>
                </div>
              </li>
            ))}
          </ol>
        </Block>

        <Block index="05" label={t.quality}>
          <h2 className="sr-only">{t.quality}</h2>
          <List items={project.quality[locale]} marker="✓" markerClass="text-signal" />
        </Block>

        <Block index="06" label={t.limitations}>
          <h2 className="sr-only">{t.limitations}</h2>
          <List items={project.limitations[locale]} marker="—" />
          {project.next && (
            <div className="mt-10">
              <h3 className="label">{t.next}</h3>
              <List items={project.next[locale]} marker="→" className="mt-3" />
            </div>
          )}
          <p className="label mt-10 normal-case tracking-normal">
            {t.verify}{' '}
            <a href={project.repo} target="_blank" rel="noopener noreferrer" className="link text-ink">
              {project.repo.replace('https://', '')}
            </a>
          </p>
        </Block>
      </div>

      <nav aria-label="Projects" className="shell mt-10">
        <div className="grid border-t border-ink sm:grid-cols-2">
          <PagerLink href={`/${locale}/projects/${prev.slug}`} label={t.previous} name={prev.name} dir="left" />
          <PagerLink href={`/${locale}/projects/${next.slug}`} label={t.nextProject} name={next.name} dir="right" />
        </div>
      </nav>
    </article>
  );
}

function Meta({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="border-b border-rule pb-4">
      <dt className="label">{label}</dt>
      <dd className="mt-1.5">{children}</dd>
    </div>
  );
}

function Block({ index, label, children }: { index: string; label: string; children: ReactNode }) {
  return (
    <section className="grid gap-y-6 border-b border-rule py-12 lg:grid-cols-12 lg:gap-x-8 lg:py-16">
      <p className="label lg:col-span-3" data-reveal>
        <span className="text-signal">§ {index}</span>
        <span className="mx-2 text-rule-strong" aria-hidden="true">
          /
        </span>
        {label}
      </p>
      <div className="lg:col-span-9" data-reveal>
        {children}
      </div>
    </section>
  );
}

function List({ items, marker, markerClass = 'text-ink-3', className = '' }: { items: string[]; marker: string; markerClass?: string; className?: string }) {
  return (
    <ul className={`max-w-[70ch] space-y-3 ${className}`}>
      {items.map((x) => (
        <li key={x} className="grid grid-cols-[1.75rem_1fr]">
          <span aria-hidden="true" className={markerClass}>
            {marker}
          </span>
          <span>{x}</span>
        </li>
      ))}
    </ul>
  );
}

function PagerLink({ href, label, name, dir }: { href: string; label: string; name: string; dir: 'left' | 'right' }) {
  return (
    <Link
      href={href}
      className={`group flex flex-col gap-2 border-b border-rule py-8 sm:border-b-0 ${dir === 'right' ? 'sm:items-end sm:border-l sm:pl-8 sm:text-right' : 'sm:pr-8'}`}
    >
      <span className="label inline-flex items-center gap-2">
        {dir === 'left' && <Arrow dir="left" />}
        {label}
        {dir === 'right' && <Arrow />}
      </span>
      <span className="font-serif text-3xl tracking-[-0.02em] transition-colors group-hover:text-signal sm:text-4xl">{name}</span>
    </Link>
  );
}


