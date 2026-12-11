# open-route-staging

Staging site for an AI model marketplace, built as a static [Astro](https://astro.build) site.

English pages are at `/`, Simplified Chinese at `/zh/`. English text lives in the pages;
the build warns about any string that has no Chinese entry.

## Run locally

Needs Node 24 (see `.nvmrc`).

```bash
npm install
npm run dev
```

## Deploy to Cloudflare Pages

In the Cloudflare dashboard, create a Pages project connected to this repository:

| Setting | Value |
| --- | --- |
| Build command | `npm run build` |
| Output directory | `dist` |
| Node version | read from `.nvmrc` |

Or deploy from your machine as a Worker with static assets:

```bash
npm run build && npx wrangler deploy
```

The site sends `noindex` headers and blocks crawlers. Remove that in `public/_headers`,
`public/robots.txt` and `src/layouts/Base.astro` before going to production.
To keep the staging link private, put Cloudflare Access in front of it.

## What to change

| To change | Edit |
| --- | --- |
| Brand name, API URL, headline stats | `src/data/site.ts` |
| Companies, models, prices | `src/data/models.ts` |
| Chinese text (draft, needs native review) | `src/i18n/zh.ts` |
| "Trusted by" logos (made-up companies) | `src/components/TrustedBy.astro` |
| Menu, sub-menus and preview pages | `src/data/menu.ts` |
| Smooth scrolling, parallax, entrance animation | `src/scripts/motion.ts` (`data-parallax`, `data-reveal`) |
| Colours | theme blocks at the top of `src/styles/global.css` |
| Hide the palette picker | `showThemePicker` in `src/data/site.ts` |
| Logo | `src/components/Logo.astro`, `public/favicon.svg` |

## Colour proposals

Switch with the picker (bottom right) or share a link with `?theme=`.

| Theme | Primary | Character |
| --- | --- | --- |
| `iris` (default) | `#5b4bff` violet-blue | Closest to the Together AI feel |
| `lagoon` | `#0a7d78` teal | Calm, enterprise |
| `ember` | `#c2480a` burnt orange | Warm, stands out from other AI sites |

## Staging limitations

- Companies, models, prices and statistics are **sample data**.
- Sign-in, sign-up, API key, sales and partner forms send and store nothing.
- There is no backend, real accounts, billing or API.
