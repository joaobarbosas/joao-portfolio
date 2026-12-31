export const site = {
  name: 'João Pedro Sanches',
  photo: 'https://avatars.githubusercontent.com/u/169103472?v=4&s=264',
  email: 'joaopedrosanches370@gmail.com',
  github: 'https://github.com/joaobarbosas',
  linkedin: 'https://www.linkedin.com/in/joaopedrosanchess/',
} as const;

export function siteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, '');
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;
  return 'http://localhost:3000';
}
