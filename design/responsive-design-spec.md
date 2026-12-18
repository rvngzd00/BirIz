# Responsive design specification

| Target | Layout | 3D/media strategy | Interaction |
|---|---|---|---|
| Large desktop ≥1440 | 12-column editorial grid, broad hero and product media | Full high-quality scene only if assets/performance allow | Hover previews plus keyboard operability. |
| Standard desktop 1200–1439 | 12 columns, tighter gutters | Optimized still/video or interactive scene | Normal pointer and keyboard. |
| Laptop 1024–1199 | Reduce visual columns, keep technical tables legible | Lower LOD/scene quality; defer model until visible | Keep controls comfortably sized. |
| Tablet 768–1023 | Stacked sections, 2-column category panels | 2.5D/2D fallback; no heavy scene by default | Touch-first, no hover dependency. |
| Mobile ≤767 | Single column, sticky but unobtrusive CTA | Static image/annotated SVG; optional lightweight 3D only on capable device | Large tap targets (target ≥44×44 CSS px), keyboard and screen-reader support. |

## Breakpoint behavior

Breakpoints should be content-driven, not tied to device brands. Test 320px width and landscape orientations. Tables should reflow into definition lists/cards or horizontally scroll inside a labelled container. Navigation, forms, language switcher and product CTAs must remain usable without WebGL.

## Mobile performance

Serve `srcset`/AVIF/WebP where supported; load hero LCP image eagerly with correct priority, lazy-load below-fold media and 3D; use static poster until user interaction; avoid autoplay video on data-constrained devices.
