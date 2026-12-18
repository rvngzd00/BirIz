# Competitive and interaction reference research

These are inspiration references only. Reuse interaction principles, not another company's graphics, model assets, copy or brand identity. Current layouts/features should be rechecked before implementation because external sites can change.

| Reference | What is useful | BİRİZ adaptation | Do not copy |
|---|---|---|---|
| Gutmann ME case study — https://xraven.studio/case/gutmann/ | Interactive 3D technical profile storytelling, cross-section rotation, exploded components and spatial context. | Start with one technically validated profile explorer; component labels and exploded steps only where official geometry and bill of materials exist. | Their look, branded model, animation choreography or any claims about BİRİZ having equivalent CAD assets. |
| AluK Home configurator — https://alukhome.com/ind/en-in/3d-window-configurator | User-driven window configuration, dimensions/options, room context and quote workflow. | Guided configuration for a small subset of verified options; capture user's selected configuration in quote request. | Any unsupported dimensions, color palettes, saving logic or manufacturing promise. |
| Vitraz configurator — https://www.vitraz.com/configurator/ | Live product configuration around glass, hardware, finish and opening type. | Progressive configuration form tied to explicit product variants. Use only confirmed options and validation ranges. | Proprietary UI or product geometry; don't fake model parametrics. |
| LAMILUX building configurator — https://www.lamiq.pl/en/configurator/buildings | Stepwise building/system parameter selection. | Use a simplified guided project brief that filters system families; describe suggestions as leads, not engineering advice. | Their building model, proprietary parameter logic or unverified calculations. |
| Schüco virtual showroom — https://specials.schueco.com/polymer_highlights/web2/polymer_highlights_en/01_section_service.html | Architectural-context product demonstration and clear spatial product relationships. | 2.5D building explorer to connect facade zones with BİRİZ categories. | Schüco assets/branding or any implication the named third-party visualization belongs to BİRİZ. |
| FINKO Design Studio — https://finko.eu/design-studio-en/ | A guided design/configuration experience that can lead to enquiry. | A concise needs-finder / quote builder, localized in AZ/EN/RU. | Exact visual identity or unsupported technical recommendation logic. |

## Prioritized learnings

1. A real, validated cross-section viewer is more useful than a decorative 3D scene.
2. Product option controls must reflect valid combinations and disclose when a choice requires engineer review.
3. 3D should support understanding and quote preparation, never replace official technical drawings or product datasheets.
4. Show product within architecture only when the image/model rights are clear and the context is labelled illustrative where appropriate.
5. Every visual interaction needs a non-3D equivalent for touch, accessibility, low-end devices and reduced-motion users.

## Technical implementation references

- Three.js GLTF loader: https://threejs.org/docs/pages/GLTFLoader.html
- React Three Fiber model loading: https://r3f.docs.pmnd.rs/tutorials/loading-models
- React Three Fiber performance: https://r3f.docs.pmnd.rs/advanced/scaling-performance
- Google Search Central localized versions: https://developers.google.com/search/docs/specialty/international/localized-versions
- web.dev performance guidance: https://web.dev/performance
