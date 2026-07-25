# Fieldnote — Phase 1 Scaffold

Automated Amazon affiliate deals platform. Built against `Fieldnote_SRS.docx`.

## What's in this phase

- ✅ Folder structure (`app/`, `components/`, `lib/`, `types/`, `data/`, `scripts/`, `.github/workflows/`)
- ✅ Data models (`types/index.ts`) matching SRS Section 8
- ✅ Seed data (`data/categories.json`, `data/products.sample.json`)
- ✅ Core config: `next.config.js` (security headers, image domains), `tailwind.config.ts`, `tsconfig.json`
- ✅ PA-API client stub (`lib/paapi/client.ts`) — **no scraping**, structured for official PA-API 5.0
- ✅ Curation pipeline logic (`lib/data/deals-service.ts`) — dedup, discount filter, expiry
- ✅ SEO schema builders (`lib/seo/schema.ts`) — Product, ItemList, Breadcrumb JSON-LD
- ✅ Root layout with mandatory Amazon Associates disclosure
- ✅ Homepage rendering deal cards from seed data
- ✅ `ProductCard` component with compliant `rel="sponsored nofollow noopener"` outbound links
- ✅ GitHub Actions: CI (lint/typecheck) and scheduled deal-fetch workflow

## Setup

```bash
npm install
cp .env.example .env.local   # fill in PA-API credentials before Phase 4
npm run dev
```

## What's deliberately stubbed for later phases

- `lib/paapi/client.ts` — real PA-API signed requests (Phase 4)
- Admin dashboard, blog/CMS (Phase 3)
- Category/search/product-detail pages beyond the homepage (Phase 2)
- Analytics integration, sitemap generation, tests (Phases 5–6)

## Next step

Say **"start Phase 2"** to build out the core pages: category listings, product detail, and search.
