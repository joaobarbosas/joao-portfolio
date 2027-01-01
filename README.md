# João Pedro Sanches, portfolio

Bilingual (English / Brazilian Portuguese) portfolio built with **Next.js 16, React 19, TypeScript and plain CSS**. No CMS, database or environment secrets.

## Design

The page opens with the Hercílio Luz bridge, in Florianópolis, where João lives. A day passes over it every 140 seconds. The geometry lives in `lib/bridge-drawing.ts` and the light in `app/styles/scene.css`; only opacity and transform are animated, the scene stops off screen, it has a pause button and it stays still with reduced motion.

The homepage has four tabs (`components/tabs.tsx`): About, Experience, Projects and Skills. Each has its own address, such as `/pt#projects`. Without JavaScript, all of them are shown.

The rest is text: dates in the margin, one column to read, and one piece of real evidence for each project (screens of Your Home, parser test cases, the query that was fixed). Facility has a short simulation with fictional data (`components/automation-demo.tsx`).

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
| `lib/content/home.ts` | Homepage text (EN/PT) |
| `lib/content/projects.ts` | Project pages, sourced from the repositories |
| `lib/content/ui.ts` | Metadata, headings and 404 text |
| `lib/i18n.ts`, `proxy.ts` | Locales and the redirect from `/` |
| `lib/resume.ts` | Resume PDFs per language |

## Internationalisation

- URLs: `/en/...` and `/pt/...`; hreflang alternates (`en`, `pt-BR`, `x-default`) on every page and in the sitemap.
- Switching language keeps the current page.
- The choice is saved in the `NEXT_LOCALE` cookie (1 year) and used when visiting `/`.

## Resume / Currículo

The interface is ready for one PDF per language. Add the real files with these exact names:

| Locale | File |
| --- | --- |
| `/en` | `public/cv/joao-pedro-sanches-resume-en.pdf` |
| `/pt` | `public/cv/joao-pedro-sanches-curriculo-pt.pdf` |

Existence is checked at build time (`lib/resume.ts`): a missing file renders no button, so there are never broken links. Rebuild after adding them.

## Project artifacts

Each project has an `artifact` in `lib/content/projects.ts`: a verbatim code excerpt (with its real line numbers) or program output documented in the repository. If the source changes, update the excerpt and its `start` / `highlight` line numbers. Real screenshots can be added later, as long as the imagery is your own or licensed.

## Deploying to Vercel

1. Push the folder to a GitHub repository and import it in Vercel (preset: Next.js).
2. Optionally set `NEXT_PUBLIC_SITE_URL` (e.g. a custom domain). Without it, Vercel's `VERCEL_PROJECT_PRODUCTION_URL` is used for canonical URLs, sitemap and Open Graph.
