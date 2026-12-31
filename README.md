# João Pedro Sanches, portfolio

Bilingual (English / Brazilian Portuguese) portfolio built with **Next.js 16, React 19, TypeScript and Tailwind CSS v4**. No CMS, database or environment secrets.

## Design

Cool white, green-black ink and one sea green. A single typeface, Schibsted Grotesk, carries the text; IBM Plex Mono appears only in code. The homepage opens with a drawing of 16 bank forms filling in, after the bots João wrote at Facility Consignado (`components/bank-portals.tsx`). Projects are shown through diagrams of their real code (`components/pipeline.tsx`).

## Run locally

Requires Node.js 20.9+.

```bash
npm install
npm run dev          # http://localhost:3000 → redirects to /en or /pt
npm run check        # typecheck + lint + production build
npm run build && npm start
```

## Structure

| Path | Purpose |
| --- | --- |
| `lib/content/ui.ts` | Interface copy (EN/PT), toolkit |
| `lib/content/experience.ts` | Professional experience |
| `lib/content/projects.ts` | Case studies — every statement sourced from the repositories |
| `lib/i18n.ts` | Locales, path swapping, Accept-Language matching, preference cookie |
| `lib/site.ts` | Name, links, time zone, site URL |
| `lib/resume.ts` | Resume PDFs per language |
| `components/project-explorer.tsx` | Selectable index of secondary projects |
| `components/code-excerpt.tsx` | Verbatim code excerpts with highlighted lines |
| `proxy.ts` | Redirects `/` and unprefixed paths: cookie → Accept-Language → English |
| `app/[locale]/page.tsx` | Homepage |
| `app/[locale]/projects/[slug]/page.tsx` | Case studies |
| `app/sitemap.ts`, `app/robots.ts`, `*/opengraph-image.tsx` | SEO, generated OG images |
| `components/site-header.tsx` | Navigation, active section, language switch, mobile menu |

## Internationalisation

- URLs: `/en/...` and `/pt/...`; hreflang alternates (`en`, `pt-BR`, `x-default`) on every page and in the sitemap.
- Switching language keeps the current page and, on the homepage, the section being read.
- The choice is saved in the `NEXT_LOCALE` cookie (1 year) and used when visiting `/`.

## Resume / Currículo

The interface is ready for one PDF per language. Add the real files with these exact names:

| Locale | File | Button label |
| --- | --- | --- |
| `/en` | `public/cv/joao-pedro-sanches-resume-en.pdf` | Resume (PDF) |
| `/pt` | `public/cv/joao-pedro-sanches-curriculo-pt.pdf` | Currículo (PDF) |

Existence is checked at build time (`lib/resume.ts`): a missing file renders no button, so there are never broken links. Rebuild after adding them.

## Project artifacts

Each project has an `artifact` in `lib/content/projects.ts`: a verbatim code excerpt (with its real line numbers) or program output documented in the repository. If the source changes, update the excerpt and its `start` / `highlight` line numbers. Real screenshots can be added later, as long as the imagery is your own or licensed.

## Deploying to Vercel

1. Push the folder to a GitHub repository and import it in Vercel (preset: Next.js).
2. Optionally set `NEXT_PUBLIC_SITE_URL` (e.g. a custom domain). Without it, Vercel's `VERCEL_PROJECT_PRODUCTION_URL` is used for canonical URLs, sitemap and Open Graph.
