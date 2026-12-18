# Design system specification

## Tokens

Define tokens in CSS custom properties with semantic naming: `--color-canvas`, `--color-surface`, `--color-ink`, `--color-muted`, `--color-line`, `--color-accent`, `--color-accent-contrast`, `--color-technical`, `--radius-control`, `--radius-panel`, `--space-*`, `--shadow-*`, `--font-display`, `--font-body`, `--type-*`, `--content-width`, `--header-height`.

Do not hardcode a final brand HEX palette until original logo review. Ensure 4.5:1 normal-text contrast, 3:1 large text/UI where WCAG permits.

## Typography

Use display family for large headlines, body/UI family for reading, tables, labels and controls. Test AZ Latin Extended and Cyrillic. Avoid excessively narrow display faces for long Azerbaijani labels. Use fluid sizing with `clamp()` but set readable min/max.

## Layout

12-column desktop grid; generous side gutters; content max-width around 1440–1600px depending on reference image; 8px base spacing scale with denser 4px substeps. Product technical tables use clear alignment and consistent units.

## Components

- Header / mobile nav / language switcher
- Breadcrumbs
- Category feature panel
- Product tile / featured product strip
- Product spec table
- Media viewer with zoom and truthful model-state label
- Cross-section annotation panel
- Building hotspot selector and accessible list alternative
- Filter/search controls
- Quote form and form status
- Download document row
- Editorial teaser
- Footer/contact block
- Consent banner only if tracking/cookies require it

## States

Every interactive component needs hover, focus-visible, active, selected, disabled, loading, empty and error states where relevant. Avoid color-only status signaling.
