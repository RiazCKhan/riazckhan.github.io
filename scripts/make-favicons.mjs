// Makes the PNG favicons from public/favicon.svg (D79, 05). Run once after changing the SVG:
//   node scripts/make-favicons.mjs
// The outputs are committed, so the build doesn't depend on this script. Uses sharp, which Astro
// already installs for its image processing (no extra package).
import sharp from 'sharp';
import { readFileSync, writeFileSync } from 'node:fs';

const svg = readFileSync('public/favicon.svg', 'utf8');
// iPhones round the corners themselves and show transparency as black: use a square, filled background.
const square = Buffer.from(svg.replace(/ rx="\d+"/, ''));

writeFileSync('public/apple-touch-icon.png', await sharp(square, { density: 300 }).resize(180, 180).png().toBuffer());

// favicon.ico: one 32px PNG inside an ICO container (supported by every browser that asks for /favicon.ico).
const png = await sharp(Buffer.from(svg), { density: 300 }).resize(32, 32).png().toBuffer();
const head = Buffer.alloc(22);
head.writeUInt16LE(0, 0); head.writeUInt16LE(1, 2); head.writeUInt16LE(1, 4); // reserved, type icon, 1 image
head.writeUInt8(32, 6); head.writeUInt8(32, 7); head.writeUInt8(0, 8); head.writeUInt8(0, 9); // 32×32, no palette
head.writeUInt16LE(1, 10); head.writeUInt16LE(32, 12); // planes, bits per pixel
head.writeUInt32LE(png.length, 14); head.writeUInt32LE(22, 18); // size, offset
writeFileSync('public/favicon.ico', Buffer.concat([head, png]));
console.log('Wrote public/apple-touch-icon.png and public/favicon.ico');
