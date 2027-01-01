import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { ReactNode } from 'react';
import { AutomationDemo } from '@/components/automation-demo';
import { BridgeDrawing } from '@/components/bridge-svg';
import { Icon } from '@/components/icon';
import { ApprovalSteps, OwnershipFix, RateCases } from '@/components/project-evidence';
import { Scene } from '@/components/scene';
import { Tabs } from '@/components/tabs';
import { LanguageLink } from '@/components/site-header';
import { home, type Project } from '@/lib/content/home';
import { ui } from '@/lib/content/ui';
import { isLocale, type Locale } from '@/lib/i18n';
import { getResume } from '@/lib/resume';
import { site, siteUrl } from '@/lib/site';

const evidence = { bankradar: RateCases, thoughts: OwnershipFix };

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = home[locale];
  const cv = getResume(locale);
  const [freedom, yourHome, ...others] = t.projects.items;

  const personLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: site.name,
    jobTitle: 'Java Software Engineer',
    description: ui[locale].meta.description,
    url: `${siteUrl()}/${locale}`,
    image: `${siteUrl()}${site.photo}`,
    email: `mailto:${site.email}`,
    sameAs: [site.github, site.linkedin],
    knowsAbout: ['Java', 'Spring Boot', 'C#', '.NET', 'Node.js', 'TypeScript', 'React', 'Next.js', 'SQL'],
    address: { '@type': 'PostalAddress', addressLocality: 'Florianópolis', addressCountry: 'BR' },
    alumniOf: { '@type': 'CollegeOrUniversity', name: 'UNISUL' },
  };

  return (
    <>
      <noscript>
        <style>{'[role=tabpanel][hidden]{display:block!important}'}</style>
      </noscript>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }} />

      <div className="hero">
        <div className="wrap hero-bar">
          <LanguageLink locale={locale} />
        </div>
        <div className="wrap hero-main">
          <Image
            className="portrait"
            src={site.photo}
            alt={site.name}
            width={440}
            height={440}
            sizes="(max-width: 48rem) 88px, 216px"
            preload
          />
          <div>
            <h1>{site.name}</h1>
            <p className="role">{t.role}</p>
            <p className="proof">{t.proof}</p>
            <p className="place">{t.place}</p>
          </div>
          <ul className="actions" role="list">
            {cv && (
              <li>
                <a className="button" href={cv}>
                  {t.resume} <Icon name="download" />
                </a>
              </li>
            )}
            <li>
              <a href={site.linkedin}>
                LinkedIn <Icon name="external" />
              </a>
            </li>
            <li>
              <a href={site.github}>
                GitHub <Icon name="external" />
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`}>
                {t.contact.email} <Icon name="mail" />
              </a>
            </li>
          </ul>
        </div>
        <Scene locale={locale} />
      </div>

      <Tabs
        label={t.navLabel}
        tabs={[
          { id: 'about', label: t.nav.about },
          { id: 'experience', label: t.nav.experience },
          { id: 'projects', label: t.nav.projects },
          { id: 'skills', label: t.nav.skills },
        ]}
      >
        <section className="about">
          <h2>{t.about.title}</h2>
          {t.about.text.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <h3>{t.about.path}</h3>
          <ol className="path" role="list">
            {t.experience.jobs.map((j) => (
              <li key={j.when}>
                <strong>{j.company}</strong>
                <span>{j.role}</span>
                <small>{j.when}</small>
              </li>
            ))}
          </ol>
          <NextTab to="experience" label={t.next.experience} />
        </section>

        <section>
          <h2>{t.experience.title}</h2>
          {t.experience.jobs.map((j) => (
            <article key={j.when} className="job">
              <p className="when">{j.when}</p>
              <div className="body-text">
                <h3>{j.company}</h3>
                <p className="job-role">{j.role}</p>
                <p>{j.about}</p>
                <h4>{t.experience.done}</h4>
                <dl className="done">
                  {j.bullets.map(([what, how]) => (
                    <div key={what}>
                      <dt>{what}</dt>
                      <dd>{how}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <Stack label={t.experience.stack} items={j.stack} />
              {j.demo && <AutomationDemo locale={locale} />}
            </article>
          ))}
          <NextTab to="projects" label={t.next.projects} />
        </section>

        <section>
          <h2>{t.projects.title}</h2>
          <Featured project={freedom} locale={locale}>
            <figure>
              <Image
                src="/img/freedom-ai-inicio.webp"
                alt={t.projects.freedomShot}
                width={1429}
                height={843}
                sizes="(max-width: 60rem) 92vw, 690px"
              />
              <figcaption className="credit">
                {t.projects.photo} <a href="https://commons.wikimedia.org/wiki/File:Praia_da_Marinha-Algarve-Portugal.jpg">Tobi 87</a>,{' '}
                <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>
              </figcaption>
            </figure>
            <ApprovalSteps locale={locale} />
          </Featured>
          <Featured project={yourHome} locale={locale}>
            <Image
              src="/img/your-home-inicio.webp"
              alt={t.projects.shots[0]}
              width={1389}
              height={776}
              sizes="(max-width: 60rem) 92vw, 690px"
            />
            <Image
              src="/img/your-home-busca.webp"
              alt={t.projects.shots[1]}
              width={1198}
              height={748}
              sizes="(max-width: 60rem) 92vw, 640px"
            />
          </Featured>
          <div className="pair">
            {others.map((p) => {
              const Evidence = p.evidence && evidence[p.evidence];
              return (
                <article key={p.name}>
                  <h3>
                    {p.name} <span>{p.year}</span>
                  </h3>
                  {Evidence && <Evidence locale={locale} />}
                  <p>{p.text}</p>
                  <Stack label={t.experience.stack} items={p.stack} />
                  <ProjectLinks project={p} locale={locale} />
                </article>
              );
            })}
          </div>
          <NextTab to="skills" label={t.next.skills} />
        </section>

        <section>
          <h2>{t.skills.title}</h2>
          <SkillList title={t.skills.technical} rows={t.skills.rows} />
          <SkillList title={t.skills.personal} rows={t.skills.traits} />
          <SkillList title={t.education.title} rows={t.education.rows} />
        </section>
      </Tabs>

      <div className="wrap">
        <section id="contact" className="facts">
          <h2>{t.contact.title}</h2>
          <div className="contact">
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <a href={site.linkedin}>{site.linkedin.replace(/https:\/\/(www\.)?|\/$/g, '')}</a>
            <a href={site.github}>{site.github.replace('https://', '')}</a>
          </div>
        </section>
      </div>
      <footer className="closing">
        <BridgeDrawing className="iron" />
      </footer>
    </>
  );
}

/** A main project: what it is and what it does, then its screens or evidence. */
function Featured({ project, locale, children }: { project: Project; locale: Locale; children: ReactNode }) {
  return (
    <article className="featured">
      <div className="featured-text">
        <div className="body-text">
          <h3>{project.name}</h3>
          <p>{project.text}</p>
          <Stack label={home[locale].experience.stack} items={project.stack} />
          {project.links.length > 0 && <ProjectLinks project={project} locale={locale} />}
        </div>
        <div className="body-text">
          <ul role="list">
            {project.bullets?.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </div>
      </div>
      <div className="shots">{children}</div>
    </article>
  );
}

/** Opens the next section of the tabs. */
function NextTab({ to, label }: { to: string; label: string }) {
  return (
    <a className="next-tab" href={`#${to}`}>
      {label} <Icon name="right" />
    </a>
  );
}

function SkillList({ title, rows }: { title: string; rows: [string, string][] }) {
  return (
    <div className="facts">
      <h3>{title}</h3>
      <dl>
        {rows.map(([k, v]) => (
          <div key={k}>
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function Stack({ label, items }: { label: string; items: string }) {
  return (
    <p className="stack">
      <span>{label}</span>
      {items}
    </p>
  );
}

function ProjectLinks({ project, locale }: { project: Project; locale: Locale }) {
  return (
    <p className="links">
      {project.links.map((l) =>
        l.href.startsWith('/') ? (
          <Link key={l.href} href={`/${locale}${l.href}`} aria-label={`${l.label}: ${project.name}`}>
            {l.label} <Icon name="right" />
          </Link>
        ) : (
          <a key={l.href} href={l.href} aria-label={`${l.label}: ${project.name}`}>
            {l.label} <Icon name="external" />
          </a>
        ),
      )}
    </p>
  );
}
