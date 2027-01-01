import { ogCard, ogSize } from '@/lib/og';
import { locales } from '@/lib/i18n';

export const size = ogSize;
export const contentType = 'image/png';
export const alt = 'João Pedro Sanches, Java software engineer';

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default function Image() {
  return ogCard({ title: 'João Pedro Sanches', subtitle: 'Java Software Engineer, with Spring Boot and full stack experience' });
}
