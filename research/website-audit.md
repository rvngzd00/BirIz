# Legacy website audit

**Snapshot date:** 2026-12-18. **Target:** `https://biriz.az/` and `/az`, `/en`, `/ru` variants.

## Executive findings

BİRİZ is presented as an aluminium architectural systems business covering hinged systems, curtain-wall systems, sliding systems and office partitions, with two additional empty categories (roof skylights and railings). The legacy site behaves as a product catalogue with inquiry/order actions, not a verified transactional ecommerce store. The known inventory is 23 products.

The legacy experience is visually generic and has multiple content-integrity issues. EN/RU homepage hero slides render `test`; About pages contain a `test` heading and EN/RU About body text is still Azerbaijani; FAQ and blog content is placeholder/pseudo-Latin; Privacy Policy contains `[Your App Name]`; homepage search/dropdown contains unrelated generic ecommerce departments. These must be excluded from new production copy while preserved in the archive.

## Information architecture observed

- Homepage in AZ/EN/RU.
- Product catalogue and category routes for Hinged, Curtain Wall, Sliding, Office Partition, Roof Skylight and Railing.
- Dedicated product detail routes for the 23 baseline records (some pages incomplete).
- About, Contact, FAQ, Blog listing and article details, Terms and Conditions, Privacy Policy.
- Header language switcher, product navigation/search controls, contact/WhatsApp action, newsletter and inquiry/contact form interfaces.

## Catalogue baseline

| Category | Products |
|---|---:|
| Hinged Systems | 8 |
| Curtain Wall Systems | 6 |
| Sliding Systems | 6 |
| Office Partition Systems | 3 |
| Roof Skylights / Dam işıqlığı | 0 |
| Railings / Məhəccər | 0 |
| **Total populated** | **23** |

Names and item-level observations are in `product-catalog.json` and `.csv`. The two empty categories are retained without invented product records.

## Data/experience risks

1. The published content is not consistently localized; route presence does not mean translation completeness.
2. Some technical claims are published without supporting test documents in the accessible public content.
3. BG-50 detail page identity/body conflict with BG50-STEEL.
4. BK-77 page extraction is blank/incomplete and its category snippet repeats an unrelated-looking frame depth three times.
5. BOB profile weight string `1,100–1,127 kg/m` is ambiguous and must not be normalized.
6. Header/contact and footer phone numbers conflict; the email is Cloudflare-protected and was not recovered as a reliable address.
7. Instagram link points to the generic Instagram homepage.
8. Example building imagery has not been verified as a BİRİZ project.
9. Product renders bear visible Burak Aluminium branding; the business relationship and image rights require confirmation.
10. Logo/favicon and raw asset/network inspection were not achieved in this environment.

## Rebuild recommendation

Retain source identifiers and all 23 catalogue slots. Replace presentation, not business facts. Introduce a content approval gate: product owner validates each technical field; marketing approves editorial copy; legal approves privacy/terms; operations confirms contact and form routing; brand owner supplies official logo and approved imagery. Use an evidence label internally (`verified`, `source-listed`, `owner-confirmation-needed`, `illustrative`) on every content item.
