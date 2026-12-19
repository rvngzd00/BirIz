# BİRİZ website preview

Start with the [current transformation and QA report](TRANSFORMATION.md). The [initial report](REPORT.md) and [original checklist](IMPLEMENTATION.md) describe the preceding version. The development pack below records the original baseline. The new implementation lives in `src/`, `scripts/`, `public/` and `server.js`.

Use Node 22.23 or compatible. Run `npm ci`, then `npm run dev` for a static build and local preview at http://127.0.0.1:4173/az. Rebuild after source changes. The default preview has no remote dependencies. For separate verification use `npm run build`, `npm test`, then `npm start` and run `npm run qa` and `npm run qa:experience` in another terminal. Browser checks require Playwright Chromium and WebKit installed. Screenshots go to `qa-output/`. Optional Firefox checks run via `npm run qa -- --touch --firefox`.

The server only serves known pages and build assets. It binds to loopback. Keep the root research and audit directories private. Serving the repository or a bare static folder would bypass the routing and status policy. No deployment took place.

---

# BİRİZ Website Rebuild — Development Pack

**Audit snapshot:** 18 December 2026  
**Scope:** research, content inventory, UX/design specification, technical architecture and Codex implementation instructions. This pack does **not** implement the website.

## What is included

- `research/`: legacy-site audit, route inventory, crawl log, contact/content-quality findings, multilingual observations, and a 23-record product catalogue in JSON and CSV.
- `brand/`: original-brand recovery status and provisional design/usage guidance. No invented logo is included.
- `assets/`: media manifest, provenance cautions, and a downloader for the exact media URLs observed during research. Image binaries were not retrievable from this runtime and are therefore not falsely represented as included.
- `design/`: creative direction, sitemap, information architecture, homepage/product/page UX, design system, motion and responsive specifications.
- `engineering/`: architecture, product schema, 3D approach, asset pipeline, localization, SEO/redirect plan, integration requirements and environment template.
- `quality/`: acceptance criteria and functional, responsive, accessibility, performance and content QA plans.
- `CODEX_MASTER_PROMPT.md`: implementation prompt for Codex Astra 6.3 High.

## Important evidence status

The known category baseline is 23 products in four populated groups (8 hinged, 6 curtain wall, 6 sliding, 3 office partition), plus two empty categories. The product records preserve source-observed values, but are **not a manufacturer-issued datasheet**. Missing values are null/explicitly flagged. The BG-50/BG50-STEEL page conflict and BOB weight notation are quarantined for owner confirmation.

The live site contains placeholder/low-quality content: EN/RU hero `test`, an About `test` heading, incomplete translation coverage, pseudo-Latin FAQ/blog entries, generic ecommerce dropdown options and a privacy template token `[Your App Name]`. Contact details conflict. Do not publish these legacy items as production copy.

## Asset retrieval limitation

This research environment could inspect the listed image URLs but could not download binaries or recover the original logo/favicon, because the outbound fetch attempt failed at DNS resolution. `assets/media-manifest.csv` and `assets/asset-fetch-issues.md` record the exact known URLs. `scripts/download-legacy-assets.mjs` downloads only those known URLs; run it from a network-enabled machine and update the manifest with actual file hashes/dimensions. No guessed logo URL is included.

## How to use with Codex

1. Open the actual website repository in Codex.
2. Add this entire `BIRIZ-DEVELOPMENT-PACK` directory to the project workspace (or extract it beside the repo, not inside `src`).
3. Paste the contents of `CODEX_MASTER_PROMPT.md` into Codex Astra 6.3 High.
4. Allow Codex to read the installed Astra Web Studio skill documentation before editing. The prompt requires skill-first workflow and repository inspection.
5. Provide the original logo, any company-approved imagery/CAD/GLB files, and verified contact/legal/technical documents when available.
6. Require the final implementation to pass the quality checklists and provide a completion report with unresolved items.

## Source of truth order

1. Owner-approved BİRİZ identity, technical datasheets, certificates, legal copy, contact details and approved project references.
2. This pack's product catalogue and evidence archive (only where marked as observed).
3. Current legacy website content for source recovery, never as automatic truth for placeholder content.
4. New editorial copy must be clearly labelled draft and approved before launch.

## Limitations

This is a best-effort public-site audit, not a server-side crawl, authenticated CMS export, backend source-code audit, legal review or manufacturer certification review. Product coverage is 23 baseline records; some source pages were incomplete or contradictory. No original logo file, site source bundle, media binary, backend credential, API endpoint or original 3D/CAD model was verified or retrieved.

## Vercel preview

The repository's vercel.json runs `npm run build:vercel`. Keep the project root at the repository root, with framework Other and no dashboard build or output overrides. The build generates the static Build Output API v3 package in .vercel/output and checks its route rules locally. Use `npm run package:vercel` to regenerate the standalone qa-output/biriz-vercel.zip. Extract it and use the folder containing vercel.json as the Vercel project root. This snapshot contains only the static preview and routing configuration.

The original hosting workflow remains `npm run build` then `npm start`. The Node server is excluded from the static preview. No quote submission endpoint is enabled in either version.
