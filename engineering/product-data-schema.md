# Product data schema

The canonical starter dataset is `research/product-catalog.json`. It is an evidence snapshot. Do not promote unknown/null properties to production facts.

## Recommended record shape

```json
{
  "id": "hinged-bm-83",
  "name": {"az": "BM-83", "en": null, "ru": null},
  "categoryId": "hinged-systems",
  "slugByLocale": {"az": "bm-83", "en": null, "ru": null},
  "sku": null,
  "summary": {"az": null, "en": null, "ru": null},
  "technicalProperties": [
    {"key": "frame_depth", "label": {"az": "Kasa dərinliyi"}, "value": "83 or 91", "unit": "mm", "variant": null, "source": "legacy-page", "evidenceStatus": "source-listed", "approved": false}
  ],
  "media": [{"path": "...", "kind": "raster-render", "isOfficialModel": false, "rightsStatus": "pending"}],
  "documents": [],
  "relatedProductIds": [],
  "publicationStatus": "needs-review"
}
```

## Rules

- Keep identifiers stable; do not generate IDs from localized titles.
- Every technical property has source, original text, normalized value/unit, variant and approval status.
- Keep ranges and qualifiers exactly (`<`, `up to`, `or`, `approx.`); never round or convert without recording original.
- Distinguish frame depth, sash depth, profile width, visible width and wall thickness.
- A product may have several system variants; model them explicitly instead of combining into one ambiguous row.
- Store original wording in the legacy archive; normalized website copy is a separate field.
- Null means not reliably available. Do not render `0`, `N/A` or guessed dimensions from null.
- Attach test reports and technical drawings to specific product variants and revisions.
- Separate `sourceListed` from `engineerApproved` and `marketingApproved`.
