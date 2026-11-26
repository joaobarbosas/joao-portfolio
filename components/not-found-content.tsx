'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { defaultLocale, isLocale } from '@/lib/i18n';
import { ui } from '@/lib/content/ui';
import { Arrow } from './arrow';

export function NotFoundContent() {
  const segment = usePathname()?.split('/')[1];
  const locale = isLocale(segment) ? segment : defaultLocale;
  const t = ui[locale].notFound;
  return (
    <section className="shell flex min-h-[70svh] flex-col justify-center py-20">
      <p className="label">
        <span className="text-signal">404</span>
      </p>
      <h1 className="mt-6 max-w-[16ch] font-serif text-title font-normal tracking-[-0.02em]">{t.title}</h1>
      <p className="mt-5 max-w-[50ch] text-ink-2">{t.body}</p>
      <Link href={`/${locale}`} className="btn btn-line mt-10 self-start">
        <Arrow dir="left" /> {t.home}
      </Link>
    </section>
  );
}
