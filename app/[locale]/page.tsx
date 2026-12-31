import Link from 'next/link';
import type { CSSProperties } from 'react';
import { notFound } from 'next/navigation';
import { Arrow } from '@/components/arrow';
import { BankPortals } from '@/components/bank-portals';
import { CodeExcerpt } from '@/components/code-excerpt';
import { CopyEmail } from '@/components/copy-email';
import { LocalTime } from '@/components/local-time';
import { Pipeline } from '@/components/pipeline';
import { ProjectExplorer } from '@/components/project-explorer';
import { SectionHead } from '@/components/section-head';
import { experience, formatMonth } from '@/lib/content/experience';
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
    jobTitle: 'Full Stack Developer',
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
  return (
    <section aria-labelledby="hero-title" className="shell pt-10 pb-16 sm:pt-14 lg:pt-20 lg:pb-28">
      <div className="grid gap-y-12 lg:grid-cols-12 lg:items-center lg:gap-x-12">
        <div className="lg:col-span-7">
          <h1 id="hero-title" className="rise text-[clamp(2.6rem,1.5rem+4.2vw,5rem)] leading-[0.98] font-semibold tracking-[-0.045em]" style={d(0)}>
            João Pedro Sanches
          </h1>
          <p className="rise mt-5 max-w-[26ch] text-[clamp(1.35rem,1.1rem+1.1vw,2rem)] leading-[1.2] tracking-[-0.02em] text-signal" style={d(1)}>
            {t.specialty}
          </p>
          <div className="rise mt-7 max-w-[58ch] space-y-4 text-[1.0625rem] leading-relaxed text-ink-2 sm:text-[1.125rem]" style={d(2)}>
            {t.intro.split('\n\n').map((para) => (
              <p key={para.slice(0, 24)}>{para}</p>
            ))}
          </div>

          <div className="rise mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap" style={d(3)}>
            <a href="#work" className="btn btn-solid btn-lg max-sm:justify-between">
              {t.ctaWork} <Arrow dir="down" />
            </a>
            {resume && (
              <a href={resume} {...ext} className="btn btn-line btn-lg max-sm:justify-between">
                {ui[locale].resumeButton} <Arrow dir="up-right" />
              </a>
            )}
          </div>
          <p className="rise mt-6 flex flex-wrap items-center gap-x-6" style={d(3)}>
            <a href={site.github} {...ext} className="link inline-flex min-h-11 items-center">
              GitHub
            </a>
            <a href={site.linkedin} {...ext} className="link inline-flex min-h-11 items-center">
              LinkedIn
            </a>
            <span className="label">
              {t.location}, <LocalTime locale={locale} /> {t.localTime}
            </span>
          </p>
        </div>
        <div className="rise lg:col-span-5" style={d(2)}>
          <BankPortals alt={t.bots.alt} title={t.bots.title} body={t.bots.body} />
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Experience ───────────────────────── */
function Experience({ locale }: { locale: Locale }) {
  const t = ui[locale].experience;
  return (
    <section id="experience" aria-labelledby="exp-title" className="shell rule-top py-16 sm:py-20 lg:py-24">
      <SectionHead id="exp-title" title={t.title} />
      <ol className="mt-10 lg:mt-14">
        {experience.map((e) => (
          <li key={e.id} className="grid gap-y-4 border-t border-rule py-8 lg:grid-cols-12 lg:gap-x-12 lg:py-10" data-reveal>
            <div className="lg:col-span-4">
              <h3 className="text-[1.625rem] leading-tight font-semibold tracking-[-0.025em]">{e.company}</h3>
              <p className="mt-1.5">{e.role[locale]}</p>
              <p className="label mt-1 tabular-nums">
                <time dateTime={e.start}>{formatMonth(e.start, locale)}</time> {t.to}{' '}
                {e.end ? <time dateTime={e.end}>{formatMonth(e.end, locale)}</time> : t.present}
              </p>
            </div>
            <div className="max-w-[68ch] lg:col-span-8">
              <div className="space-y-3 text-ink-2">
                {e.summary[locale].split('\n\n').map((para) => (
                  <p key={para.slice(0, 24)}>{para}</p>
                ))}
              </div>
              <p className="label mt-4">{e.stack.join(', ')}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

/* ───────────────────────── Work ───────────────────────── */
function Work({ locale }: { locale: Locale }) {
  const t = ui[locale].work;
  const [featured, ...others] = projects;
  const order = ['thoughts-manager', 'surfhouseweb'];
  const rest = others.filter((p) => order.includes(p.slug)).sort((a, b) => order.indexOf(a.slug) - order.indexOf(b.slug));
  const caseHref = `/${locale}/projects/${featured.slug}`;

  return (
    <section id="work" aria-labelledby="work-title" className="shell rule-top py-16 sm:py-20 lg:py-28">
      <SectionHead id="work-title" title={t.title} intro={t.intro} />

      {/* Product in production: the strongest proof, shown first. */}
      <article aria-labelledby="product-title" className="mt-12 border-t border-ink pt-8 lg:mt-16 lg:pt-10">
        <p className="label flex flex-wrap gap-x-3" data-reveal>
          <span className="text-signal">{t.production}</span>
          <span>{product.kind[locale]}</span>
        </p>
        <div className="mt-6 grid gap-10 lg:grid-cols-12 lg:gap-x-8">
          <div className="lg:col-span-5" data-reveal>
            <h3 id="product-title" className="text-[clamp(2.25rem,1.6rem+2.4vw,3.75rem)] leading-none font-semibold tracking-[-0.04em]">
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
          <span className="text-signal">{t.featured}</span>
          <span>{featured.kind[locale]}</span>
        </p>
        <div className="mt-6 grid gap-10 lg:grid-cols-12 lg:gap-x-8">
          <div className="lg:col-span-5" data-reveal>
            <h3 id="featured-title" className="text-[clamp(2.25rem,1.6rem+2.4vw,3.75rem)] leading-none font-semibold tracking-[-0.04em]">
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
          labels={{ caseStudy: t.caseStudy, source: t.source, flow: t.flow, hint: t.moreHint }}
        />
      </div>

      <div className="mt-16 grid gap-y-4 border-t border-rule pt-8 lg:grid-cols-12 lg:gap-x-8" data-reveal>
        <p className="label lg:col-span-3 lg:pt-1.5">{t.alsoTitle}</p>
        <ul className="space-y-5 lg:col-span-9">
          {moreRepos.map((r) => (
            <li key={r.repo} className="grid gap-1.5 md:grid-cols-9 md:gap-x-8">
              <a href={r.repo} {...ext} className="link inline-flex items-center gap-1.5 self-start font-sans text-xl md:col-span-3">
                {r.name} <Arrow dir="up-right" className="text-sm" />
              </a>
              <p className="text-[0.9375rem] text-ink-2 md:col-span-6">
                {r.summary[locale]} <span className="text-ink-3">{r.stack.join(', ')}</span>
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

/* ───────────────────────── About ───────────────────────── */
function About({ locale }: { locale: Locale }) {
  const t = ui[locale].about;
  return (
    <section id="about" aria-labelledby="about-title" className="shell rule-top py-16 sm:py-20 lg:py-28">
      <SectionHead id="about-title" title={t.title} />
      <div className="mt-8 grid gap-y-12 lg:mt-10 lg:grid-cols-12 lg:gap-x-8">
        <div className="max-w-[62ch] space-y-5 text-[1.0625rem] leading-relaxed text-ink-2 lg:col-span-7" data-reveal>
          {t.body.split('\n\n').map((para) => (
            <p key={para.slice(0, 24)}>{para}</p>
          ))}
        </div>
        <div className="lg:col-span-12" data-reveal>
          <p className="label mb-3">{t.toolkitTitle}</p>
          <dl className="border-t border-ink">
            {toolkit.map((row) => (
              <div key={row.area.en} className="grid gap-1 border-b border-rule py-3 sm:grid-cols-9 sm:gap-x-8">
                <dt className="label pt-0.5 sm:col-span-3">{row.area[locale]}</dt>
                <dd className="sm:col-span-6">
                  {row.items.join(' · ')}
                  {row.learning && <span className="text-ink-3"> ({t.learning})</span>}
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

/* ───────────────────────── Contact ───────────────────────── */
function Contact({ locale, resume }: { locale: Locale; resume: string | null }) {
  const t = ui[locale].contact;
  const row = 'grid gap-x-8 gap-y-1 border-b border-rule py-4 sm:grid-cols-[9rem_1fr] sm:items-center';
  const big = 'link inline-flex min-h-11 items-center gap-2 text-[clamp(1.05rem,0.9rem+0.6vw,1.35rem)]';

  return (
    <section id="contact" aria-labelledby="contact-title" className="border-t border-ink bg-paper-2">
      <div className="shell grid gap-y-6 py-16 sm:py-20 lg:grid-cols-12 lg:gap-x-8 lg:py-28">
        <div className="lg:col-span-9" data-reveal>
          <h2 id="contact-title" className="text-title font-semibold tracking-[-0.025em]">
            {t.title}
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
