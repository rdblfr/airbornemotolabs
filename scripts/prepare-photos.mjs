// Resizes job photos for the web and strips all metadata, including GPS location.
// Run: npm run photos -- "C:/path/to/original/photos"
import sharp from 'sharp';
import { readdirSync, mkdirSync } from 'node:fs';
import { join, parse } from 'node:path';
const from = process.argv[2];
if (!from) { console.error('Give the folder that holds the original photos.'); process.exit(1); }
mkdirSync('public/photos', { recursive: true });
for (const f of readdirSync(from).filter((f) => /\.(jpe?g|png|webp|heic|heif)$/i.test(f))) {
  const out = `public/photos/${parse(f).name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.webp`;
  try {
    const i = await sharp(join(from, f)).rotate().resize({ width: 1400, height: 1400, fit: 'inside', withoutEnlargement: true }).webp({ quality: 76 }).toFile(out);
    console.log(`${f} -> ${out} (${i.width}x${i.height}, ${Math.round(i.size / 1024)} KB)`);
  } catch (e) { console.error(`SKIPPED ${f}: ${e.message}`); process.exitCode = 1; }
}
