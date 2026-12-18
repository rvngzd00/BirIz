# Interaction and motion specification

## Priority

- **P0:** navigation, product search/category filter, language switching, product detail, quote form with real backend, WhatsApp link using verified number, responsive menu, accessible viewer fallback.
- **P1:** 2.5D building explorer, verified profile cross-section annotations, product comparison, guided product-family finder, scroll reveal with reduced-motion fallback.
- **P2:** true 3D rotation/exploded model, save/share configurations, detailed color/finish configurator, virtual showroom. Only after official assets/data are delivered.

## Motion rules

- Use short transitions for UI feedback (roughly 160–260 ms), slower spatial transitions only where they clarify context.
- No scroll hijacking, forced horizontal scrolling, infinite autoplay, cursor gimmicks or animation that blocks interaction.
- Prefer CSS transform/opacity; avoid layout-thrashing animations.
- Respect `prefers-reduced-motion`; disable parallax and nonessential loops.
- On mobile, use tap states rather than hover and reduce scene complexity.
- Ensure all hotspots, model controls and annotations work by keyboard or have text alternatives.

## Interaction definitions

- Category hover reveals a concise preview but click/tap is the only navigation trigger.
- Building hotspot selection updates the selected zone, textual explanation, category links and focus state.
- Comparison selects a maximum of a small number of products and compares only shared validated properties; show missing data as “not published” rather than fabricating.
- Product finder asks use-case questions and returns relevant categories as discovery guidance, explicitly not engineering approval.
- Quote builder carries a stable product ID, locale and selected options into a real submission or contextual WhatsApp fallback.
