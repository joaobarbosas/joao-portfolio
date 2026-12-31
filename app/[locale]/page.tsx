import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { RobotRace } from '@/components/robot-race';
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
            {t.intro.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>

        <section id="work">
          <h2>{t.work.title}</h2>
          {t.work.jobs.map((j) => (
            <div key={j.name} className="job">
              <h3>{j.name}</h3>
              <p className="when">{j.when}</p>
              {j.text.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
              {j.race && <RobotRace locale={locale} />}
            </div>
          ))}
        </section>

        <section id="your-home">
          <h2>{t.yourHome.title}</h2>
          {t.yourHome.text.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </section>

        <section id="code">
          <h2>{t.code.title}</h2>
          {t.code.items.map((c) => (
            <p key={c.name} className="row">
              <span className="year">{c.year}</span>
              <span>
                <strong>{c.name}.</strong> {c.text}{' '}
                <span className="links">
                  <Link href={`/${locale}/projects/${c.slug}`} aria-label={`${c.more}: ${c.name}`}>
                    {c.more}
                  </Link>
                  ,{' '}
                  <a href={c.repo} aria-label={`${c.source}: ${c.name} (GitHub)`}>
                    {c.source.toLowerCase()}
                  </a>
                </span>
              </span>
            </p>
          ))}
        </section>

        <section id="contact">
          <h2>{t.contact.title}</h2>
          <p>{t.contact.text(getResume(locale))}</p>
        </section>

        <footer>{t.colophon}</footer>
      </div>
    </>
  );
}
