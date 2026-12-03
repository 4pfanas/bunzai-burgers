# Bunzai Burgers: concept website

**Live demo:** https://4pfanas.github.io/bunzai-burgers/

A bilingual (English / Arabic) concept website proposal for **Bunzai Burgers**, a smash-burger spot in Muwaileh Commercial, Sharjah. Loud, yellow-and-navy, and built to get you ordering fast.

![Hero section](docs/screenshots/01-hero.jpg)

| | |
|---|---|
| **Status** | Concept / proposal. Not deployed. Marked `noindex` while `isConcept` is `true` |
| **Languages** | English (`/`) and Arabic (`/ar/`, full right-to-left layout) |
| **Output** | Fully static site (no server, no database) |
| **Stack** | Astro, Tailwind CSS v4, GSAP + ScrollTrigger, Lenis, TypeScript |
| **Pages built** | 2 (`/` and `/ar/`) in about 8 seconds |

## Table of contents

1. [What's on the page](#whats-on-the-page)
2. [Screenshots](#screenshots)
3. [Tech stack](#tech-stack)
4. [Getting started](#getting-started)
5. [Project structure](#project-structure)
6. [Editing the content](#editing-the-content)
7. [Design system](#design-system)
8. [Motion and accessibility](#motion-and-accessibility)
9. [SEO and structured data](#seo-and-structured-data)
10. [Images](#images)
11. [Deploying](#deploying)
12. [Go-live checklist](#go-live-checklist)
13. [Notes and disclaimer](#notes-and-disclaimer)

## What's on the page

One long scrolling page, in this order:

| # | Section | What it does |
|---|---|---|
| 1 | **Header** | Fixed nav (Menu, Deals, Reviews, Visit) that tucks away as you scroll down and returns as you scroll up, plus the language switch (English / العربية) and an "Order on Talabat" button |
| 2 | **Hero** | "We smash better." slams in on load. A circular text ring and sticker badges (4.8 on Google, 750+ reviews, most items under AED 40) orbit a hero burger photo |
| 3 | **Promo** | Student perks: 15% off with a valid student ID. The deal card swings on its lanyard. A scrolling ticker of signature items runs above it |
| 4 | **Signature** | The one everyone orders: the **Double Smash** (AED 38) with a drifting parallax photo and a pulled customer quote |
| 5 | **Menu** | Four keyboard-accessible tabs: Burgers, Chicken & fries, Combos, Drinks & dips. 21 items, prices in AED as listed on Talabat, with photos and badges such as "Best seller" and "Must try" |
| 6 | **Reviews** | "4.8 stars. 750+ reviews." A horizontal strip of Google review excerpts with a link to read them all |
| 7 | **Push-up challenge** | An in-store challenge teaser with an SVG figure that does reps while it is on screen |
| 8 | **Visit** | Address, opening hours, delivery partners, and directions / call buttons |
| 9 | **Footer** | Big wordmark, nav, and the Instagram link |

Smaller details worth knowing:

- **Concept tag:** a small "Concept preview" pill is pinned to the corner while `isConcept` is `true`.
- **Promo switch:** the student deal can be turned off with `promo.enabled` in the content file. Its dates (1 to 30 November 2026) are plain text there, so update them when the offer changes.
- **Language switch:** moves between `/` and `/ar/`. The Arabic page flips the whole layout (including the push-up figure, which mirrors for RTL).

## Screenshots

Captured at desktop width, in scroll order.

| Promo | Signature | Menu |
|---|---|---|
| ![Student promo](docs/screenshots/02-student-promo.jpg) | ![Signature burger](docs/screenshots/03-signature-double-smash.jpg) | ![Menu](docs/screenshots/04-menu.jpg) |

| Reviews | Challenge and visit | Footer |
|---|---|---|
| ![Reviews](docs/screenshots/05-reviews.jpg) | ![Push-up challenge and visit](docs/screenshots/06-challenge-and-visit.jpg) | ![Footer](docs/screenshots/08-footer.jpg) |

## Tech stack

| Area | Choice |
|---|---|
| Framework | [Astro](https://astro.build) 7 (static output, `trailingSlash: 'always'`) |
| Styling | [Tailwind CSS](https://tailwindcss.com) v4 through the `@tailwindcss/vite` plugin, with design tokens in `@theme` |
| Motion | [GSAP](https://gsap.com) 3 + ScrollTrigger, and [Lenis](https://lenis.darkroom.engineering) for smooth scrolling |
| Fonts | Self-hosted through Fontsource: **Anton** (English display), **Archivo** (English body), **Lalezar** (Arabic display), **Tajawal** (Arabic body) |
| Images | Astro's `<Picture>` component: responsive widths, AVIF and WebP |
| Language | TypeScript for data, scripts and the content types |
| Runtime | Node 22 or newer (see `.nvmrc` and `engines` in `package.json`) |

There are no environment variables and no secrets. Nothing runs on a server.

## Getting started

You need **Node.js 22.23.4 or newer** (if you use `nvm`, run `nvm use` and it will pick up `.nvmrc`).

```bash
git clone https://github.com/4pfanas/bunzai-burgers.git
cd bunzai-burgers
npm ci            # or: npm install
npm run dev       # http://localhost:4321  (Arabic: http://localhost:4321/ar/)
```

| Command | What it does |
|---|---|
| `npm run dev` | Starts the dev server with hot reload |
| `npm run build` | Builds the static site into `dist/` |
| `npm run preview` | Serves the built `dist/` locally so you can test the real output |

## Project structure

```text
bunzai-burgers/
├── astro.config.mjs        # site URL, static output, Tailwind plugin
├── package.json
├── public/                 # favicon.svg, robots.txt (copied as-is)
├── docs/screenshots/       # preview images used by this README
└── src/
    ├── pages/
    │   ├── index.astro     # English page  (/)
    │   └── ar/index.astro  # Arabic page   (/ar/)
    ├── layouts/Layout.astro        # <head>, SEO, JSON-LD, hreflang, dir="rtl"
    ├── components/
    │   ├── Home.astro              # assembles the sections in order
    │   ├── Header · Hero · Promo · Signature · Menu
    │   ├── Reviews · Challenge · Visit · Footer · Wordmark
    │   └── ui/                     # Button.astro, SmartImage.astro
    ├── data/
    │   ├── site.ts                 # business facts: links, hours, geo, rating
    │   └── content.ts              # ALL copy and menu items, English + Arabic
    ├── lib/images.ts               # looks images up by file name
    ├── scripts/site.ts             # tabs, header, language switch, Lenis, GSAP
    ├── styles/global.css           # Tailwind import + brand tokens + type styles
    └── assets/images/              # dish and hero photos
```

## Editing the content

Almost everything you would want to change lives in two files, and nothing needs to touch the components.

| To change | Edit |
|---|---|
| Phone, Talabat link, Instagram, map link, address, coordinates, opening hours, rating, theme colour | `src/data/site.ts` |
| Headlines, taglines, sticker text, promo details, reviews, section copy (English **and** Arabic) | `src/data/content.ts` |
| Menu items, descriptions, prices, badges, photos | `content[lang].menu.tabs` in `src/data/content.ts` |
| Add a menu tab | add another `{ id, label, items }` object to `tabs` in both languages |
| Turn the student promo off | set `promo.enabled: false` in `src/data/content.ts` |
| Brand colours and fonts | the `@theme` block at the top of `src/styles/global.css` |

Rules of thumb:

- Every piece of copy exists twice, under `content.en` and `content.ar`. The Arabic object is typed against the English one (`const ar: Content`), so if you add a field to one and forget the other, TypeScript flags it.
- A menu item can reference a photo with `image: 'dish-remix'`, which means the file `src/assets/images/dish-remix.(jpg|png|webp|avif)`. Items without an `image` render as text-only cards.
- Prices are plain strings in AED (for example `'38'`).

## Design system

Brand tokens were taken from Bunzai's own posts: navy and electric yellow, with a cream paper tone.

| Token | Value | Used for |
|---|---|---|
| `navy` | `#13205B` | Main background, text on yellow |
| `navy-deep` | `#0B1440` | Darker bands (promo, challenge) |
| `navy-soft` | `#24347A` | Cards and softer fills |
| `zap` | `#FFE10A` | Signature yellow: headlines, buttons, highlights |
| `zap-soft` | `#FFF27A` | Lighter yellow accents |
| `cream` | `#FFF8E6` | Body text on navy, paper sections |
| `ink` | `#0A0E24` | Near-black text |
| `chili` | `#FF5A36` | Hot accents and badges |

Type: **Anton** in uppercase for English display headings (tight 0.88 line height), **Lalezar** for Arabic display (no uppercase, taller line height), **Archivo** and **Tajawal** for body. Sizes use fluid `clamp()` so headings scale from phone to wide desktop. Two easings are defined: `--ease-pop` (a springy overshoot) and `--ease-out`.

## Motion and accessibility

- **Smooth scrolling and animation** use Lenis and GSAP ScrollTrigger: hero slam-in, sections rising into place, the swinging student card, signature photo drift, and the push-up figure (which only plays while visible).
- **Reduced motion is respected.** If the visitor asks their system for reduced motion, Lenis and the GSAP animations do not run. Interactive behaviour (menu tabs, header, language switch) always works.
- **Menu tabs** follow the ARIA tabs pattern and work with the arrow keys.
- **Other basics:** a "Skip to content" link, visible `:focus-visible` outlines in the brand yellow, `lang` and `dir` set per page, and decorative SVGs hidden from screen readers.

## SEO and structured data

`src/layouts/Layout.astro` emits, per language:

- `<title>` and meta description, a canonical URL, and `hreflang` links for `en`, `ar` and `x-default`
- Open Graph tags (and an `og:image` if a file named `og` exists in `src/assets/images/`)
- A `theme-color` meta tag
- A `Restaurant` JSON-LD block with address, geo coordinates, opening hours, rating and a link to the menu
- `robots: noindex, nofollow` **only while `isConcept` is `true`**

## Images

Photos live in `src/assets/images/` and are referenced by **file name without extension** through `src/lib/images.ts`, which scans the folder at build time. `SmartImage.astro` turns each into a responsive `<picture>` (AVIF and WebP in several widths). If a referenced file is missing, a branded placeholder renders instead, so the build never fails while photography is pending.

Current files: `hero-burger`, `dish-single-smash`, `dish-double-smash`, `dish-remix`, `dish-hot-sando`, `dish-nash-tenders`, `dish-loaded-fries`, `drink-pink-tropical`. To swap one, drop a new file with the same name in the folder and rebuild.

## Deploying

The site is static, so any static host works. `astro.config.mjs` is set up for **Cloudflare Pages**:

| Setting | Value |
|---|---|
| Build command | `npm run build` |
| Output directory | `dist` |
| Node version | 22 or newer |

On Vercel or Netlify, pick the Astro preset (or the same build command and output directory above). Set the real domain in `astro.config.mjs` (`site: '...'`) so canonical, hreflang and Open Graph URLs are correct. It currently points at the placeholder `https://bunzai-burgers.pages.dev`.

## Go-live checklist

- [ ] Set `site` in `astro.config.mjs` to the real domain
- [ ] Set `isConcept: false` in `src/data/site.ts`. This removes `noindex`, the "Concept preview" pill and the footer note
- [ ] Re-check the phone number, Talabat link, hours, rating and review count against the live listings
- [ ] Update or disable the student promo (`promo.enabled`, and its dates)
- [ ] Replace placeholder photos with approved, rights-cleared photography, and add an `og.jpg` for link previews
- [ ] Review the Arabic copy with a native speaker
- [ ] Decide the crawling policy: `public/robots.txt` currently allows everything, so rely on `isConcept` to keep a preview out of search until launch
- [ ] Run `npm run build && npm run preview` and click through both `/` and `/ar/`

## Notes and disclaimer

This is concept and proposal work. Business details (address, hours, links, ratings, review excerpts and menu prices) reflect public listings such as Google and Talabat at the time of writing and belong to their respective owners. They can change, so verify them before publishing. Confirm usage rights for any photography before the site goes public.
