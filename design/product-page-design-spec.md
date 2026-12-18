# Product detail page UX specification

## Page template

1. Breadcrumb: Home / Products / Category / Product code.
2. Product identity: approved title/code, category, concise approved summary and availability of documentation.
3. Main visual: large source-approved render/diagram. If a static raster exists, label it a product illustration; do not imply 360° rotation.
4. Viewer controls: rotate only for real GLB/GLTF/CAD-derived approved model; otherwise provide zoomable 2D and labelled callouts.
5. Technical snapshot: only non-null, validated source attributes. Show units, ranges and variant distinctions.
6. System anatomy: component diagram with selectable annotations; distinguish schematic from engineering drawing.
7. Application/benefit narrative: only facts backed by official documentation or approved marketing copy.
8. Opening/configuration options: show only verified variants; prevent unsupported combinatorial choices.
9. Downloads: list real datasheet, installation guide, CAD/BIM and test report only when uploaded and approved.
10. Related products: same category or owner-approved alternatives; no automated suitability guarantee.
11. Request a quote: prefill product ID and locale; collect only necessary project data.
12. WhatsApp: show only verified contact number and a prefilled contextual message.
13. FAQ: product-specific questions only after approval.

## Technical table behavior

Use consistent labels and units. Preserve ranges and `less than` signs. If a field differs by variant, display separate variant rows. If no source value exists, omit it from the public page; never show fake “—” values as if validated. Provide a timestamp/revision for downloadable documents.

## 3D accuracy rules

- A single PNG is never a 360° model.
- A procedural model must be labelled “illustrative visualisation” and cannot substantiate fit/performance claims.
- Exact engineering geometry requires manufacturer-approved GLB/GLTF/CAD plus dimensions, revision and display permission.
- A technical viewer must link to the source file/version in internal metadata.
