# Information architecture and content model

## Primary navigation

- Products (mega-menu by six categories; populated categories show counts/items; empty categories use a non-promissory “Contact us” state or are hidden based on business decision)
- Applications (only approved use cases)
- About
- Technical resources (datasheets/installation documents only when approved files exist)
- Insights (only when real editorial content is available)
- Contact / Request a quote
- Locale switcher

## Catalogue discovery

Search by product family/code/title; filters for category, opening type, thermal/non-thermal, glazing capacity and material only when structured data is actually verified. Every filter value must derive from catalog data and be understandable to a visitor. Do not create filter facets based on assumptions.

## Product content hierarchy

1. Identity: product code/title, family, source ID.
2. User-facing overview: approved summary, what it is and intended use.
3. Visual evidence: original render/diagram/CAD status and “illustrative” label.
4. Technical properties: property, value, unit, source reference, variant, approval state.
5. Configuration/options: confirmed only.
6. Downloads: actual files with title, format, language, revision/date.
7. Related systems: based on approved taxonomy, not algorithmic suitability claim.
8. Inquiry: preserve product ID/locale and selected options.

## Content approval metadata

Each published claim should carry internal `evidenceStatus`, `sourceDocument`, `reviewedBy`, `reviewedAt`, `localeApproval`, and `version`. The frontend may show concise “Download technical documentation” only when an actual download exists.
