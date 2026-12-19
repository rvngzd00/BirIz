# BİRİZ implementation review

19 December 2026 · Local release candidate · Publication pending

The existing React, Vite and Node application now has a shared visual system across Azerbaijani, English and Russian. Run `npm ci`, `npm run build` and `npm start`. Preview [the homepage](http://127.0.0.1:4173/az), [catalogue](http://127.0.0.1:4173/az/products), [technical viewer](http://127.0.0.1:4173/az/technical) and [quote builder](http://127.0.0.1:4173/az/contact). The previous [report](REPORT.md) records the baseline.

## P0 review

|Area|What changed|Status|
|---|---|---|
|Hero, type and navigation|Four coordinated scenes, 8.2-second autoplay, direct selection, pause, swipe, keyboard control, progress, scroll reveals, reduced motion and a new inquiry action. Custom system drawings and animated surface changes replace the directional icons. The language menu supports outside click, Escape and keyboard selection.|Implemented|
|Catalogue|All six families, search, family and application filters, individual legacy product renders and thumbnails, descriptions and related products. Roof skylights and railings still have no product records.|Implemented|
|Comparison|Select up to three products. A tray and accessible dialog show the union of available attributes, including profile and glazing dimensions, thermal breaks and opening types. Selection survives reload and locale changes.|Implemented with unapproved observations labelled. No thermal performance is published.|
|Product viewing|Each of the 23 product illustrations has callouts, zoom, drag after zoom, reset and expanded view. A separate illustrative 3D study is available on Home, Technical, hinged details and S-4000.|Implemented. Exact models require manufacturer geometry.|
|Applications|Seven selectable zones with outlined areas, eased zoom, a reset control, system names and related destinations. The camera effect uses the supplied isometric image and SVG masks.|Implemented in 2.5D|
|About and footer|Editorial image pair, experience statement, catalogue context, lightweight footer with contact, navigation, locale and legal links.|Implemented|
|Quote|Five stages, product or family preselection, conditional dimensions, validation, review, email draft and local file. Long messages use the file path. No form POST, storage or delivery claim.|Implemented locally. Server delivery and verified WhatsApp are pending.|
|Social and Maps|Brand icons, a responsive Google Maps iframe and directions link are available in the components.|Hidden pending canonical profiles and a verified pin.|
|Partners and reviews|Pausable logo marquee and locale-specific quotation selector.|Hidden. The public legacy sections have no entries.|
|Routes, responsiveness and SEO|Reviewed all page families, including FAQ, insights, terms and privacy. Preserved localized paths, canonical links, Open Graph, JSON-LD, status codes, robots and the existing sitemap and hreflang approval logic.|Tested. Indexing and publication remain pending.|

## Sources and decisions

- The [legacy home](https://biriz.az/az), [About](https://biriz.az/az/about) and [Contact](https://biriz.az/az/contact) pages were checked in AZ, EN and RU. The legacy homepage Brand and Testimonial blocks and About Customer Review blocks are empty in all three languages. The research archive contains no partner roster, review text or testimonial authors. No individual missing logo can be identified. About states nine years of experience. No founding date has been inferred.
- [Image source manifest](assets/profile-sources.json) records the first product render from each of the 23 AZ detail pages, original URL, dimensions and source SHA-256. Full images and smaller WebP derivatives retain visible branding. Burak Aluminium appears on the artwork. The marks alone do not establish an authorized partnership or reproduction rights. Confirm the relationship and licenses before launch. The original logo remains unchanged, including the small dark slogan that is hard to read on dark backgrounds. The architecture and building images remain [existing concept illustrations](assets/concepts/README.md). No project credits were added.
- [Catalogue evidence](research/product-catalog.json) remains separate from the published preview. The additional observations use a limited set of numeric ranges, alternatives and localized opening types. ES-45/EY-45, BG-50, BG50-STEEL and BK-77 remain quarantined. No BOB weight or unverified performance figures were introduced. Technical values need datasheets and owner review.
- The [legacy contact page](https://biriz.az/az/contact) renders info@biriz.az in both the contact block and footer. This is the email draft destination, subject to the existing public email override. The site has two conflicting phone strings, generic social homepages, a hidden test address and a map viewport without a confirmed business pin. Directory entries do not resolve the location. No business number or location was inferred.
- [Jansen](https://www.jansen.com/en/services/digital-tools/virtual-showroom), [TECHNAL](https://www.technal.com/en-me/professionals/explore/tech-3d), [TruStile](https://www.trustile.com/), [3DBAE](https://www.3dbae.com/3d-configurator), [AluK](https://alukhome.com/ind/en-in/3d-window-configurator) and [Vitraz](https://www.vitraz.com/configurator/) informed the separation of building exploration, product inspection and inquiry. Some live interfaces were obscured by consent or verification screens. No third-party designs, code or product assets were imported from those references.
- Onest and Inter are local OFL variable fonts. Rendered comparison included Manrope, Montserrat, Geologica and Plus Jakarta Sans. Chromium's platform font report detected fallback in Manrope. Onest and Inter both rendered the complete Azerbaijani string including Ə and ə and a Cyrillic sample without fallback. Font Awesome Free brand icons use the [Font Awesome Free license](https://fontawesome.com/license/free).
- CSS transitions and IntersectionObserver handle navigation, staged text, image and scroll motion. Only the optional viewer imports Three.js. Its extruded section illustrates the existing schematic. Five component groups separate and highlight. Orbit, zoom, pan, front and oblique views, reset, auto-rotation and expanded viewing are available. Hinged and lift-and-slide studies demonstrate movement. These are schematic teaching models with arbitrary dimensions. No official STEP, CAD, mesh or BIM source was found. The 2D diagram remains usable without WebGL.

## Release inputs

Populate [public content](engineering/public-content.json) only from verified material. Partners accept name and logo, with a served local media URL. Reviews accept lang, author and text. Social keys are Instagram, Facebook, LinkedIn, YouTube and TikTok with official profile URLs. Location accepts address, pin for directions, and embed for an official Google Maps embed URL. Use only public data. A confirmed WhatsApp number in international format via PUBLIC_CONFIRMED_WHATSAPP activates the logo and review-step deep link. PUBLIC_CONFIRMED_PHONE and PUBLIC_CONFIRMED_EMAIL are supported at build time.

The supplied server only serves GET and HEAD. A provider, recipient, consent text, validation, abuse controls, retry handling and real delivery tests are needed for direct submission. No message was sent. Legal copy and blog articles are unavailable. The 45 retired template blog URLs, including detail pages, retain HTTP 410. FAQ answers describe only the site's features. All languages remain subject to editorial review. The previous indexing policy keeps previews noindex and omits unapproved hreflang and sitemap entries. No deployment took place.

## Checks

|Command|Result|
|---|---|
|npm run build|Passed. 120 HTML documents, 95.1 kB gzip initial JavaScript and 10.0 kB gzip CSS. Vite flags the 590 kB optional WebGL chunk, about 148 kB gzip. It loads only on request.|
|npm test|Six tests passed, including translations, media coverage, quarantine, local metadata and destinations, product redirects and isolated opt-in component rendering. The latter uses test-only strings without external calls.|
|npm run qa|Chromium and WebKit passed. 165 migration cases and 120 generated route statuses verified. Includes all six filters, comparison, language switching, touch controls, viewer fallback, error handling, review, validation and offline download. Sampled axe WCAG A/AA checks found no violations.|
|npm run qa:experience|Passed. All 117 content paths were rendered at 320, 834 and 1440 px, including 69 localized product details. Tested autoplay, glyphs, reduced motion, keyboard locale menu, WebGL assembly, exploded view, focus, camera, hinged and sliding operation, drag, modal exit and 2D fallback.|
|git diff --check|Passed. No lint script exists.|

Browser captures are in the local ignored qa-output directory. Tests use emulated dimensions, software WebGL in Chromium and WebKit touch emulation. Physical phones, native assistive technology, field performance, external delivery and real third-party embeds remain unverified.
