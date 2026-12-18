# Technical architecture recommendation

## Decision rule

Codex must inspect the existing repository first. Preserve a healthy current stack if it can meet requirements. Do not replace framework/backend/deployment just to follow this recommendation. For a fresh frontend or an unusable legacy frontend, prefer React + JavaScript (not TypeScript by default), with the framework selected after checking SEO/rendering and hosting requirements.

## Suggested frontend structure

- Route-first application with locale-aware layout and metadata.
- Product catalogue stored separately from presentation components.
- Design tokens in CSS variables; avoid introducing utility frameworks unless already present and approved.
- SSR/SSG/ISR where suitable for crawlable product pages and stable SEO.
- A small state layer for navigation, filters and configuration; avoid global state where local state suffices.
- Progressive enhancement: essential content, navigation and contact must function with WebGL unavailable.

## Suggested modules

`app/` or equivalent routes; `components/layout`; `components/catalog`; `components/product`; `components/visualization`; `components/forms`; `content/products`; `content/locales`; `lib/seo`; `lib/validation`; `lib/analytics` (only after consent policy); `public/media`; `public/models`; `styles/tokens.css`.

## 3D selection

Use React Three Fiber + Drei when repository is React and real GLB/GLTF assets exist. Use Three.js directly only if it reduces integration complexity. Consider Babylon.js only if model/scene needs justify it. Do not add a 3D library before a verified model asset and performance budget exist. For schematic interactive diagrams, SVG is often better and lighter than WebGL.

## Data layer

Product data is a typed-by-schema JSON object with stable product ID, localized text, source provenance and approval state. Use runtime validation (e.g. Zod or existing validator) if dependencies permit. Treat null/unknown as unpublished, not as zero/default.

## Forms/backend

Use an existing project endpoint/CRM only after repository/config inspection. For new form delivery, create a server-side endpoint with validation, rate limiting, spam defense, idempotency, privacy controls, secure secrets and notification delivery. Never expose SMTP/API keys in the browser. A form success state must only display after the server confirms the submission was accepted.

## Observability and failure handling

Log server-side request IDs and non-sensitive errors; avoid logging personal form data. Track model loading failures, but don't block product page. Add error boundaries/fallback images and a human-readable contact fallback.
