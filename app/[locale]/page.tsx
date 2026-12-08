import Link from 'next/link';
import type { CSSProperties } from 'react';
import { notFound } from 'next/navigation';
import { Arrow } from '@/components/arrow';
import { CodeExcerpt } from '@/components/code-excerpt';
import { CopyEmail } from '@/components/copy-email';
import { LocalTime } from '@/components/local-time';
import { Pipeline } from '@/components/pipeline';
import { ProjectExplorer } from '@/components/project-explorer';
import { SectionHead } from '@/components/section-head';
import { experience, focusAreas, formatMonth } from '@/lib/content/experience';
import { product } from '@/lib/content/product';
import { moreRepos, projects } from '@/lib/content/projects';
import { coreStack, toolkit, ui } from '@/lib/content/ui';
import { isLocale, type Locale } from '@/lib/i18n';
import { getResume } from '@/lib/resume';
import { site, siteUrl } from '@/lib/site';

const d = (n: number) => ({ '--d': n }) as CSSProperties;
const ext = { target: '_blank', rel: 'noopener noreferrer' } as const;

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = ui[locale];
  const resume = getResume(locale);

  const personLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: site.name,
    jobTitle: 'Full Stack Software Engineer',
    description: t.meta.description,
    url: `${siteUrl()}/${locale}`,
    email: `mailto:${site.email}`,
    sameAs: [site.github, site.linkedin],
    knowsAbout: coreStack,
    address: { '@type': 'PostalAddress', addressCountry: 'BR' },
    alumniOf: { '@type': 'CollegeOrUniversity', name: 'UNISUL' },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }} />
      <Hero locale={locale} resume={resume} />
      <Experience locale={locale} />
      <Work locale={locale} />
      <About locale={locale} />
      <Contact locale={locale} resume={resume} />
    </>
  );
}

/* ───────────────────────── Hero ───────────────────────── */
function Hero({ locale, resume }: { locale: Locale; resume: string | null }) {
  const t = ui[locale].hero;
  const sheet: [string, string][] = [
    [t.sheet.current, t.sheet.currentValue],
    [t.sheet.previously, t.sheet.previouslyValue],
    [t.sheet.built, t.sheet.builtValue],
    [t.sheet.focus, t.sheet.focusValue],
  ];

  return (
    <section aria-labelledby="hero-title" className="shell pt-8 pb-16 sm:pt-12 lg:pt-14 lg:pb-24">
      <p className="rise label flex flex-wrap gap-x-2" style={d(0)}>
        <span className="text-ink">{t.role}</span>
        <span aria-hidden="true" className="max-sm:hidden">
          ·
        </span>
        <span>
          {t.location} · UTC−3 · <LocalTime locale={locale} /> <span className="max-sm:hidden">{t.localTime}</span>
        </span>
      </p>

      <div className="mt-8 grid gap-y-12 lg:mt-12 lg:grid-cols-12 lg:gap-x-8 xl:gap-x-12">
        <div className="lg:col-span-7">
          <h1 id="hero-title" className="rise font-serif font-normal tracking-[-0.03em]" style={d(1)}>
            <span className="block text-[clamp(2.6rem,1.2rem+4.6vw,5.5rem)] leading-[0.95]">João Pedro Sanches</span>
            <span className="sr-only"> — </span>
            <span className="mt-2 block text-[clamp(1.85rem,0.95rem+3.2vw,4rem)] leading-[1.02] text-signal italic">{t.specialty}</span>
          </h1>

          <p className="rise mt-7 max-w-[54ch] text-[1.0625rem] leading-relaxed text-ink-2 sm:text-[1.1875rem]" style={d(2)}>
            {t.intro}
          </p>
          <p className="rise mt-4 font-mono text-xs leading-relaxed text-ink-3" style={d(2)}>
            {coreStack.join(' · ')}
          </p>

          <div className="rise mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap" style={d(3)}>
            <a href="#work" className="btn btn-solid btn-lg max-sm:justify-between">
              {t.ctaWork} <Arrow dir="down" />
            </a>
            <a href="#contact" className="btn btn-line btn-lg max-sm:justify-between">
              {t.ctaContact} <Arrow />
            </a>
            {resume && (
              <a href={resume} {...ext} className="btn btn-line btn-lg max-sm:justify-between">
                {ui[locale].resumeButton} <Arrow dir="up-right" />
              </a>
            )}
          </div>
        </div>

        <aside aria-label={t.role} className="rise lg:col-span-5 lg:self-end" style={d(4)}>
          <div aria-hidden="true" className="relative h-px bg-ink">
            <div className="signal-line absolute inset-y-0 left-0 w-1/3 bg-signal">
              <span className="absolute -top-[5px] -right-[5px] size-[11px] rounded-full bg-signal" />
            </div>
          </div>
          <dl>
            {sheet.map(([k, v]) => (
              <div key={k} className="grid grid-cols-[6.5rem_1fr] gap-x-4 border-b border-rule py-3.5 sm:grid-cols-[8rem_1fr]">
                <dt className="label pt-0.5">{k}</dt>
                <dd className="text-[0.9375rem] leading-snug whitespace-pre-line">{v}</dd>
              </div>
            ))}
            <div className="grid grid-cols-[6.5rem_1fr] gap-x-4 border-b border-rule py-2 sm:grid-cols-[8rem_1fr]">
              <dt className="label pt-3">Links</dt>
              <dd className="flex flex-wrap gap-x-6">
                <a href={site.linkedin} {...ext} className="link inline-flex min-h-11 items-center gap-1.5 text-[0.9375rem]">
                  LinkedIn <Arrow dir="up-right" />
                </a>
                <a href={site.github} {...ext} className="link inline-flex min-h-11 items-center gap-1.5 text-[0.9375rem]">
                  GitHub <Arrow dir="up-right" />
                </a>
              </dd>
            </div>
          </dl>
        </aside>
      </div>
    </section>
  );
}

/* ───────────────────────── § 01 Experience ───────────────────────── */
function Experience({ locale }: { locale: Locale }) {
  const t = ui[locale].experience;
  return (
    <section id="experience" aria-labelledby="exp-title" className="shell rule-top py-16 sm:py-20 lg:py-28">
      <SectionHead id="exp-title" index="01" label={t.label} title={t.title} />
      <ol className="mt-12 border-t border-ink lg:mt-16">
        {experience.map((e) => (
          <li key={e.id} className="group grid gap-y-4 border-b border-rule py-9 lg:grid-cols-12 lg:gap-x-8 lg:py-11" data-reveal>
            <div className="label flex flex-wrap items-center gap-x-3 gap-y-2 lg:col-span-3 lg:flex-col lg:items-start lg:pt-2">
              <span className="text-ink tabular-nums">
                <time dateTime={e.start}>{formatMonth(e.start, locale)}</time> —{' '}
                {e.end ? <time dateTime={e.end}>{formatMonth(e.end, locale)}</time> : t.present}
              </span>
              {e.end === null && (
                <span className="inline-flex items-center gap-1.5 text-signal">
                  <span aria-hidden="true" className="size-1.5 rounded-full bg-signal" />
                  {t.current}
                </span>
              )}
            </div>
            <div className="lg:col-span-4">
              <h3 className="font-serif text-[clamp(2rem,1.5rem+1.6vw,3rem)] leading-none font-normal tracking-[-0.025em]">
                {e.company}
                {e.client && (
                  <span className="block text-[0.55em] leading-tight text-ink-3">
                    <span className="sr-only">— </span>
                    {e.client}
                  </span>
                )}
              </h3>
              <p className="mt-4 font-medium">{e.role[locale]}</p>
              <p className="label mt-1">{e.domain[locale]}</p>
            </div>
            <div className="lg:col-span-5 lg:pt-1">
              <p className="text-ink-2">{e.summary[locale]}</p>
              <p className="sr-only">{t.focus}:</p>
              <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-[0.9375rem]">
                {e.focus.map((f) => (
                  <li key={f} className="inline-flex items-center gap-2">
                    <span aria-hidden="true" className="size-1.5 bg-signal" />
                    {focusAreas[f][locale]}
                  </li>
                ))}
              </ul>
              <p className="mt-4 font-mono text-xs text-ink-3">{e.stack.join(' · ')}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

/* ───────────────────────── § 02 Work ───────────────────────── */
function Work({ locale }: { locale: Locale }) {
  const t = ui[locale].work;
  const [featured, ...others] = projects;
  const order = ['thoughts-manager', 'python-code-review-lab', 'surfhouseweb'];
  const rest = [...others].sort((a, b) => order.indexOf(a.slug) - order.indexOf(b.slug));
  const caseHref = `/${locale}/projects/${featured.slug}`;

  return (
    <section id="work" aria-labelledby="work-title" className="shell rule-top py-16 sm:py-20 lg:py-28">
      <SectionHead id="work-title" index="02" label={t.label} title={t.title} intro={t.intro} />

      {/* Product in production: the strongest proof, shown first. */}
      <article aria-labelledby="product-title" className="mt-12 border-t border-ink pt-8 lg:mt-16 lg:pt-10">
        <p className="label flex flex-wrap gap-x-3" data-reveal>
          <span className="text-signal">01 — {t.production}</span>
          <span>{product.kind[locale]}</span>
        </p>
        <div className="mt-6 grid gap-10 lg:grid-cols-12 lg:gap-x-8">
          <div className="lg:col-span-5" data-reveal>
            <h3 id="product-title" className="font-serif text-[clamp(2.75rem,1.6rem+4vw,5.5rem)] leading-[0.92] font-normal tracking-[-0.03em]">
              <a href={product.url} {...ext} className="transition-colors hover:text-signal">
                {product.name}
              </a>
            </h3>
            <p className="mt-6 max-w-[46ch] text-[1.0625rem] leading-relaxed text-ink-2">{product.tagline[locale]}</p>
            <dl className="mt-8 border-t border-rule sm:grid sm:grid-cols-3">
              {product.facts.map((f) => (
                <div key={f.label.en} className="flex items-baseline justify-between gap-4 border-b border-rule py-3 sm:block sm:border-b-0 sm:pr-3">
                  <dt className="label">{f.label[locale]}</dt>
                  <dd className="text-right text-sm leading-snug sm:mt-1.5 sm:text-left">{f.value[locale]}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a href={product.url} {...ext} className="btn btn-solid">
                {t.visit}
                <span className="sr-only">: {product.name}</span> <Arrow dir="up-right" />
              </a>
              <span className="label">{t.privateRepo}</span>
            </div>
          </div>
          <div className="min-w-0 lg:col-span-7" data-reveal style={d(1)}>
            <p className="label mb-4">{t.builtTitle}</p>
            <ul className="border-t border-ink">
              {product.built.map((b) => (
                <li key={b.en} className="flex gap-3 border-b border-rule py-3.5 text-[0.9375rem] leading-snug text-ink-2">
                  <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 bg-signal" />
                  {b[locale]}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t border-rule pt-8 lg:mt-14 lg:pt-10">
          <Pipeline stages={product.flow} locale={locale} caption={t.runsTitle} orient="auto" detail="compact" />
        </div>
      </article>

      {/* Featured project: larger, with real code beside it and the full flow below. */}
      <article aria-labelledby="featured-title" className="mt-20 border-t border-ink pt-8 lg:mt-28 lg:pt-10">
        <p className="label flex flex-wrap gap-x-3" data-reveal>
          <span className="text-signal">02 — {t.featured}</span>
          <span>{featured.kind[locale]}</span>
        </p>
        <div className="mt-6 grid gap-10 lg:grid-cols-12 lg:gap-x-8">
          <div className="lg:col-span-5" data-reveal>
            <h3 id="featured-title" className="font-serif text-[clamp(2.75rem,1.6rem+4vw,5.5rem)] leading-[0.92] font-normal tracking-[-0.03em]">
              <Link href={caseHref} className="transition-colors hover:text-signal">
                {featured.name}
              </Link>
            </h3>
            <p className="mt-6 max-w-[46ch] text-[1.0625rem] leading-relaxed text-ink-2">{featured.tagline[locale]}</p>
            <dl className="mt-8 border-t border-rule sm:grid sm:grid-cols-3">
              {featured.facts.map((f) => (
                <div key={f.label.en} className="flex items-baseline justify-between gap-4 border-b border-rule py-3 sm:block sm:border-b-0 sm:pr-3">
                  <dt className="label">{f.label[locale]}</dt>
                  <dd className="text-right text-sm leading-snug sm:mt-1.5 sm:text-left">{f.value[locale]}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link href={caseHref} className="btn btn-solid">
                {t.caseStudy}
                <span className="sr-only">: {featured.name}</span> <Arrow />
              </Link>
              <a href={featured.repo} {...ext} className="link inline-flex min-h-11 items-center gap-1.5 text-[0.9375rem]">
                {t.source}
                <span className="sr-only">: {featured.name} (GitHub)</span> <Arrow dir="up-right" />
              </a>
            </div>
          </div>
          <div className="min-w-0 lg:col-span-7" data-reveal style={d(1)}>
            <CodeExcerpt artifact={featured.artifact} locale={locale} label={t.fromCode} />
          </div>
        </div>
        <div className="mt-12 border-t border-rule pt-8 lg:mt-14 lg:pt-10">
          <Pipeline stages={featured.flow} locale={locale} caption={t.flow} orient="auto" detail="compact" />
        </div>
      </article>

      {/* Secondary projects: an index you can explore. */}
      <div className="mt-20 lg:mt-28">
        <p className="label mb-6 text-ink" data-reveal>
          {t.more}
        </p>
        <ProjectExplorer
          projects={rest}
          locale={locale}
          offset={3}
          labels={{ caseStudy: t.caseStudy, source: t.source, flow: t.flow, hint: t.moreHint }}
        />
      </div>

      <div className="mt-16 grid gap-y-4 border-t border-rule pt-8 lg:grid-cols-12 lg:gap-x-8" data-reveal>
        <p className="label lg:col-span-3 lg:pt-1.5">{t.alsoTitle}</p>
        <ul className="space-y-5 lg:col-span-9">
          {moreRepos.map((r) => (
            <li key={r.repo} className="grid gap-1.5 md:grid-cols-9 md:gap-x-8">
              <a href={r.repo} {...ext} className="link inline-flex items-center gap-1.5 self-start font-serif text-xl md:col-span-3">
                {r.name} <Arrow dir="up-right" className="text-sm" />
              </a>
              <p className="text-[0.9375rem] text-ink-2 md:col-span-6">
                {r.summary[locale]} <span className="font-mono text-xs text-ink-3">{r.stack.join(' · ')}</span>
              </p>
            </li>
          ))}
          <li>
            <a href={`${site.github}?tab=repositories`} {...ext} className="link inline-flex min-h-11 items-center gap-1.5 text-[0.9375rem]">
              {t.allRepos} <Arrow dir="up-right" />
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}

/* ───────────────────────── § 03 About ───────────────────────── */
function About({ locale }: { locale: Locale }) {
  const t = ui[locale].about;
  return (
    <section id="about" aria-labelledby="about-title" className="shell rule-top py-16 sm:py-20 lg:py-28">
      <SectionHead id="about-title" index="03" label={t.label} title={t.title} />
      <div className="mt-8 grid gap-y-12 lg:mt-10 lg:grid-cols-12 lg:gap-x-8">
        <div className="max-w-[62ch] space-y-5 text-[1.0625rem] leading-relaxed text-ink-2 lg:col-span-7 lg:col-start-4" data-reveal>
          {t.body.split('\n\n').map((para) => (
            <p key={para.slice(0, 24)}>{para}</p>
          ))}
        </div>
        <div className="lg:col-span-9 lg:col-start-4" data-reveal>
          <p className="label mb-3">{t.toolkitTitle}</p>
          <dl className="border-t border-ink">
            {toolkit.map((row) => (
              <div key={row.area.en} className="grid gap-1 border-b border-rule py-3 sm:grid-cols-9 sm:gap-x-8">
                <dt className="label pt-0.5 sm:col-span-3">{row.area[locale]}</dt>
                <dd className="sm:col-span-6">
                  {row.items.join(' · ')}
                  {row.learning && <span className="text-ink-3"> — {t.learning}</span>}
                </dd>
              </div>
            ))}
            <div className="grid gap-1 border-b border-rule py-3 sm:grid-cols-9 sm:gap-x-8">
              <dt className="label pt-0.5 sm:col-span-3">{t.education}</dt>
              <dd className="sm:col-span-6">{t.educationValue}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── § 04 Contact ───────────────────────── */
function Contact({ locale, resume }: { locale: Locale; resume: string | null }) {
  const t = ui[locale].contact;
  const row = 'grid gap-x-8 gap-y-1 border-b border-rule py-4 sm:grid-cols-[9rem_1fr] sm:items-center';
  const big = 'link inline-flex min-h-11 items-center gap-2 text-[clamp(1.05rem,0.9rem+0.6vw,1.35rem)]';

  return (
    <section id="contact" aria-labelledby="contact-title" className="border-t border-ink bg-paper-2">
      <div className="shell grid gap-y-6 py-16 sm:py-20 lg:grid-cols-12 lg:gap-x-8 lg:py-28">
        <p className="label pt-1 lg:col-span-3 lg:pt-4" data-reveal>
          <span className="text-signal">§ 04</span>
          <span className="mx-2 text-rule-strong" aria-hidden="true">
            /
          </span>
          {t.label}
        </p>
        <div className="lg:col-span-9" data-reveal>
          <h2 id="contact-title" className="max-w-[18ch] font-serif text-[clamp(2.25rem,1.2rem+4.2vw,5.5rem)] leading-none font-normal tracking-[-0.03em]">
            {t.title} <em className="text-signal">{t.titleEm}</em>
          </h2>
          <p className="mt-6 max-w-[56ch] text-ink-2">{t.body}</p>

          <dl className="mt-10 border-t border-ink">
            <div className={row}>
              <dt className="label">{t.email}</dt>
              <dd className="flex min-w-0 flex-wrap items-center gap-x-4 gap-y-2">
                <a href={`mailto:${site.email}`} className={`${big} min-w-0 font-mono break-all`}>
                  {site.email}
                </a>
                <CopyEmail email={site.email} label={t.copyLabel} copy={t.copy} copied={t.copied} />
              </dd>
            </div>
            <div className={row}>
              <dt className="label">LinkedIn</dt>
              <dd>
                <a href={site.linkedin} {...ext} className={big}>
                  in/joaopedrosanchess <Arrow dir="up-right" />
                </a>
              </dd>
            </div>
            <div className={row}>
              <dt className="label">GitHub</dt>
              <dd>
                <a href={site.github} {...ext} className={big}>
                  joaobarbosas <Arrow dir="up-right" />
                </a>
              </dd>
            </div>
            {resume && (
              <div className={row}>
                <dt className="label">{t.resume}</dt>
                <dd>
                  <a href={resume} {...ext} className={big}>
                    {t.resumeFile} <Arrow dir="up-right" />
                  </a>
                </dd>
              </div>
            )}
          </dl>
        </div>
      </div>
    </section>
  );
}
