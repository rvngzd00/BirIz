# Asset retrieval status and limitations

The audit could inspect several public media URLs and identify the visible Burak Aluminium watermark on product renders, but the runtime's direct network fetch failed at DNS resolution. Consequently no original logo, favicon, or media binary has been placed into this ZIP. This is intentionally disclosed; the manifest marks files as pending instead of implying a download succeeded.

## Exact observed media URLs

See `media-manifest.csv`. The downloader only targets the eight exact image URLs supplied/observed in research; it does not guess logo paths. Run the provided script from a network-enabled machine:

```bash
node scripts/download-legacy-assets.mjs
```

Then inspect the downloaded files for dimensions, quality, watermark, rights, duplicates and correct product association. Update the manifest with actual file size, SHA-256 and local path. Do not treat successful HTTP retrieval as a license to use an image.

## Logo/favicons still required

Ask BİRİZ for approved logo assets. If crawling the live site later, inspect actual source declarations and network requests for `img`, SVG, `srcset`, CSS `background-image`, Open Graph and `rel=icon` entries. Save only exact discovered URLs. Derive favicon only from the approved original logo.

## No verified 3D source files

No GLB/GLTF/OBJ/FBX/CAD/BIM profile model was verified or retrieved. Do not simulate a 360° technical model from a single raster render.

## Rebuild addendum

The later network-enabled run retrieved and decoded all eight files. The [manifest](media-manifest.csv) supersedes the earlier download status. These eight assets are kept outside public media while rights are pending.
