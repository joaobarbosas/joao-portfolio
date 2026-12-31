# João Pedro Sanches, portfolio

Bilingual (English / Brazilian Portuguese) portfolio built with **Next.js 16, React 19, TypeScript and Tailwind CSS v4**. No CMS, database or environment secrets.

## Design

One column of text under the Hercílio Luz bridge. The sky and the page colours follow the time in Florianópolis (`lib/sky-script.ts`), and dragging the sun changes the hour. Under Facility there is a small race: type a made-up loan application, then watch a bot do it (`components/robot-race.tsx`). The photo comes from João's GitHub account.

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
| `lib/content/home.tsx` | Homepage text (EN/PT) |
| `lib/content/projects.ts` | Project pages, sourced from the repositories |
| `lib/content/ui.ts` | Metadata, headings and 404 text |
| `lib/i18n.ts`, `proxy.ts` | Locales and the redirect from `/` |
| `lib/resume.ts` | Resume PDFs per language |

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
