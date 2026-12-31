import type { Metadata, Viewport } from 'next';
import { notFound } from 'next/navigation';
import localFont from 'next/font/local';
import '../globals.css';
import { skyScript } from '@/lib/sky-script';
import { SiteHeader } from '@/components/site-header';
import { htmlLang, isLocale, locales, ogLocale } from '@/lib/i18n';
import { ui } from '@/lib/content/ui';
import { site, siteUrl } from '@/lib/site';
import { alternates } from '@/lib/seo';

const sans = localFont({ src: '../fonts/schibsted-grotesk.woff2', weight: '400 900', variable: '--font-schibsted', display: 'swap' });
const mono = localFont({ src: '../fonts/ibm-plex-mono.woff2', weight: '400', variable: '--font-plex-mono', display: 'swap' });

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#161616' },
  ],
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = ui[locale];
  return {
    metadataBase: new URL(siteUrl()),
    title: { default: t.meta.title, template: `%s, ${site.name}` },
    description: t.meta.description,
    applicationName: site.name,
    authors: [{ name: site.name, url: site.github }],
    creator: site.name,
    alternates: alternates(locale),
    openGraph: {
      type: 'website',
      siteName: site.name,
      locale: ogLocale[locale],
      alternateLocale: locales.filter((l) => l !== locale).map((l) => ogLocale[l]),
      title: t.meta.title,
      description: t.meta.description,
    },
    twitter: { card: 'summary_large_image', title: t.meta.title, description: t.meta.description },
    robots: { index: true, follow: true },
    formatDetection: { telephone: false, email: false, address: false },
  };
}

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = ui[locale];

  return (
    <html suppressHydrationWarning lang={htmlLang[locale]} className={`${sans.variable} ${mono.variable}`}>
      <body>
        <script dangerouslySetInnerHTML={{ __html: skyScript }} />
        <a href="#main" className="skip">
          {t.skip}
        </a>
        <SiteHeader locale={locale} name={site.name} />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
      </body>
    </html>
  );
}
