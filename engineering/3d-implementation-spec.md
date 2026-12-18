# 3D and interactive visualization specification

## Asset truth levels

1. **Official model:** manufacturer/BİRİZ-approved engineering model with revision, scale, unit system and display license.
2. **Approved visualization:** 3D artwork approved for marketing, not necessarily suitable for engineering measurement.
3. **Illustrative model:** procedural/non-engineering representation; must be labelled illustrative and never used to prove technical fit/performance.
4. **Raster render/diagram:** single image; supports zoom/callouts only, not real rotation.

No GLB/GLTF/OBJ/FBX/CAD source model was verified during this audit.

## P0 fallback

Build crisp zoomable 2D product media and SVG cross-section annotations for the products with approved drawings. If no approved drawing exists, render an editorial callout layout around the existing raster asset, clearly marking it as a product illustration. Maintain alt text and a text component list.

## P1 building explorer

Start with a lightweight vector or layered 2.5D illustration. The user selects a building zone, which reveals category function and links to the catalogue. It must not suggest the pictured building is a completed BİRİZ project.

## P2 true 3D pipeline

- Request official models with product code, revision, unit scale, axes, material mapping, texture licenses and model accuracy declaration.
- Convert to optimized GLB/GLTF; simplify mesh and texture sizes; consider Draco/Meshopt only if load-time benefit outweighs decode cost.
- Use lazy loading, dynamic imports, suspense/loading state, error boundary, device-aware quality and context-loss recovery.
- Provide static poster and accessible HTML controls.
- Use real engineering annotations with source document and model revision in internal metadata.

## Performance targets

Define budgets from repository baseline and target devices. Aim for a lightweight initial route; avoid downloading any 3D model before user reaches the scene or explicitly opens it. Avoid high-resolution texture packs on mobile. Monitor frame time and GPU memory, not just JavaScript bundle size.
