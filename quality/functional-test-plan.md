# Functional test plan

| Area | Test | Expected result |
|---|---|---|
| Navigation | Open every top-nav, footer and breadcrumb link | Correct page; no dead link/placeholder target. |
| Locale | Switch AZ→EN→RU on home/category/product/contact | Equivalent approved page stays in context; missing translation is handled honestly. |
| Search | Search by BM-83, product name and partial code | Relevant catalogue results; clear no-results state. |
| Filters | Apply each available category/spec facet | Results match verified structured fields; URL state if implemented. |
| Product details | Open all 23 product records | Correct title/category/media/specs; unknown facts omitted; no 404. |
| Comparison | Compare supported properties | Only comparable approved values shown; units and missing values clear. |
| Building explorer | Select each zone using mouse, keyboard and touch | Annotation, category/product navigation and focus update correctly. |
| Media | Load/zoom images and optional model | Loading, error, fallback and model truth label work. |
| Quote form | Valid, invalid, spam, duplicate, offline, timeout and server-error cases | Server-accepted state only after actual accepted response; no data loss on recoverable errors. |
| WhatsApp | Open contextual quote CTA on mobile/desktop | Correct verified number and safe URL-encoded message. |
| Newsletter | Subscribe/unsubscribe/test consent when enabled | Real provider interaction and documented consent/unsubscribe behavior. |
| SEO | Validate metadata, canonical, hreflang, sitemap and schema | No indexable placeholder, invalid language link or invented business data. |
| Accessibility | Keyboard-only and screen-reader smoke tests | All actions reachable, announced and focus-visible. |
