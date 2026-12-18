# SEO and legacy migration plan

## Per-page metadata

Unique localized title and meta description, one H1, semantic heading hierarchy, descriptive image alt text, canonical URL, Open Graph/Twitter metadata where required, indexability and internal links. Add product structured data only where the product entity genuinely supports it; no price, offer, rating or availability should be invented. Organization/local business structured data must use confirmed legal business/contact details only.

## International SEO

- Correct `lang` on each locale route.
- Reciprocal `hreflang` for approved equivalents: `az`, `en`, `ru`, and optionally `x-default` where suitable.
- Canonical each locale to itself; no hreflang to missing or placeholder pages.
- Locale-specific metadata and translated navigation.

## Technical SEO

- Generate XML sitemap with canonical, indexable pages only.
- `robots.txt` allows important public pages and blocks staging/admin; no accidental `noindex` in production.
- Stable status codes: 200 for live pages, 301 for mapped permanent moves, 404/410 for removed content without a genuine replacement.
- Open Graph images must be owned/licensed and not misrepresent projects.
- Structured data must pass validation and reflect visible page content.

## Migration and redirects

`legacy-redirects.csv` contains the starter route map. Codex must crawl all old routes and build a complete route-by-route map before launch. Do not wildcard redirect everything to the homepage. Preserve all product detail routes and locale context where possible. Retain the old route if there is no safe replacement.

## Content index policy

Do not index pseudo-Latin FAQ/blog pages or placeholder legal content. Keep placeholder records in an internal archive, not the public sitemap.
