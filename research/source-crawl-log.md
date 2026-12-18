# Source crawl and inspection log

**Date:** 2026-12-18. Public rendered page inspection only; this was not a full HTTP crawler or authenticated CMS export.

## Locale entry points

| Locale | Entry | Observations |
|---|---|---|
| AZ | https://biriz.az/az | Default language; hero contains product-oriented copy; About includes a `test` heading. |
| EN | https://biriz.az/en | Hero includes `test`; About body appears Azerbaijani rather than translated. |
| RU | https://biriz.az/ru | Hero includes `test`; About body appears Azerbaijani rather than translated. |

## Core pages inspected

| Page family | Route pattern | Result |
|---|---|---|
| Home | `/{az,en,ru}` | Inspected; header, hero, catalogue dropdown, footer/contact links reviewed. |
| Product listing | `/{locale}/products` and category navigation | Category counts confirmed; catalogue contains 8/6/6/3 populated items and two zero-count categories. |
| Product detail | `/{locale}/product-details/{slug}` | Baseline names and multiple product specifications reviewed; see product catalogue. Some individual pages return incomplete/blank content. |
| About | `/{locale}/about` | `test` heading; EN/RU translation incomplete. AZ site states “9 years’ experience”; retain only as an owner-confirmation-needed source claim. |
| Contact | `/{locale}/contact` (linked from site) | Contact phone differs from footer; Cloudflare-protected email; map/contact form present in rendered page. |
| FAQ | `/{locale}/faq` or linked FAQ route | Pseudo-Latin placeholder questions/answers. Exact slug should be validated during migration. |
| Blog listing | `/{locale}/blogs` | Nine placeholder/pseudo-Latin article titles observed per locale. |
| Blog details | `/{locale}/blog-details/{slug}` | Individual body is pseudo-Latin placeholder content. |
| Terms | `/{locale}/pages/terms-and-conditions` | Generic template language and questionable contact token/string; legal rewrite needed. |
| Privacy | `/{locale}/pages/privacy-policy` | Generic template text and `[Your App Name]`; legal rewrite needed. |

## Representative detail pages inspected

- Hinged: BM-55, ES-45/EY-45, V-60, Smartness 37, BM-60, BM-83, BM-72, BM-66.
- Curtain wall: BG-90, BG-60, BG-50, AG-50, BG50-STEEL, sun-shading system.
- Sliding: BK-77, BS-66, S-4000, Maestro 120, Maestro 89, Maestro 60.
- Office partitions: BOB, BPK, BZB.

The catalogue lists the inspected/source route URL as a per-record reference. Some slugs/locale variants need a final production crawl/redirect capture; route status is explicitly recorded. EN/RU pages were not proven complete translations of each AZ product record.

## Raw asset inspection limitation

Rendered image URLs and supplied examples were inspected, but HTML source DOM, complete CSS background references, browser network waterfall, `srcset` crawl and server filesystem were not available. Direct runtime retrieval attempt failed due DNS resolution. Do not claim this is an exhaustive asset crawl. Exact observed example URLs are in `assets/media-manifest.csv`.
