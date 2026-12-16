// Makes the PNG favicons from public/favicon.svg (D79, 05). Run once after changing the SVG:
//   node scripts/make-favicons.mjs
// The outputs are committed, so the build doesn't depend on this script. It renders the SVG in
// Playwright's Chromium (already a dev dependency), so no image package is needed.
import { chromium } from '@playwright/test';
import { readFileSync, writeFileSync } from 'node:fs';

const svg = readFileSync('public/favicon.svg', 'utf8');
const browser = await chromium.launch();
const render = async (source, size) => {
  const page = await browser.newPage({ viewport: { width: size, height: size } });
  const src = `data:image/svg+xml;base64,${Buffer.from(source).toString('base64')}`;
  await page.setContent(`<html><body style="margin:0"><img src="${src}" width="${size}" height="${size}" style="display:block"></body></html>`);
  await page.locator('img').evaluate((img) => img.decode());
  const png = await page.screenshot({ omitBackground: true, clip: { x: 0, y: 0, width: size, height: size } });
  await page.close();
  return png;
};

// iPhones round the corners themselves and show transparency as black: use a square, filled background.
writeFileSync('public/apple-touch-icon.png', await render(svg.replace(/ rx="\d+"/, ''), 180));

// favicon.ico: one 32px PNG inside an ICO container (supported by every browser that asks for /favicon.ico).
const png = await render(svg, 32);
await browser.close();
const head = Buffer.alloc(22);
head.writeUInt16LE(0, 0); head.writeUInt16LE(1, 2); head.writeUInt16LE(1, 4); // reserved, type icon, 1 image
head.writeUInt8(32, 6); head.writeUInt8(32, 7); head.writeUInt8(0, 8); head.writeUInt8(0, 9); // 32×32, no palette
head.writeUInt16LE(1, 10); head.writeUInt16LE(32, 12); // planes, bits per pixel
head.writeUInt32LE(png.length, 14); head.writeUInt32LE(22, 18); // size, offset
writeFileSync('public/favicon.ico', Buffer.concat([head, png]));
console.log('Wrote public/apple-touch-icon.png and public/favicon.ico');
