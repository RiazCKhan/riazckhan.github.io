// Launch smoke check (08): the real build, with the real content, served as it will be published.
// Page, link and image lists come from the build itself, so the checks follow the content as Riaz changes it.
import { test, expect } from '@playwright/test';
import { gzipSync } from 'node:zlib';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { REAL } from './sizes';

const DIR = 'dist';
const pages = (dir: string, base = ''): string[] =>
  readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) return f === '_astro' ? [] : pages(p, `${base}/${f}`);
    return f === 'index.html' ? [`${base}/`] : [];
  });
// Playwright builds dist/ before loading tests on a normal run; in list or UI mode on a fresh clone it may not exist yet.
const PAGES = existsSync(DIR) ? pages(DIR) : [];

test.describe('real build', () => {
  test.use({ baseURL: REAL });

  test('AC-08.1 · the real build has pages', () => { expect(PAGES).toContain('/'); });

  for (const path of PAGES) {
    test(`AC-08.2 · ${path} opens a window with a title`, async ({ page }) => {
      const res = await page.goto(path);
      expect(res?.status()).toBe(200);
      await expect(page.getByTestId('window')).toBeVisible();
      await expect(page.getByTestId('window-title')).toHaveText(/\S/);
    });

    test(`AC-08.3 · ${path} · every internal link and image answers 200`, async ({ page, request }) => {
      await page.goto(path);
      const urls: string[] = await page.evaluate(() => {
        const out = new Set<string>();
        for (const a of document.querySelectorAll<HTMLAnchorElement>('a[href]')) if (a.origin === location.origin) out.add(a.pathname);
        for (const img of document.querySelectorAll<HTMLImageElement>('img')) {
          out.add(new URL(img.getAttribute('src')!, location.href).pathname);
          for (const c of (img.getAttribute('srcset') ?? '').split(',').map((s) => s.trim().split(/\s+/)[0]).filter(Boolean)) out.add(new URL(c, location.href).pathname);
        }
        return [...out];
      });
      expect(urls.length).toBeGreaterThan(0);
      const bad: string[] = [];
      for (const u of urls) { const r = await request.get(u); if (r.status() !== 200) bad.push(`${u} → ${r.status()}`); }
      expect(bad).toEqual([]);
    });

    test(`AC-08.4 · ${path} sends at most 80 KB of JavaScript`, async ({ page }) => {
      let total = 0;
      const bodies: Promise<void>[] = [];
      page.on('response', (r) => {
        if (r.request().resourceType() === 'script') bodies.push(r.body().then((b) => { total += gzipSync(b).length; }));
      });
      await page.goto(path, { waitUntil: 'networkidle' });
      await Promise.all(bodies);
      const inline = await page.evaluate(() => [...document.scripts].filter((s) => !s.src).map((s) => s.textContent ?? '').join(''));
      total += gzipSync(inline).length;
      expect(total).toBeLessThanOrEqual(80 * 1024);
    });

    test(`AC-08.5 · ${path} requests nothing from another site`, async ({ page }) => {
      const other: string[] = [];
      page.on('request', (r) => { if (new URL(r.url()).origin !== REAL) other.push(r.url()); });
      await page.goto(path, { waitUntil: 'networkidle' });
      expect(other).toEqual([]);
    });
  }
});

// The publish workflow, read as real steps (comments stripped, P11).
const steps = (file: string) =>
  readFileSync(file, 'utf8').split('\n').map((l) => l.replace(/(^|\s)#.*$/, '')).filter((l) => l.trim());
const block = (lines: string[], key: string, indent: number) => {
  const start = lines.findIndex((l) => l === `${' '.repeat(indent)}${key}:`);
  if (start < 0) return [];
  const end = lines.findIndex((l, i) => i > start && l.length - l.trimStart().length <= indent);
  return lines.slice(start + 1, end < 0 ? undefined : end);
};

test('AC-08.6 · publishing runs the checks first and publishes the real build', () => {
  const jobs = block(steps('.github/workflows/deploy.yml'), 'jobs', 0);
  const testJob = block(jobs, 'test', 2), build = block(jobs, 'build', 2);
  expect(testJob.map((l) => l.trim())).toContain('uses: ./.github/workflows/test.yml');
  expect(build.map((l) => l.trim())).toContain('needs: test');
  expect(build.map((l) => l.trim())).toContain('- run: npm run build');
  expect(build.map((l) => l.trim())).toContain('path: dist');
});

test('AC-08.7 · until go-live, publishing runs only when started by hand', () => {
  const on = block(steps('.github/workflows/deploy.yml'), 'on', 0).map((l) => l.trim());
  expect(on).toEqual(['workflow_dispatch:']);
});
