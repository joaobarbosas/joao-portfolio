'use client';

import Link from 'next/link';
import { useState } from 'react';
import type { Locale } from '@/lib/i18n';
import type { Project } from '@/lib/content/projects';
import { Arrow } from './arrow';
import { Pipeline } from './pipeline';

type Labels = { caseStudy: string; source: string; flow: string; hint: string };

/**
 * Index of secondary projects. Selecting one shows its flow diagram:
 * beside the list on desktop, inline (accordion) on smaller screens.
 */
export function ProjectExplorer({
  projects,
  locale,
  labels,
  offset,
}: {
  projects: Project[];
  locale: Locale;
  labels: Labels;
  /** Number of the first item (the featured project is 01). */
  offset: number;
}) {
  const [selected, setSelected] = useState(projects[0]?.slug);
  const current = projects.find((p) => p.slug === selected) ?? projects[0];

  return (
    <div className="grid lg:grid-cols-12 lg:gap-x-8">
      <div className="lg:col-span-5">
        <p className="label mb-4 hidden lg:block">{labels.hint}</p>
        <ol className="border-t border-rule">
          {projects.map((p, i) => {
            const isSel = p.slug === current.slug;
            return (
              <li key={p.slug} className="border-b border-rule">
                <button
                  type="button"
                  onClick={() => setSelected(p.slug)}
                  aria-expanded={isSel}
                  aria-controls={`panel-${p.slug} explorer-panel`}
                  className="group relative grid w-full gap-1.5 py-6 pr-2 pl-5 text-left"
                >
                  <span
                    aria-hidden="true"
                    className={`absolute top-6 bottom-6 left-0 w-0.5 origin-top bg-signal transition-transform duration-500 ease-out-soft ${
                      isSel ? 'scale-y-100' : 'scale-y-0'
                    }`}
                  />
                  <span className="label flex flex-wrap gap-x-3">
                    <span className={isSel ? 'text-signal' : undefined}>{String(i + offset).padStart(2, '0')}</span>
                    <span>{p.kind[locale]}</span>
                  </span>
                  <span
                    className={`flex items-baseline justify-between gap-4 font-serif text-[clamp(1.75rem,1.4rem+1.3vw,2.6rem)] leading-[1.05] tracking-[-0.02em] transition-colors ${
                      isSel ? 'text-ink' : 'text-ink-2 group-hover:text-ink'
                    }`}
                  >
                    {p.name}
                    <span
                      aria-hidden="true"
                      className={`font-sans text-base transition-transform duration-300 lg:hidden ${isSel ? 'rotate-90' : ''}`}
                    >
                      →
                    </span>
                  </span>
                  <span className="max-w-[52ch] text-[0.9375rem] leading-relaxed text-ink-2">{p.tagline[locale]}</span>
                </button>

                {isSel && (
                  <div id={`panel-${p.slug}`} className="pb-8 pl-5 lg:hidden">
                    <Panel project={p} locale={locale} labels={labels} />
                  </div>
                )}
              </li>
            );
          })}
        </ol>
      </div>

      <div className="hidden lg:col-span-6 lg:col-start-7 lg:block">
        <div id="explorer-panel" className="sticky top-24">
          <Panel key={current.slug} project={current} locale={locale} labels={labels} />
        </div>
      </div>
    </div>
  );
}

function Panel({ project, locale, labels }: { project: Project; locale: Locale; labels: Labels }) {
  return (
    <div>
      <Pipeline stages={project.flow} locale={locale} caption={`${labels.flow} — ${project.name}`} detail="compact" play />
      <dl className="mt-8 border-t border-rule sm:grid sm:grid-cols-3 sm:gap-x-4 sm:pt-4">
        {project.facts.map((f) => (
          <div key={f.label.en} className="flex items-baseline justify-between gap-4 border-b border-rule py-2.5 sm:block sm:border-0 sm:py-0">
            <dt className="label">{f.label[locale]}</dt>
            <dd className="text-right text-sm leading-snug sm:mt-1 sm:text-left">{f.value[locale]}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-3 font-mono text-xs text-ink-3">{project.stack.join(' · ')}</p>
      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
        <Link href={`/${locale}/projects/${project.slug}`} className="btn btn-solid">
          {labels.caseStudy}
          <span className="sr-only">: {project.name}</span> <Arrow />
        </Link>
        <a href={project.repo} target="_blank" rel="noopener noreferrer" className="link inline-flex min-h-11 items-center gap-1.5 text-[0.9375rem]">
          {labels.source}
          <span className="sr-only">: {project.name} (GitHub)</span> <Arrow dir="up-right" />
        </a>
      </div>
    </div>
  );
}
