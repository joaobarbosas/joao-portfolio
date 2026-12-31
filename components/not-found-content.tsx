'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { defaultLocale, isLocale } from '@/lib/i18n';
import { ui } from '@/lib/content/ui';

export function NotFoundContent() {
  const segment = usePathname()?.split('/')[1];
  const locale = isLocale(segment) ? segment : defaultLocale;
  const t = ui[locale].notFound;
  return (
    <div className="wrap not-found" id="content" tabIndex={-1}>
      <h1>{t.title}</h1>
      <p>{t.body}</p>
      <p>
        <Link href={`/${locale}`}>{t.home}</Link>
      </p>
    </div>
  );
}
