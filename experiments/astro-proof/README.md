# Astro architecture proof

This isolated Astro deployment reuses the `vinimanara-cv` React application,
its full PT/EN content, theme, manual language selector, resume downloads,
SMITH simulator, projects, experience, stack, and contact interactions. Astro
statically renders both locale routes and hydrates the existing React app.

The source files under the repository's root `src/` are reused directly. A
small Cloudflare Worker negotiates the root locale. Explicit language choice
takes priority and is saved in a first-party cookie; `AUTO` clears it and
returns to negotiation. The Worker does not store country, IP address, or
visit history. This does not change the main Vite scripts or the separate
`sistema-aeepet` repository.

## Run

```sh
cd experiments/astro-proof
npm install
npm run dev
```

## Validate

```sh
npm run build
npx playwright install chromium # one time, for browser tests
npm run test:e2e
```

The build runs Astro's TypeScript diagnostics and Worker tests before
generating static files in this experiment's own `dist/` directory. The
Playwright end-to-end tests run the local Worker against those built assets and
cover locale metadata, negotiation, the manual/AUTO selector, theme, SMITH,
PDF downloads, mobile width, and the sitemap. `npm run preview` is also
available for manual inspection.

## Deploy to Cloudflare

After authenticating Wrangler with `npx wrangler login`, run:

```sh
npm run deploy
```

This publishes a separate Worker at its `workers.dev` URL. It does not change
the main Vite site or configure a custom domain.

The current Worker URL is
[`https://resume.vinimanara.workers.dev`](https://resume.vinimanara.workers.dev).

## Locale detection

- Selection order: explicit EN/PT cookie → compatible `Accept-Language` →
  Cloudflare country fallback.
- English browser locales map to EN; `pt-BR` maps to PT. Generic `pt` maps to
  the existing Brazilian Portuguese copy except for visitors in Portugal.
- Brazil and other Portuguese-speaking countries use the existing `pt` copy as
  a country fallback. Portugal defaults to EN until a PT-PT translation exists.
- Manual EN/PT choice is stored in a first-party cookie for 180 days. `AUTO`
  clears that choice and re-runs the selection order.
- The PT route is marked `pt-BR`; there is no separate European Portuguese
  translation yet.
- The sitemap includes only `/en/` and `/pt/`. Each page has its own canonical
  URL and `hreflang` links.

Open-source options reviewed:

- [Astro i18n routing](https://docs.astro.build/en/guides/internationalization/)
  can generate static locale routes.
- [i18next browser language detector](https://github.com/i18next/i18next-browser-languageDetector)
  (MIT) detects browser languages and stored preferences, but not country.
- [FormatJS locale matcher](https://github.com/formatjs/formatjs/tree/main/packages/intl-localematcher)
  (MIT) matches locale preferences such as `Accept-Language`, not geolocation.
- [Playwright](https://github.com/microsoft/playwright) (Apache-2.0) runs the
  interaction and route checks in Chromium.

For this portfolio's two existing languages, Cloudflare's country metadata,
Astro routes, the manual/AUTO selector, and a small locale matcher avoid
introducing an unnecessary translation framework or third-party geolocation
service.
