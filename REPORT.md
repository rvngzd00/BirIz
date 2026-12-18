# BİRİZ implementation report

18 December 2026 · Local review build · Release blocked

## Scope and evidence

The initial workspace was the development pack itself. It had no site runtime, backend, hosting configuration, Git metadata, build, lint or test suite. The existing downloader passed `node --check`. The two catalogue exports matched field by field. The [checklist](IMPLEMENTATION.md) records the route and test plan.

React and JavaScript with Vite generate HTML for every locale at build time. Node serves the pre-rendered pages, exact redirects and localized errors. This keeps first paint independent of WebGL and remote services. The client adds interaction. Manrope Variable is served locally from Fontsource under its included OFL license. The preview uses the existing white logo over graphite, with neutral controls and original architectural illustrations.

|Scope|Result and limits|
|---|---|
|P0 routes|39 paths per locale plus three localized error documents. Home, products, six categories, 23 details, applications, technical, about, contact, FAQ, insights, privacy and terms. AZ defaults at root. FAQ, insights, privacy and terms return localized unavailable states pending real material.|
|P0 discovery|Search handles compact product codes, family names and applications. Category counts are 8, 6, 6, 3, 0 and 0. No rooflight or railing products were added. Language links preserve equivalent routes and supported query context.|
|P0 products|Stable identifiers, breadcrumbs, localized editorial notes, selected source observations with review warnings, related items, prefilled enquiry, template for missing documents. A zoomable family illustration and text controls replace unavailable approved product drawings.|
|P0 leads|The contact page downloads an offline text brief. No fields are transmitted, no recipient is assumed and no success notification is shown. No confirmed contact channel was provided.|
|P1|Seven selectable zones on an illustrative isometric building, keyboard list, use-case finder, manual scene carousel, five-part illustrative window section, responsive gallery and reduced-motion behavior. Compare up to three products by identity, category and context. Technical rows require shared sign-off. No exact cross-section was approved.|
|P2|No GLB, GLTF, OBJ, FBX, CAD or BIM source was supplied or identified in the inspected public links. Rotation, exploded engineering views, configurator, saved options and virtual showroom await licensed revisioned geometry and valid option rules. No WebGL package was installed.|

## Content and owner decisions

- Source observations come from [the 23 records](research/product-catalog.json), with raw archive material kept out of the bundle. The build selects single values conservatively. Unmapped alternatives, performance claims, weights, unconfirmed variants and test claims are withheld. BG-50 and BG50-STEEL remain separate identities. Their disputed specifications, BK-77 details, BOB weight and ES-45/EY-45 mapping require official confirmation.
- The [legacy EY45 PDF](https://biriz.az/storage/products/pdfs/hIGI8KbCLr4aUPrFAhh8rIUOYxwOBbT5IAtzEqmt.pdf) is a 22-page Burak document. Its cover indicates insulation. Page 2 says uninsulated while listing a 14,8 mm insulation bar and sash depths 47,6 mm / 54,5 mm. The research record says 17.6 or 54.5. No resolution was inferred. The download and drawings remain withheld. SHA-256 `46960c7233623b1049b52eade0d7ddf03687b5bc662dff064e2ec3bd7006931c`.
- The [original logo](https://biriz.az/site/assets/images/logo/logo-5.png) is used unchanged at `public/media/logo-5.png`. Its small dark slogan has low contrast against the dark header. Request a brand-approved reversed lockup and favicon source. The live favicon is a generic ring. All eight listed legacy images were downloaded, decoded, visually inspected, measured and hashed in [the manifest](assets/media-manifest.csv). They are excluded from public files. Confirm Burak Aluminium rights and relationship, photography attribution and Schüco permission separately.
- The built-in ImageGen tool produced five new concepts. [Prompts and originals](assets/concepts/README.md) and [WebP hashes](assets/concepts/manifest.json) document them. The building illustration and application scenes are conceptual. No BİRİZ project attribution has been made. Owner review remains open.
- Approve AZ copy first, including the scope of empty categories, then have EN and RU reviewed by native speakers and a technical reviewer. All strings in `src/copy.js` are drafts. No experience claims, testimonials, awards, legal terms, project credits, FAQs or invented articles were added.
- In `engineering/spec-approvals.json`, group reviewed fields by product ID then property key. A common numeric or string fact requires status `approved`, exact displayed value, sourceDocument, reviewedBy, reviewedAt and variant `all` for comparison. Add variant-specific handling only with documentation. No fields have sign-off yet.
- In `engineering/approvals.json`, record each approved locale path with status, sourceLocale, contentVersion, reviewedBy and reviewedAt after reviewing the entire page, referenced data and rights. Invalidate reviews on changes. Remove the draft notice only after actual sign-off. Replace unavailable states and update the exclusion list and preview assertions when that content arrives.

## Migration and integrations

The [public crawl](research/live-routes.json) followed localized links from all three homepages and the sitemap, with robots included. The [route map](engineering/route-map.csv) covers 164 checked URLs plus root. The server keeps 17 paths, issues 103 exact 301 redirects including all 69 product moves, and returns 410 on 45 legacy placeholder blog URLs including listings and pagination. Unknown paths return 404. Check the map against a CMS export or search logs for unlinked URLs before launch. The crawl was public only.

Titles, descriptions, canonical URLs, Open Graph and basic WebPage or Product JSON-LD are generated per page. No offers, price or review markup. All draft pages are noindex. No sitemap entries or alternate-language links are emitted until approval. Canonical host defaults to the existing site. Robots allows crawling so noindex is visible. This build must stay in review.

Export settings into the build process. See [.env.example](.env.example). Only the public origin and owner-confirmed phone, email and WhatsApp values are consumed by the build. PORT controls the server. Confirmed phone numbers require international format with leading plus. Never set these from the competing legacy numbers. No tracking, newsletter, map, CRM, social or notification service is active. The server rejects POST. The other integration variables are reserved and do not activate delivery. An approved recipient, provider contract, consent text and secure server implementation with validation, spam controls, throttling and idempotency are needed. Test successful receipt and failures end to end before enabling submission. Do not treat the file download as delivery.

## Evidence from the final local run

|Check|Result|
|---|---|
|npm run build|Pass. 120 HTML documents, 0 approved for indexing, about 84 kB gzip JavaScript and 8 kB gzip CSS.|
|npm test|Pass, three suites covering catalogue quarantine, HTML metadata and local destinations, all 69 product IDs and redirects.|
|npm run qa|Pass, Chromium and WebKit. All 165 migration responses and 120 generated route statuses verified over HTTP. The Chromium fallback used installed build 1259.|
|Chromium visual review|Desktop, laptop, tablet, portrait and landscape screenshots at 320, 360, 390, 430, 768, 834, 844, 1024, 1280, 1440 and 1920 CSS px across the home matrix. Representative page families at 320 and 1280. No detected page overflow. Corrected wrapping counters, diagram labels, mobile hero composition and zoom visibility.|
|Interactions|Tested locale and menu navigation, keyboard, search and no matches, all six filters, guided shading, three-way comparison with reload, every building zone, annotations, zoom, product context and local file content offline. WebKit tested touch carousel, navigation and category arrival.|
|Accessibility|No violations in sampled axe WCAG A/AA rule checks. Chromium accessibility tree, focus, reduced motion and a 200% CSS zoom smoke check performed. Manual screen reader use, full contrast over every photograph, browser-level zoom and physical devices still need review.|
|Failure and performance|WebGL disabled. Simulated image HTTP 500 preserved specs and showed localized fallback. Blank fields blocked export. No unexpected console or HTTP errors on normal tested flows. At 390px with 80ms emulated latency and 400 kB/s download the load event was about 2.51s and observed layout shift about 0.0008. These are local samples. No field Core Web Vitals or native mobile performance measurements.|
|Blocked or unrun|Two installed Firefox builds failed to initialize their profile folder. Delivery, provider failures, deep links, newsletter, approved downloads, model loading and external rich-result validation were not tested. No external publication, messages or submissions.|

The generated screenshots are under `qa-output/`. Start and verification commands are in [README.md](README.md). There was no deployment or database migration. Retain the previous host release until content approval, migration review and delivery testing are signed off.
