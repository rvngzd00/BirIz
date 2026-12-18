# Proposed sitemap

```text
/{locale}
  /about
  /products
    /hinged-systems
      /{product-slug}
    /curtain-wall-systems
      /{product-slug}
    /sliding-systems
      /{product-slug}
    /office-partition-systems
      /{product-slug}
    /roof-skylights          (empty category; publish only with owner approval)
    /railings                (empty category; publish only with owner approval)
  /applications             (only approved editorial/applications content)
  /technical                (approved downloads and technical explanations)
  /faq                      (owner-approved FAQs only)
  /insights                 (approved articles only)
    /{article-slug}
  /contact
  /privacy
  /terms
  /accessibility             (optional, if policy and content owner approve)
```

Use locale prefix `/az` by default, then `/en`, `/ru`. Product records should have canonical IDs independent of translated names/slugs. Keep legacy routes alive when suitable, or 301 redirect them to the new equivalent. Never redirect a product URL to an unrelated category page.
