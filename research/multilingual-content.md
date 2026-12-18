# Multilingual content audit and localization requirements

AZ is the default locale. EN and RU route availability does not guarantee translation completeness.

## Legacy findings

- Homepage AZ has product-oriented hero content; homepage EN and RU contain `test` in hero slides.
- About pages in all locales show a `test` heading. EN/RU body content is Azerbaijani rather than complete translations.
- FAQ and blog content is pseudo-Latin/placeholder in all three locale routes.
- Legal pages exist in AZ/EN/RU but EN/RU body text includes generic templates and placeholder tokens; localized legal equivalence is not established.
- Each product should be checked independently for locale copy; do not generate machine-translated text and mark it as approved.

## Content model

Every translatable entity should store `locale`, `translationStatus` (`draft`, `machine-draft`, `human-reviewed`, `approved`), `sourceLocale`, `reviewedBy`, `reviewedAt`, `contentVersion`. Product numeric specifications should be shared structured facts unless a localized unit/label is needed; never maintain three independent numeric copies that can drift.

## URL model

Use stable locale prefixes `/az/`, `/en/`, `/ru/`. Keep product slugs stable or define explicit locale slug mapping. `hreflang` should only be emitted for actual equivalent localized pages. A missing EN/RU translation should return a clear localized not-yet-available state or use a carefully approved fallback, not a false hreflang link.

## Translation workflow

1. Approve Azerbaijani source copy.
2. Translate EN/RU with architectural terminology glossary.
3. Human review by native/technical reviewers.
4. Mark translation as approved and publish.
5. Add locale-specific metadata, canonical and hreflang cluster.
