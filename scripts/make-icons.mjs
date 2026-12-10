// Builds every icon and the share image from assets/logo-source.png. Run: npm run icons
import sharp from 'sharp';
import { writeFileSync } from 'node:fs';
const src = 'assets/logo-source.png';
const bg = '#151515';
// Small icons: the gold "A" from the logo, because the full wordmark is unreadable at tab size.
const crop = { left: 84, top: 28, width: 118, height: 118 };
const mark = (size) => sharp(src).extract(crop).resize(size, size, { kernel: 'lanczos3' }).sharpen().png({ palette: true }).toBuffer();
const full = async (w, h, logoW) => {
  const logo = await sharp(src).resize(logoW).toBuffer();
  return sharp({ create: { width: w, height: h, channels: 3, background: bg } }).composite([{ input: logo, gravity: 'centre' }]);
};
const sizes = [16, 32, 48];
const pngs = await Promise.all(sizes.map(mark));
const head = Buffer.alloc(6 + 16 * sizes.length);
head.writeUInt16LE(1, 2); head.writeUInt16LE(sizes.length, 4);
let offset = head.length;
sizes.forEach((s, i) => {
  const o = 6 + 16 * i;
  head[o] = s; head[o + 1] = s;
  head.writeUInt16LE(1, o + 4); head.writeUInt16LE(32, o + 6);
  head.writeUInt32LE(pngs[i].length, o + 8); head.writeUInt32LE(offset, o + 12);
  offset += pngs[i].length;
});
writeFileSync('public/favicon.ico', Buffer.concat([head, ...pngs]));
writeFileSync('public/favicon-96.png', await mark(96));
writeFileSync('public/apple-touch-icon.png', await mark(180));
writeFileSync('public/icon-192.png', await mark(192));
await (await full(512, 512, 470)).png({ palette: true }).toFile('public/icon-512.png');
await (await full(1200, 630, 900)).jpeg({ quality: 86 }).toFile('public/og-image.jpg');
