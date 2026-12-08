<p align="center">
  <img src="public/logo/vidslab-mark-128.png" width="64" height="64" alt="VidsLab mark">
</p>

<h1 align="center">VidsLab</h1>

<p align="center">
  The marketing site, model catalog, pricing and status pages for the VidsLab AI video API.<br>
  Built with Next.js 16, React 19, Tailwind CSS v4 and shadcn/ui.
</p>

<p align="center">
  <a href="https://smammadov1994.github.io/VidsLabAI/"><strong>View the live site →</strong></a>
</p>

<p align="center">
  <img src="docs/images/home.jpg" alt="VidsLab home page" width="100%">
</p>

---

## Pages

| | |
|---|---|
| <img src="docs/images/models.jpg" alt="Model catalog"> | <img src="docs/images/model.jpg" alt="A model page"> |
| **Model catalog:** every video, image, audio and text model, with filters and per-second prices. | **Model pages:** one page per model, with its price table, options and a code sample. |
| <img src="docs/images/pricing.jpg" alt="Pricing"> | <img src="docs/images/status.jpg" alt="Status"> |
| **Pricing:** a live calculator, comparisons and every price, grouped by model. | **Status:** uptime and latency for each model. |
| <img src="docs/images/compare.jpg" alt="Compare page"> | <img src="docs/images/sign-in.jpg" alt="Sign in"> |
| **Compare and "cheap" pages:** side-by-side prices against other providers. | **Sign in:** the email and social sign-in screens, with no auth backend attached yet. |

Every page also works on phones:

<p align="center">
  <img src="docs/images/mobile-home.jpg" alt="Home on a phone" width="30%">
  &nbsp;
  <img src="docs/images/mobile-models.jpg" alt="Models on a phone" width="30%">
  &nbsp;
  <img src="docs/images/mobile-pricing.jpg" alt="Pricing on a phone" width="30%">
</p>

## What's here

About 200 site routes are pre-rendered, plus the docs:

- `/`: the landing page (hero, model strip, routing diagram, build tabs, FAQ)
- `/models` and `/models/[vendor]/[model]`: the catalog and one page per model
- `/pricing`, `/status`, `/systems`, `/sign-in`
- `/compare/*`, `/cheap/*`, `/alternatives/*`, `/ai-ugc/*`, `/ai-video-api-price-index`: comparison and SEO pages
- `/docs/*`: the API docs, 235 pages with search, code tabs and copy-as-Markdown (static pages in `public/docs/`)
- `/about`, `/faq`, `/terms`, `/privacy`, `/security`, `/dpa`, `/refunds` and the other legal pages
- `robots.txt`, `sitemap.xml`, `llms.txt`, `llms-full.txt` and Markdown versions of the main pages

**Photos and videos are intentionally left empty.** Each one is a transparent placeholder at its final size, marked with a `data-media-slot` attribute, so the real media can be added later without moving the layout. Icons and logos are included.

## Getting started

```bash
npm install
npm run dev -- -p 3100
```

Open http://localhost:3100.

To build for production:

```bash
npm run build && npm start
```

Set `NEXT_PUBLIC_SITE_URL` to the public origin (for example `https://vidslab.ai`). Canonical URLs and Open Graph tags use it.

## Deploying to GitHub Pages

Every push to `main` deploys the site to GitHub Pages (`.github/workflows/pages.yml`).

The Pages build is a static export that is served from the repository's sub-path (`/VidsLabAI/`):

```bash
PAGES_BASE_PATH=/VidsLabAI npm run build:pages   # writes out/
```

- `next build` runs with `output: "export"`.
- `scripts/pages-postbuild.mjs` then:
  - adds the base path to every root-relative link, asset and stylesheet URL
  - writes the redirects (short model links, signed-in app routes) as small HTML pages
  - adds `.nojekyll`
- A tiny inline script (`src/lib/base-path.ts`) prefixes any path that client components set after load.
- With a custom domain, the base path is empty, and the same build serves from the root.

## How it's built

```
src/
  app/
    (home)/      the landing page
    (models)/    catalog + model pages
    (public)/    pricing, create, alternatives
    (seo)/       compare, cheap, ai-ugc, price index
    (legal)/     about, terms, privacy, ...
    (app)/       status
    (systems)/   systems
    (auth)/      sign-in
  components/    page sections, grouped by page (home/, pricing/, status/, auth/, site/ ...)
  components/ui/ shadcn/ui primitives (button, dialog, accordion, tabs, dropdown-menu)
  data/          the model catalog, prices, status and comparison data as static JSON
  lib/           metadata, stylesheet sets and pricing helpers
public/          stylesheets, fonts, logos, icons and the text files
```

- **One root layout per page family.** Each route group has its own `<html>`/`<body>` attributes and its own ordered list of stylesheets (`src/lib/stylesheets.ts`). Moving between families loads a fresh document.
- **The design system is in plain CSS** under `public/landing/` and `public/api-platform/`. Tailwind and shadcn/ui are loaded in lower cascade layers and add no base element styles, so they never change the look of a page.
- **The data is static.** Models, prices, status and comparisons are JSON files in `src/data/`, and the pages make no API calls at runtime. To use live data, swap those imports for fetches.
- **Sign-in is a shell.** `src/components/auth/auth-handlers.ts` is the single place to connect an auth provider. As shipped it sends nothing anywhere.
- **Signed-in app routes** (`/home`, `/billing`, `/api-keys` …) redirect to `/sign-in?next=…`, as configured in `next.config.ts`.

## Fidelity

Every page was checked against the reference design with a Playwright harness at 1440px and 390px widths. The harness compared 44 computed CSS properties on every element, plus each element's position and size, its `::before`/`::after` content, its text, and a full-page pixel diff. Every route passed with **0 style differences and 0.000% differing pixels**, not counting the intentionally empty media.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Make a production build |
| `npm run build:pages` | Make the static GitHub Pages export in `out/` |
| `npm start` | Serve the production build |
| `npm run lint` | Run ESLint |

## To do before launch

- Add the photos and videos (search for `data-media-slot`).
- Connect auth in `src/components/auth/auth-handlers.ts`.
- Point `support@vidslab.ai` at a real inbox.
- Replace the static JSON in `src/data/` with live data if the prices should update themselves.
