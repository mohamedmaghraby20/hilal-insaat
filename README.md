# Glass company website (draft)

Static site built with [Astro](https://astro.build). Turkish only. Draft branch `glass-draft`; the original construction preview stays on `main` in `../Hilal Construction`.

## Run it

```
npm install
npm run dev      # http://localhost:4321
npm run build    # output in dist/
```

## Where things are

- `src/data/site.ts`: **all business facts** (name, phones, WhatsApp, address, hours, districts, services, price-tool prices, FAQ). Edit here; every page updates.
- `src/data/schema.ts`: structured data (LocalBusiness, Service, FAQPage, BreadcrumbList).
- `src/pages/`: one folder per page; `robots.txt.ts` and `llms.txt.ts` are generated from the data.
- `src/assets/photos/`: photos. Astro converts them to WebP in several sizes. Stock photos are placeholders.
- `src/styles/global.css`: all styling.

## Before launch

- [ ] Replace every `TODO owner` value in `src/data/site.ts`, then remove the draft ribbon in `src/layouts/Layout.astro` and the `ph` (dashed) markers.
- [ ] Add the owner's m² prices to `priceSystems` (the tool then shows a price range).
- [ ] Replace the stock photos with his own job photos (keep descriptive Turkish file names).
- [ ] Set `SITE_URL` to the final domain, add `public/CNAME` with that domain.
- [ ] Set `noindex` default to `false` in `Layout.astro`.
- [ ] Add Google Search Console and Bing verification meta tags, submit `sitemap-index.xml`.
- [ ] Push to the owner's `<username>.github.io` repo; Settings → Pages → Source: GitHub Actions.
