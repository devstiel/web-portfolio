# Devy Relliani — portfolio

A personal portfolio for Devy Relliani Saffiyah, built with Next.js App Router, React, TypeScript, and CSS Modules. The cream and burgundy layout combines readable project summaries, original work samples, an interactive checkout exercise and charging chart, and a small optional terminal.

## Run locally

```powershell
npm install
npm run dev
```

Open http://localhost:3000. For a production build:

```powershell
npm run lint
npm run build
npm start
```

The site does not require a model API key. Google Fonts are fetched by `next/font` at build time and served locally in the built application; the build therefore needs access to the font service.

For deployment, set `NEXT_PUBLIC_SITE_URL` to the site's actual absolute URL so social-image URLs resolve correctly. Vercel's `VERCEL_PROJECT_PRODUCTION_URL` is used automatically when available; local development falls back to `http://localhost:3000`. See the [Next.js metadataBase documentation](https://nextjs.org/docs/app/api-reference/functions/generate-metadata#metadatabase).

## Pages and behaviour

- `/`: introduction, featured QA playground and selected work, About, capabilities, visible experience summaries, education, scholarships, and contact.
- `/work/[slug]`: four statically generated work overviews. Each has role and timing, context and deliverables, carefully attributed figures, and a link to the next project. Unknown slugs return a 404.
- `/terminal`: optional keyboard portfolio index. Supports `about`, `work`, `experience`, `skills`, `contact`, `cv`, `help`, and `clear`, as well as company names. Up/down browse session command history. History is in memory and resets on reload.
- `/api/chat`: retained as a compatibility endpoint, now a deterministic local lookup using the same public content. Accepts `{ "prompt": "contact" }`. Invalid JSON/prompts return 400; bodies over 2,000 characters return 413. Prompts are limited to 500 characters. No external model calls or secret keys are used.
- `/opengraph-image`: generated social preview. The favicon is `app/icon.svg`.

The desktop navigation becomes a disclosure menu on small screens. The menu closes on navigation, Escape, outside pointer or keyboard focus, and resizing to desktop. Navigation indicates the section being read. Essential content is server-rendered and visible without scroll animations. Visible experience summaries, ordinary project links, a skip link, focus states, reduced-motion styling, and a copy-email fallback support the main browsing path.

## Content and sources

`data/portfolioData.ts` is the single public source for identity, contact details, work, experience, education, capabilities, and certifications. `data/portfolioAnswers.ts` formats this content for the terminal and compatibility API.

The supplied source material lives in `data/content/`:

- `CV_Devy Relliani Saffiyah (1).pdf`
- `social_media.md`
- `Creative Portfolio.pdf` and the slide exports in `portfolio/`, supplied before joining Sampoerna.

The older creative portfolio supplies artwork and photographs. Its education status, GPA, and some role labels predate the CV; current profile facts follow the newer CV. The original PDF and slides stay in the source folder. Visitors receive individual optimized images rather than the 100 MB presentation.

The full current LinkedIn profile could not be read during research. Its search excerpt may be stale; the supplied CV and social links were used for factual content. Introductory first-person copy is editorial writing based on that material, not a quotation from LinkedIn.

The website's downloadable CV is `public/devy-relliani-saffiyah-cv.pdf`, an unchanged copy of the supplied PDF. To update it, replace the source and public copy together:

```powershell
Copy-Item -LiteralPath 'data\content\CV_Devy Relliani Saffiyah (1).pdf' -Destination 'public\devy-relliani-saffiyah-cv.pdf'
```

Dates marked Present reflect the supplied September 2026 CV. Review them when updating the portfolio. No GitHub handle, invented employment, arbitrary skill scores, or unsupported project totals are displayed. PLN figures describe reporting scope; ITS growth is attributed to shared team work.

## Project visuals

`components/WorkGrid.tsx` uses original PLN reporting visuals and ITS illustrations extracted from the supplied creative portfolio. `components/ProjectGallery.tsx` displays captioned samples with links to full images. `data/portfolioMedia.ts` records dimensions, alternative text, and captions; `public/work/` contains eight WebP assets. A source portrait also appears in About.

The checkout playground uses a fictional discount rule with a deliberate boundary bug. Team Liquid appears as a commission brief without original artwork. The PLN gallery distinguishes November and December reporting snapshots. ITS illustrations span the broader creative involvement, including work before the lead role. See [source mapping and reveal notes](docs/portfolio-reveals.md).

## Design and structure

- `app/globals.css`: parchment, warm ink, and burgundy colour tokens, shared layout, focus and reduced-motion defaults.
- `app/page.tsx` and `app/page.module.css`: homepage composition.
- `components/WorkGrid.tsx`: featured work, original illustrations and commission credit.
- `components/Desk.tsx`: original SVG terminal link.
- `components/CheckoutLab.tsx` and `components/ChargingChart.tsx`: interactive test cases and monthly PLN report data.
- `app/work/[slug]/`: work pages and metadata.
- `components/SiteHeader.tsx`, `SiteFooter.tsx`: shared navigation, contact, CV, and social links.
- `docs/portfolio-research.md`: pre-redesign research and audit. Its measurements describe the previous site.

The former gamified dashboard, fictional résumé, skill levels, sound system, and model-backed chatbot were replaced. The terminal remains an optional footer link and uses the same factual data as the visible pages. Interface motion uses CSS and native browser APIs; the illustrated computer links to the terminal.

## Verification

The [December audit](docs/portfolio-audit-2026-12.md) documents the starting point for the QA and business analysis redesign. The following notes describe previous versions.

The earlier [readability update](docs/portfolio-readability.md) simplifies the hero, aligns work cards, increases text sizes, and puts project explanations before large visuals. Essential text is static and experience summaries are visible immediately. The earlier motion and preview documents below describe historical versions; they are not visual verification of the current layout.

The earlier redesign passed production build, lint, 17 browser flow checks, and the tested automated accessibility rules. See [verification notes and previews](docs/portfolio-redesign.md) for the scope, evidence, and remaining content limitations.

The subsequent [award-reference review and refinements](docs/portfolio-polish.md) covers active navigation, keyboard menu behavior, cover interactions, project reading order, and project-specific sharing metadata. Cover motion responds to hover and keyboard focus and is disabled for reduced-motion preferences.

The [motion and interactivity pass](docs/portfolio-motion.md) adds a staggered hero entrance, one-time scroll reveals, animated work filtering, an interactive Logic / Imagination work explorer, and smooth experience disclosures. It uses CSS and browser animation APIs with no new dependencies. Motion respects preference changes, and the underlying content and native disclosures work without JavaScript.

The subsequent [3D hero enhancement](docs/portfolio-3d.md) gives the hero star depth, pointer tilt, and a turn on click, tap, Enter, or Space. Three.js prefers WebGPU and falls back to WebGL 2. Graphics load only when the hero is visible and motion is permitted; the flat star remains available without JavaScript, with reduced motion, or if graphics fail. Actual drawing pauses when settled, offscreen, or in a hidden tab.

The [scroll reveal and original work pass](docs/portfolio-reveals.md) adds masked heading lines, artwork wipes followed by captions, converging work-explorer circles, extending timeline dividers, and the two-part footer entrance. Entrances play once and settle on focus, filtering, resize, or reduced-motion changes. No animation dependency was added.

The latest [parchment and burgundy palette](docs/portfolio-colour.md) replaces the green interface accents with burgundy, warm neutrals, and pale rose on dark surfaces. CSS colour tokens also drive the 3D star and its flat fallback; the favicon and social image use matching colours. This pass passed lint, a production build, Chromium/Firefox/WebKit browser checks, and contrast checks for interactive states. Original artwork and photographs retain their source colours.

The [follow-up review](docs/portfolio-review.md) fixes horizontal overflow with increased text spacing and settles work-filter animations when a project receives keyboard focus. It checks all six pages with spacing overrides in Chromium, Firefox, and WebKit, along with mobile section links, landscape layout, contrast, and the existing browsing and reveal checks.

Run lint and the production build after content or layout changes. Browser checks should cover desktop and mobile widths, the checkout scenarios, monthly chart and work pages, keyboard navigation, visible experience summaries, CV delivery, clipboard feedback, and terminal commands. Compare the downloaded CV to the source PDF. Check both reduced motion and the page without JavaScript; do not equate a passing build with visual or accessibility verification.

The research references informed the composition; external source code, fonts from those repositories, and their artwork were not copied into this project.
