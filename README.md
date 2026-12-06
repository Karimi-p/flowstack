# Karlion

Company website for Karlion, a software company in Nanyuki, Kenya.

Static site built with [Astro](https://astro.build) and TypeScript. No trackers, no cookies, no third-party
requests. The only JavaScript on the site is the contact form's submit handler.

## Run it

```sh
npm install
npm run dev       # http://localhost:4321
npm run build     # type-checks, then builds to dist/
npm run preview   # serves dist/
```

Node 20 or newer.

## Configuration

Copy `.env.example` to `.env` locally, or set these in the Vercel project settings.

| Variable | What it does |
| --- | --- |
| `SITE_URL` | Public URL of the site. Used for canonical links, the sitemap, `robots.txt`, OG image URLs and JSON-LD. Defaults to `https://karlion.vercel.app` until a domain is chosen. |
| `PUBLIC_CONTACT_ENDPOINT` | Optional. A URL that accepts a form POST (for example a Formspree or Basin form URL, or your own handler). When empty, the contact form opens the visitor's email app with the message filled in, and offers WhatsApp as a fallback. |

**If you set `PUBLIC_CONTACT_ENDPOINT`**, add its origin to the Content Security Policy in `vercel.json`,
in both `connect-src` and `form-action`, or the browser will block the request. For example:
`connect-src 'self' https://formspree.io; form-action 'self' mailto: https://formspree.io`.

## Deploying to Vercel

Import the repository in Vercel. `vercel.json` sets the build command, output directory, security
headers (strict CSP, HSTS, frame and referrer policies) and long-lived caching for hashed assets and fonts.

## Structure

```
src/data/site.ts          All company facts, products, services and client work. Edit copy here first.
src/layouts/Base.astro    <head>, meta, OG tags, Organization JSON-LD
src/components/           Header, footer, wordmark, equator line, product screen frame
src/pages/                Home, products (index + one page per product), services, work, about,
                          contact, privacy, 404, robots.txt
src/styles/global.css     Design tokens and base styles
public/fonts/             Schibsted Grotesk (variable, self-hosted, SIL Open Font License)
public/screens/           Product screen images (see below)
public/og/                Open Graph images, 1200x630
scripts/make-og.py        Regenerates public/og/*.png and apple-touch-icon.png
```

## Brand

- Wordmark: `public/karlion-wordmark.svg` (dark) and `public/karlion-wordmark-light.svg` (for dark
  backgrounds). The "o" is drawn as a ring crossed by the equator line, a nod to Nanyuki sitting on the
  equator. Letterforms are Schibsted Grotesk outlines.
- Colours: paper `#F4F5F0`, ink `#17211D`, forest `#1F4D3A`, deep forest `#173A2C`, equator yellow
  `#F3C623`, stone (secondary text) `#535C55`.
- Type: Schibsted Grotesk for everything.

## To replace before launch

- **Product screens.** `public/screens/*.svg` are drawn illustrations of each product's interface, not
  real screenshots (the live demos could not be reached from the build environment). Replace them with
  real screenshots at 1200x760 (PNG or WebP, same file names, or update `screen` in `src/data/site.ts`).
  The sample shop items, tenants, routes and router names in them are made up.
- **Domain.** Set `SITE_URL` once the domain is known, then rebuild. Regenerate OG images only if the
  copy in them changes.
- **Logo approval.** The wordmark is a first proposal.
- **Product copy.** Check each product's description and feature list in `src/data/site.ts` against
  what the product actually does today.

## Regenerating OG images

```sh
pip install playwright && playwright install chromium
python3 scripts/make-og.py
```
