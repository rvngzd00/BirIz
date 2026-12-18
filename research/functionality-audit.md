# Legacy functionality audit

| Feature | Observed state | Rebuild requirement |
|---|---|---|
| Language switcher | AZ/EN/RU options visible | Preserve locale equivalents; do not send users to untranslated placeholders. |
| Product navigation | Category menus/cards visible | Search/filter by category, product code/name and application; keyboard accessible. |
| Generic category dropdown | Includes unrelated ecommerce classes (Apple, headphones, gaming, etc.) | Remove and replace with relevant system taxonomy. |
| Product detail CTA | WhatsApp/order action present on product content | Use one verified company WhatsApp number; preserve product/context in inquiry. |
| WhatsApp destination | Example observed `https://wa.me/994702386638?...` | Re-verify number with owner before production. |
| Contact form | Form UI visible | Backend endpoint unknown; do not claim submissions work without server-side integration test. |
| Newsletter | Newsletter form visible | Provider/API/consent storage unknown; wire only after owner supplies destination and privacy basis. |
| Search | Search-like UI present; behavior not verified | Implement actual product/site search with empty/error states. |
| Filters | Catalogue categories available; filtering behavior not fully validated | Implement category and product metadata filtering; URL state for shareable filtered views. |
| Social links | Instagram href resolves to generic `instagram.com` | Ask owner for official profile URL; hide dead placeholder. |
| Map | Embedded map surface visible | Verify official address/pin before publishing. |
| Email | Cloudflare protected address | Recover from owner/admin; never reverse-engineer or guess public email. |
| Legal pages | Present but template/placeholder content | Replace with lawyer-approved localized pages. |

## Backend status

No backend repository, API documentation, endpoint, credential, email delivery mechanism, newsletter provider or CRM integration was obtained. Contact/quote/newsletter forms are therefore **unverified**. Codex must inspect the project repository and only connect an existing verified service or implement a server endpoint when the deployment environment and delivery owner are confirmed. A frontend-only success toast is not acceptable.
