import { ogCard, ogSize } from '@/lib/og';
import { locales } from '@/lib/i18n';

export const size = ogSize;
export const contentType = 'image/png';
export const alt = 'João Pedro Sanches, full stack developer';

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default function Image() {
  return ogCard({ title: 'João Pedro Sanches', subtitle: 'Full Stack Developer, focused on Java and Spring Boot' });
}
