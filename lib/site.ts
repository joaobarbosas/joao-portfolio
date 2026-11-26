export const site = {
  name: 'João Pedro Sanches',
  shortName: 'J. P. Sanches',
  email: 'joaopedrosanches370@gmail.com',
  github: 'https://github.com/joaobarbosas',
  linkedin: 'https://www.linkedin.com/in/joaopedrosanchess/',
  timeZone: 'America/Sao_Paulo',
} as const;

export function siteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, '');
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;
  return 'http://localhost:3000';
}
