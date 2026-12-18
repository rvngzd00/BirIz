# Responsive test plan

Test widths: 320, 360, 390, 430, 768, 834, 1024, 1280, 1440, 1920 CSS px, plus tablet/mobile landscape. Test modern Safari iOS, Chrome Android, Chrome/Edge desktop and Firefox/Safari where available.

- Header/menu does not overflow; language selector and CTA remain reachable.
- Hero crops preserve product/architecture subject; title and CTA do not overlap.
- Category panel grid reflows cleanly.
- Building explorer uses tap zones/text list and doesn't require hover.
- Product tables remain readable without page-level horizontal overflow.
- 3D scene is optional; page remains usable if WebGL disabled or context lost.
- Forms use mobile input modes and appropriately sized controls.
- Sticky buttons do not cover content, consent banner or browser controls.
- Footer collapses into accessible groups.
