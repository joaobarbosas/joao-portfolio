import 'server-only';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import type { Locale } from './i18n';

/**
 * Résumé PDFs, one per language. Drop the real files into /public/cv with
 * these exact names; the buttons appear on the next build. Missing files
 * render nothing, so there are never broken links.
 */
export const resumeFiles: Record<Locale, string> = {
  en: '/cv/joao-pedro-sanches-resume-en.pdf',
  pt: '/cv/joao-pedro-sanches-curriculo-pt.pdf',
};

export function getResume(locale: Locale): string | null {
  const href = resumeFiles[locale];
  return existsSync(join(process.cwd(), 'public', href)) ? href : null;
}
