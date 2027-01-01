# Nextwebio — Persian RTL Creative Portfolio

The public portfolio of **نکست‌وبیو (Nextwebio)**: a fully right-to-left, Persian-language
site presenting web design, product/UI, packaging, 3D web and automation work.
Built with Next.js (App Router) and exported as a fully static site.

## Stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 15.5.31 (App Router, `output: 'export'`) |
| UI | React 19.1.1, TypeScript 5.8 |
| 3D hero | `@splinetool/react-spline` 4.2.0 + `@splinetool/runtime` 2.0.259 (exact exported scene, self-hosted) |
| Motion | GSAP 3.15.1 (ScrollTrigger) + Lenis 1.3.32 smooth scrolling |
| Styling | Hand-written CSS (`app/globals.css` and `app/styles/*.css`), no UI kit |
| Fonts | Self-hosted WOFF2 in `app/fonts/` (Estedad, Vazirmatn, Lalezar, Unbounded, Instrument Serif, Roboto Condensed — all SIL OFL, licence texts alongside) |

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static export into ./out
npm run lint
npm run typecheck
```

### Environment variables

| Variable | Default | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | `https://nextwebio.ir` | Absolute origin used for canonical URLs, Open Graph, sitemap and JSON-LD. Set this before building for the real deployment domain. |
| `NEXT_PUBLIC_BASE_PATH` | *(empty)* | Optional sub-path deployment: sets Next.js `basePath` / `assetPrefix` for routes, CSS and JS bundles. Files under `public/` (case imagery, OG cover, icon) are referenced root-relative, so deploy at the domain root unless you also prefix those paths. |

No secrets or server-side keys are required.

## Static export & deployment

`npm run build` produces `out/` with `trailingSlash: true`, so every route is a
folder with an `index.html`:

```
out/index.html
out/works/<slug>/index.html   (12 case studies)
out/404.html
out/robots.txt
out/sitemap.xml
out/icon.svg
out/og/nextwebio-cover.jpg
out/spline/scene.splinecode
```

Serve `out/` from any static host or CDN (Netlify, Cloudflare Pages, GitHub Pages,
S3/CloudFront, Nginx). Configure the host to serve `404.html` for unknown paths
and to redirect `/works/unknown` → `/works/unknown/` if your host does not do so
automatically. The included `next start` script is not needed for the exported site.

## Routes

| Route | Description |
| --- | --- |
| `/` | Single-page narrative: hero, studio, selected works (scroll-driven horizontal gallery on desktop), archive grid, services, process, FAQ, contact + brief composer, footer. |
| `/works/[slug]/` | 12 statically generated case studies (`dynamicParams = false`), each with its own palette, cover bleed, story sections, gallery (`data-count` 1/2/3 layouts), next/previous navigation, `CreativeWork` + `BreadcrumbList` JSON-LD. |
| `/404` | “Lost in orbit” not-found page. |
| `/sitemap.xml`, `/robots.txt` | Generated from `lib/site.ts` / `lib/projects.ts`. |

## Project structure

```
app/
  layout.tsx            RTL shell, metadata, skip link, header/footer, providers
  page.tsx              Home page composition
  globals.css           Tokens, resets, scroll-reveal base, Lenis rules, reduced motion
  styles/               home.css · archive.css · sections.css · case.css
  works/[slug]/page.tsx Case study template (static params + metadata + JSON-LD)
  not-found.tsx         Orbit-themed 404
  robots.ts, sitemap.ts, icon.svg, fonts/
components/
  Hero.tsx              Spline stage (exact self-hosted scene) + overlay bridge + listener guards
  SceneBoundary.tsx     Error boundary so a failed scene download falls back gracefully
  SiteHeader.tsx        Auto-hiding header, desktop nav, full-screen mobile menu
  WorksGallery.tsx      Desktop scroll-driven gallery / mobile stacked panels
  About, Archive, Services, Process, Faq, Contact, BriefComposer, Footer,
  Preloader, CustomCursor, MotionBoot, SectionLink, Ticker, Logo, JsonLd, Providers
lib/
  site.ts               Brand, nav, copy, FAQ, contact constants
  projects.ts           12 case studies: Persian long-form copy, palettes, gallery data
  scroll.ts             Lenis instance + `scrollToId` helper
  splineRaf.ts          Traps the scene overlay rAF loop, tracks/removes its global listeners and lets wheel events pass through (normal mode) or zoom (orbit mode)
  gsap.ts, utils.ts
public/
  works/                17 supplied original images (byte-for-byte unaltered)
  og/nextwebio-cover.jpg 1200×630 social cover
  spline/scene.splinecode  Byte-identical copy of the exported scene (used as the hero)
```

## The 3D hero — the exact exported scene

The hero is the exact Spline scene authored by the user (export `aether_the_gravity_experiment`),
served byte-identical from our own origin: the scene file is stored in
`public/spline/scene.splinecode` (the same file the zip contains) and loaded from
`${NEXT_PUBLIC_BASE_PATH || ''}/spline/scene.splinecode`.
The overlay HTML/CSS/JS that ships inside the scene is used as-is; the overlay's
remote Google Fonts link is stripped (Vazirmatn, Lalezar and Roboto Condensed are
self-hosted). There is no recreated static fallback and no opt-in: the same scene
is the hero on desktop, mobile and `prefers-reduced-motion`.

- Neutral states only: `.hero-load` (spinner + «در حال بارگذاری تجربهٔ سه‌بعدی»)
  while loading; on failure `.hero-fail` («تجربهٔ سه‌بعدی بارگذاری نشد.» + «تلاش دوباره»).
  `SceneBoundary` catches the runtime's re-thrown error, and a 60 s hang shows the
  failure with retry.
- Overlay bridge: `[data-link]` portfolio→works, services→services, contact→contact,
  start→contact; `#about` → `#studio`; `[data-nav="home"]` → top.
- Scene guard (`lib/splineRaf.ts`): the overlay's self-perpetuating
  `requestAnimationFrame` draw loop is trapped and cancelled on unmount; the
  overlay's global listeners are tracked and removed on unmount; in normal mode
  wheel events pass through to Lenis (the scene still spins), orbit mode keeps
  the overlay's wheel zoom.
- Wheel/touch scrolling: over the hero in normal mode the page scrolls (wheel;
  on touch devices a vertical swipe scrolls because `#home` gets
  `touch-action: pan-y`). In orbit mode the overlay keeps touch control
  (pinch zoom) and the page does not scroll.

## Content & integrity rules

- **Images:** the 17 files under `public/works/` are the supplied originals, unedited,
  un-cropped and un-upscaled. CSS lays them out (cover bleed, frames, rounded masks);
  the files themselves are untouched and their SHA-256 hashes were verified against
  the source set.
- **Case copy:** every case study describes only what is visible in its images plus the
  service scope implied by them. No invented traffic, conversion or revenue metrics.
- **No fabricated trust signals:** there are no made-up testimonials, client logos,
  awards, team-size or founding-year claims, personal names or trademark symbols.
  `sameAs`/social links are omitted until real profiles exist.
- **Contact:** phone/WhatsApp `۰۹۱۲ ۹۳۱ ۵۸۸۴` (`+989129315884`,
  `https://wa.me/989129315884`). The «بریف‌ساز» form composes a WhatsApp message on the
  client only — nothing is sent to a server, no data is stored. No email address is
  published because none was supplied.
- **Canonical domain:** `nextwebio.ir` is the configured default; confirm DNS/hosting
  and set `NEXT_PUBLIC_SITE_URL` if the production origin differs.

## Accessibility & motion

- Persian `lang="fa"`, `dir="rtl"`, semantic landmarks, skip link, labelled controls,
  visible `:focus-visible` styles, 44 px mobile menu target.
- Full-screen mobile menu locks scroll (Lenis + body), closes on `Escape`/link click,
  and lets the target scroll run once Lenis is released.
- `prefers-reduced-motion`: no Lenis, no reveal hiding, instant anchor scrolling,
  the real scene still loads in reduced motion; the works gallery stays stacked - all content stays visible.
- The Spline overlay injects global CSS; `app/globals.css` scopes overrides
  (`html body`, `.site-head`, `.nw-actions`) so the page keeps its own layout.

## Verification performed

Production export served statically and exercised in real Chrome (Playwright):

- Desktop 1440×900: Spline ready + overlay; header nav scroll/active state; overlay
  `#about`; orbit enter/exit; case navigation and Spline remount; brief composer
  (validation, copy, WhatsApp link); FAQ accordion; back-to-top; wheel over the
  hero scrolls the page while the scene keeps spinning; in orbit mode wheel zooms
  the scene without scrolling; zero console/page errors.
- Mobile 390×844 touch: the real scene loads (zero remote requests, self-hosted scene); no horizontal overflow
  at nine scroll positions; stacked works; burger menu (open, wheel lock, Escape,
  link scroll); a vertical touch swipe over the hero scrolls the page while buttons stay tappable; orbit pinch zoom keeps the page at the top; zero errors.
- All 12 case pages: 200, title/description/canonical/OG, single `h1`, valid JSON-LD,
  every image loaded, gallery counts, zero overflow, zero errors, zero Spline requests.
- 404 (status + content), next/previous case navigation, `/#contact` hash landing
  from a case page, reduced-motion run, first-visit preloader, scene-download failure
  fallback + retry, and overflow sweep at 1280/1024/768/360 px.

## Licence

Code and content © Nextwebio. Fonts are distributed under the SIL Open Font License
(see `app/fonts/OFL-*.txt`). Project imagery belongs to its respective owners and is
published here as portfolio work.
