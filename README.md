# Karlion

Company website for Karlion, a software engineering company in Nairobi, Kenya: business software, AI agents
that work under human approval, and network monitoring.

Static site built with [Astro](https://astro.build) and TypeScript. No trackers, no cookies, no third-party
requests, no inline scripts or styles. The only JavaScript is the contact form handler and the "Play again"
button on the agent run example.

## Run it

```sh
npm install
npm run dev       # http://localhost:4321
npm run build     # type-checks (astro check), then builds to dist/
npm run preview   # serves dist/
```

Node 20 or newer.

## Configuration

Copy `.env.example` to `.env` locally, or set these in the Vercel project settings.

| Variable | What it does |
| --- | --- |
| `SITE_URL` | Public URL of the site. Used for canonical links, the sitemap, RSS, `robots.txt`, OG image URLs and JSON-LD. Defaults to `https://karlion.vercel.app` until a domain is chosen. |
| `PUBLIC_CONTACT_ENDPOINT` | Optional. A URL that accepts a form POST. When set, the contact form posts to it with `fetch`. When empty, the form prepares the message and offers "Send on WhatsApp" and "Send by email" buttons; without JavaScript it falls back to the visitor's email app. |

**If you set `PUBLIC_CONTACT_ENDPOINT`**, add its origin to the Content Security Policy in `vercel.json`, in
both `connect-src` and `form-action`, or the browser will block the request. For example:
`connect-src 'self' https://example.app.n8n.cloud; form-action 'self' mailto: https://example.app.n8n.cloud`.

### Contact form to n8n (suggested)

The form sends `application/x-www-form-urlencoded` fields: `name`, `phone`, `email` (optional), `business`,
`topic`, `message` and `source=karlion-website`. A hidden honeypot field (`company_website`) is never sent.

1. In n8n, add a **Webhook** node: method `POST`, path for example `karlion-contact`, respond "Immediately"
   (or with a Respond to Webhook node returning `{"ok":true}` and status 200). Under Options, set
   **Allowed Origins (CORS)** to the site's origin, for example `https://karlion.co.ke`.
2. Add a **Code** node that trims each field, rejects empty `name`, `phone` or `message`, and caps lengths
   (the form already limits them, but never trust the browser).
3. Save the enquiry where you work (a CRM table, a Google Sheet) and notify yourself (email, Slack or
   WhatsApp gateway). Do not echo the message back in the HTTP response.
4. Activate the workflow, copy its **production** URL into `PUBLIC_CONTACT_ENDPOINT`, add the origin to the
   CSP as above, and redeploy.

If the endpoint returns anything other than a 2xx status, the form keeps the visitor's text and shows the
WhatsApp and email buttons, so no enquiry is lost.

## Deploying to Vercel

Import the repository in Vercel. `vercel.json` sets the build command, output directory, security headers
(strict CSP, HSTS, frame and referrer policies) and long-lived caching for hashed assets and fonts.

## Structure

```
src/data/site.ts           Company facts, products, screenshots, agents, services, client work, proof figures
src/data/faq.ts            Questions and answers (also used for FAQPage structured data)
src/content/journal/*.md   Journal posts (Astro content collection, schema in src/content.config.ts)
src/lib/journal.ts         Sorting, reading time, dates
src/layouts/Base.astro     <head>, meta, OG tags, Organization JSON-LD, RSS link
src/components/            Header, Footer, Wordmark, Screen (framed screenshot), AgentRun (hero sequence),
                           ApprovalLoop (accessible SVG diagram)
src/pages/                 Home, products (+ one page per product), agents, services, work, journal (+ posts,
                           rss.xml), faq, security, about, contact, privacy, 404, robots.txt
src/assets/screens/        Product screenshots (PNG sources; Astro outputs AVIF and WebP at several widths)
src/styles/global.css      Design tokens and base styles
public/fonts/              Schibsted Grotesk and JetBrains Mono (variable, self-hosted, SIL Open Font License)
public/screens/            Drawn illustrations still used for RentFlow and AscendX
public/og/                 Open Graph images, 1200x630
scripts/make-og.py         Regenerates public/og/*.png and apple-touch-icon.png
scripts/capture-screens.py Captures product screenshots from locally running demos
```

## Brand

- Wordmark: `src/components/Wordmark.astro`, with `public/karlion-wordmark.svg` (dark) and
  `public/karlion-wordmark-light.svg`. The "l" and "i" stand side by side as 11 under a gold dot.
- Colours (from the company's numbers; see the comment in `src/styles/global.css`): pearl `#F5F3EE` paper,
  Saturn indigo `#15173A` ink, sapphire `#1C2050` and night `#12143A` dark panels, gold `#E8B422` accent,
  silver `#B8BAD3` text on dark, violet `#5B4FC4` for focus only, umber `#7A4E0E` for warnings on paper.
  No red.
- Type: Schibsted Grotesk for everything; JetBrains Mono for logs, timestamps and figures only.

## Screenshots: what is real

All product images under `src/assets/screens/` are real screenshots, taken on 7 December 2026 with
`scripts/capture-screens.py` (1280x800 viewport at 1.25x, giving 1600x1000), from each product running
locally in its own demo or simulator mode:

| Product | Mode | Data shown |
| --- | --- | --- |
| DukaFlow | `/demo` (branch `feat/etims-sandbox`) | The demo shop's labelled sample data ("Mama Njeri Duka (demo)") |
| Micro-NOC | Simulator mode (branch `v1`, local PostgreSQL) | The built-in simulated fleet, labelled "Simulator" on every screen |
| Nanyuki Machinery | Demo mode, no Supabase (branch `mvp`) | In-memory demo owners, machines and bookings, labelled "Demo data" |
| Nanyuki Fundi | Local build (branch `mvp`) | No data; prices show "Price on request" |

The three close-ups (`*-crop.png`) are cut from those screenshots.

## To replace before launch

- **RentFlow and AscendX screenshots.** `public/screens/rentflow.svg` and `ascendx.svg` are still drawn
  illustrations with made-up data, and the site labels them "Illustration". Neither app renders without its
  Supabase project, and the live deployments could not be reached from the build environment. Replace them
  with real screenshots of a demo account (1600x1000 PNG into `src/assets/screens/`, then change the product's
  `shots` in `src/data/site.ts` to `kind: 'screenshot'`). Check that nothing in the shot shows a real tenant or
  invented marketing figures.
- **Email address.** The site uses a Gmail address. Set up an address on Karlion's own domain and update
  `company.email` in `src/data/site.ts`.
- **Domain.** Set `SITE_URL` once the domain is known, then rebuild.
- **Contact endpoint.** Set `PUBLIC_CONTACT_ENDPOINT` (see above) so enquiries land in a CRM.
- **Client quotes.** Only add a testimonial if the client agrees to it in writing, in their own words.
- **Proof figures.** The test counts on the home page were run on 7 December 2026. Re-run each suite and
  update `proof` in `src/data/site.ts` when they change.

## Regenerating OG images

```sh
pip install playwright && playwright install chromium
python3 scripts/make-og.py           # or CHROMIUM_PATH=/path/to/chrome python3 scripts/make-og.py
```
