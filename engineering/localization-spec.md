# Localization implementation specification

- Supported locale codes: `az`, `en`, `ru`; default locale `az`.
- All routes, menus, filters, product labels, forms, errors, success states, legal notices, metadata, breadcrumbs, document labels and CTA strings must be localized.
- Use locale-aware formatting for dates and numbers, but preserve technical unit notation and decimals as source-approved.
- Use one source product property record with localized labels; don't allow locale translation to change technical values.
- Store translation workflow status and source text; do not publish pseudo-Latin or machine translations as final.
- Add `hreflang` only to equivalent, approved language pages and include self-referential language links.
- Canonical points to correct locale URL; avoid canonicalizing all locale pages to AZ.
- When one language version is unavailable, handle fallback visibly and consistently; don't claim translation completeness.
- Validate glyph coverage for Azerbaijani Latin and Cyrillic. Include `lang` attribute and correct script metadata.
