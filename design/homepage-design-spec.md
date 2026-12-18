# Homepage UX and visual specification

## 1. Header

Transparent over hero where contrast allows; becomes solid graphite/mineral surface after scroll. Original approved BİRİZ logo, restrained primary nav, AZ/EN/RU switcher and high-visibility “Request a quote” action. On mobile: compact header, full-screen accessible navigation, visible language switcher and sticky contact CTA where it does not obscure content.

## 2. Hero (P0)

- Desktop composition: 65–75% visual field, 25–35% typography/CTA area; allow alternative alignment based on chosen photograph.
- Background: rights-cleared architectural frame with visible aluminium/glass detail. Prefer a short muted loop only if original/licensed video exists; otherwise a still with subtle parallax.
- Copy: one clear positioning statement (e.g. “Aluminium systems for considered architecture”), one supporting sentence describing verified system range, primary “Explore systems” and secondary “Discuss a project”. Treat copy as draft until owner approval.
- Avoid autoplay sound. Respect reduced motion; provide poster image and static fallback.

## 3. Interactive system finder (P0)

Six category tiles as editorial panels, not repetitive cards. Each panel uses a distinct crop/detail and a short category explanation. Populated categories navigate to catalogue; empty Roof Skylight/Railing should only be visible after business decision and must not imply product availability.

## 4. Building explorer (P1)

2.5D/isometric building illustration with semantic hotspots. Selecting a zone focuses/labels it, reveals a short function explanation and links to the corresponding system/category. Use a crisp high-quality SVG/Canvas/Three.js illustration with realistic proportions. It is an educational locator, not a real BİRİZ completed project. Keyboard alternative: a list of all zones.

## 5. Featured products (P0)

Show a small curated group; prioritize products with adequate source data and approved imagery. Use product code, one verifiable differentiator and direct detail link. Do not put unsupported performance badges on cards.

## 6. Engineering anatomy (P1)

One verified profile cross-section with selectable parts: aluminium section, thermal barrier, glazing, gasket and bead. Provide labels and text equivalents. Until official vector/CAD geometry is received, display a clearly labelled schematic illustration, not an exact product model.

## 7. Applications/editorial (P1)

Architectural photo strip with caption, rights/attribution metadata and no “BİRİZ project” claim unless client verifies. Use images of real product context rather than abstract stock.

## 8. Process / quote (P0)

Simple 3-stage engagement process only after business confirms it (e.g. Discover → Technical review → Enquiry). Request-quote section should pass category/product context into form and WhatsApp fallback.

## 9. Footer (P0)

Approved phone, email, address, working hours, official social links, locale links, legal links and newsletter only if its backend/privacy requirements are satisfied. Remove unresolved placeholder contact content from production.

## Responsive behavior

- Tablet: simplify 3D scene to 2.5D or static image with selectable category list.
- Mobile: replace drag/hover interactions with tap controls and stacked content; do not require WebGL to reach products or contact.
- No horizontal overflow; maintain contrast and type scale.
