# Asset optimization plan

1. Inventory source files; hash and deduplicate only after preserving provenance.
2. Separate logos, product renders, technical drawings, editorial architecture, video and 3D model assets.
3. Obtain written rights/usage approval, including manufacturer marks and third-party project photos.
4. Generate responsive raster sizes; use AVIF/WebP where browser support and pipeline allow, keep original source archive.
5. SVG: sanitize, remove unnecessary metadata, retain accessibility title/description and avoid unsupported external references.
6. 3D: GLB/GLTF, mesh/texture optimization, LODs, compressed textures when supported, poster image.
7. Use `srcset`/`sizes`, lazy load below-the-fold content, eager-prioritize only the main LCP image.
8. Record dimensions, bytes, SHA-256, license, source URL, crop, alt text and intended usage in media manifest.
9. Keep product asset names linked to stable product IDs; do not use filename heuristics as truth.
10. Confirm all placeholder/third-party assets are excluded from final deploy.
