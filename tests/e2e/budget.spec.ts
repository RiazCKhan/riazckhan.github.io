// AC-04.41 · Speed budget (D71): the JavaScript each page loads, gzip-compressed, is at most 80 KB.
import { test, expect } from '@playwright/test';
import { gzipSync } from 'node:zlib';
import { existsSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const LIMIT = 80 * 1024;
const pages = (dir: string, base = ''): string[] =>
  readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) return f === '_astro' ? [] : pages(p, `${base}/${f}`);
    return f === 'index.html' ? [`${base}/`] : [];
  });

// The page list comes from the default test build. Playwright builds it before loading tests on a normal run;
// in list or UI mode on a fresh clone it may not exist yet, so the list starts empty instead of failing to load.
for (const path of [...(existsSync('dist-test') ? pages('dist-test') : []), '/no-such-address/']) {
  test(`AC-04.41 · ${path} sends at most 80 KB of JavaScript`, async ({ page }) => {
    let total = 0;
    const bodies: Promise<void>[] = [];
    page.on('response', (r) => {
      if (r.request().resourceType() === 'script') bodies.push(r.body().then((b) => { total += gzipSync(b).length; }));
    });
    await page.goto(path, { waitUntil: 'networkidle' });
    await Promise.all(bodies);
    const inline = await page.evaluate(() => [...document.scripts].filter((s) => !s.src).map((s) => s.textContent ?? '').join(''));
    total += gzipSync(inline).length;
    expect(total).toBeLessThanOrEqual(LIMIT);
  });
}
