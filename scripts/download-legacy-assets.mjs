/**
 * Downloads only exact legacy asset URLs observed in this audit.
 * Run from a network-enabled environment: node scripts/download-legacy-assets.mjs
 * This script does NOT discover/guess logos, icons, source maps or hidden assets.
 */
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { createHash } from 'node:crypto';

const assets = [
  ['https://biriz.az/storage/129/BM-83-1.png', 'assets/product-images/BM-83-1.png'],
  ['https://biriz.az/storage/130/BM-72-1.png', 'assets/product-images/BM-72-1.png'],
  ['https://biriz.az/storage/144/BS-66.png', 'assets/product-images/BS-66.png'],
  ['https://biriz.az/storage/145/S4000.png', 'assets/product-images/S4000.png'],
  ['https://biriz.az/storage/149/BOB.png', 'assets/product-images/BOB.png'],
  ['https://biriz.az/storage/90/1071-ankara.webp', 'assets/architectural-images/1071-ankara.webp'],
  ['https://biriz.az/storage/89/haydaraliyevkulturmerkezi-azerbaycan.webp', 'assets/architectural-images/haydaraliyevkulturmerkezi-azerbaycan.webp'],
  ['https://biriz.az/storage/116/visualisation-schuco-patio-door.webp', 'assets/legacy-images/visualisation-schuco-patio-door.webp'],
];

for (const [url, relativePath] of assets) {
  const target = join(process.cwd(), relativePath);
  try {
    const response = await fetch(url, { redirect: 'follow', signal: AbortSignal.timeout(20000) });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const bytes = Buffer.from(await response.arrayBuffer());
    if (!bytes.length) throw new Error('Empty response');
    await mkdir(dirname(target), { recursive: true });
    await writeFile(target, bytes);
    const sha256 = createHash('sha256').update(bytes).digest('hex');
    console.log(`DOWNLOADED ${relativePath} (${bytes.length} bytes, sha256=${sha256})`);
  } catch (error) {
    console.error(`FAILED ${url}: ${error.message}`);
  }
}
console.log('Update assets/media-manifest.csv with measured dimensions, hashes, rights review and final status.');
