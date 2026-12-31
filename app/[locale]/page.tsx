import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { AutomationDemo } from '@/components/automation-demo';
import { LanguageLink } from '@/components/site-header';
import { Sky } from '@/components/sky';
import { home } from '@/lib/content/home';
import { ui } from '@/lib/content/ui';
import { isLocale } from '@/lib/i18n';
import { getResume } from '@/lib/resume';
import { site, siteUrl } from '@/lib/site';

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = home[locale];
  const cv = getResume(locale);

  const personLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: site.name,
    jobTitle: 'Full Stack Developer',
    description: ui[locale].meta.description,
    url: `${siteUrl()}/${locale}`,
    image: site.photo,
    email: `mailto:${site.email}`,
    sameAs: [site.github, site.linkedin],
    knowsAbout: ['Java', 'Spring Boot', 'C#', '.NET', 'Node.js', 'TypeScript', 'React', 'Next.js', 'SQL'],
    address: { '@type': 'PostalAddress', addressLocality: 'Florianópolis', addressCountry: 'BR' },
    alumniOf: { '@type': 'CollegeOrUniversity', name: 'UNISUL' },
  };

  return (
    <>
      <Sky locale={locale}>
        <LanguageLink locale={locale} />
      </Sky>
      <div className="page">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }} />

        <div className="intro">
          <Image src={site.photo} alt={site.name} width={132} height={132} unoptimized preload />
          <div>
            <h1>{site.name}</h1>
            <p className="role">{t.role}</p>
            <p className="when">{t.place}</p>
          </div>
        </div>
        <p className="actions">
          {cv && <a href={cv}>{t.resume}</a>}
          <a href={site.linkedin}>LinkedIn</a>
          <a href={site.github}>GitHub</a>
          <a href={`mailto:${site.email}`}>{t.contact.email}</a>
        </p>
        {t.summary.map((p) => (
          <p key={p}>{p}</p>
        ))}

        <section id="experience">
          <h2>{t.experience.title}</h2>
          {t.experience.jobs.map((j) => (
            <div key={j.when}>
              <h3>
                {j.role}, {j.company}
              </h3>
              <p className="when">{j.when}</p>
              <p>{j.about}</p>
              <ul>
                {j.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
              <p className="stack">
                {t.experience.stack}: {j.stack}
              </p>
              {j.demo && <AutomationDemo locale={locale} />}
            </div>
          ))}
        </section>

        <section id="projects">
          <h2>{t.projects.title}</h2>
          {t.projects.items.map((p) => (
            <div key={p.name}>
              <h3>{p.name}</h3>
              {p.year && <p className="when">{p.year}</p>}
              <p>{p.text}</p>
              {p.bullets && (
                <ul>
                  {p.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              )}
              <p className="stack">
                {t.experience.stack}: {p.stack}
              </p>
              <p className="actions">
                {p.links.map((l) =>
                  l.href.startsWith('/') ? (
                    <Link key={l.href} href={`/${locale}${l.href}`} aria-label={`${l.label}: ${p.name}`}>
                      {l.label}
                    </Link>
                  ) : (
                    <a key={l.href} href={l.href} aria-label={`${l.label}: ${p.name}`}>
                      {l.label}
                    </a>
                  ),
                )}
              </p>
            </div>
          ))}
        </section>

        {[t.skills, t.education].map((block) => (
          <section key={block.title}>
            <h2>{block.title}</h2>
            <dl className="rows">
              {block.rows.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </section>
        ))}

        <section id="contact">
          <h2>{t.contact.title}</h2>
          <dl className="rows">
            <div>
              <dt>{t.contact.email}</dt>
              <dd>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </dd>
            </div>
            <div>
              <dt>LinkedIn</dt>
              <dd>
                <a href={site.linkedin}>{site.linkedin.replace(/https:\/\/(www\.)?|\/$/g, '')}</a>
              </dd>
            </div>
          </dl>
        </section>
      </div>
    </>
  );
}
