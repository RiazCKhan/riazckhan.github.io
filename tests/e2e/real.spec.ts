// Launch smoke check (08): the real build, with the real content, served as it will be published.
// Page, link and file lists come from the build itself, so the checks follow the content as Riaz changes it.
import { test, expect } from '@playwright/test';
import { gzipSync } from 'node:zlib';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { REAL } from './sizes';

const DIR = 'dist';
const walk = (dir: string): string[] =>
  readdirSync(dir).flatMap((f) => (statSync(join(dir, f)).isDirectory() ? walk(join(dir, f)) : [join(dir, f)]));
// Playwright builds dist/ before loading tests on a normal run; in list or UI mode on a fresh clone it may not exist yet.
const FILES = existsSync(DIR) ? walk(DIR) : [];
const PAGES = FILES.filter((f) => f.endsWith('/index.html') && !f.includes('/_astro/'))
  .map((f) => f.slice(DIR.length, -'index.html'.length));
const UNKNOWN = '/no-such-address/';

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
  }

  test(`AC-08.6 · an unknown address answers 404 and shows the Not found window`, async ({ page }) => {
    const res = await page.goto(UNKNOWN);
    expect(res?.status()).toBe(404);
    await expect(page.getByTestId('window-title')).toHaveText('Not found');
  });

  for (const path of [...PAGES, UNKNOWN]) {
    test(`AC-08.3 · ${path} · every same-site link and file answers 200`, async ({ page, request }) => {
      const failed: string[] = [];
      page.on('response', (r) => { if (r.status() >= 400 && r.url() !== new URL(path, REAL).href) failed.push(`${r.url()} → ${r.status()}`); });
      await page.goto(path, { waitUntil: 'networkidle' });
      // Files a page names but may not fetch on load (favicons, other sizes in srcset, links): request each one.
      const urls: string[] = await page.evaluate(() => {
        const out = new Set<string>();
        const add = (u: string | null) => {
          if (!u || u.startsWith('data:') || u.startsWith('#')) return;
          const url = new URL(u, location.href);
          if (url.origin === location.origin) out.add(url.pathname);
        };
        const srcset = (v: string | null) => (v ?? '').split(',').map((s) => s.trim().split(/\s+/)[0]).forEach(add);
        document.querySelectorAll('a[href]').forEach((a) => add(a.getAttribute('href')));
        document.querySelectorAll('link[href]').forEach((l) => add(l.getAttribute('href')));
        document.querySelectorAll('script[src]').forEach((s) => add(s.getAttribute('src')));
        document.querySelectorAll('img').forEach((i) => { add(i.getAttribute('src')); srcset(i.getAttribute('srcset')); });
        document.querySelectorAll('source[srcset]').forEach((s) => srcset(s.getAttribute('srcset')));
        return [...out];
      });
      expect(urls.length).toBeGreaterThan(0);
      for (const u of urls) { const r = await request.get(u); if (r.status() !== 200) failed.push(`${u} → ${r.status()}`); }
      expect(failed).toEqual([]);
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

  // AC-08.5 sees only what loads at one size; this reads every built file, so phone-only CSS and lazy files count too.
  test('AC-08.7 · no built file refers to a file on another site', () => {
    expect(FILES.length).toBeGreaterThan(0);
    const bad: string[] = [];
    const other = /^(https?:)?\/\//;
    for (const f of FILES) {
      const text = /\.(html|css|js)$/.test(f) ? readFileSync(f, 'utf8') : '';
      if (f.endsWith('.html')) {
        // Every tag except links to follow (<a>) that names a file by src, srcset or href.
        for (const tag of text.matchAll(/<(?!a[\s>])(\w+)\b[^>]*>/g))
          for (const attr of tag[0].matchAll(/\b(src|srcset|href)="([^"]*)"/g))
            if (attr[2].split(',').some((c) => other.test(c.trim()))) bad.push(`${f}: ${tag[0].slice(0, 80)}`);
      }
      if (/\.(html|css)$/.test(f))
        for (const m of text.matchAll(/url\(\s*['"]?((https?:)?\/\/[^'")]+)|@import\s+(url\()?['"]?((https?:)?\/\/[^'")\s;]+)/g)) bad.push(`${f}: ${m[0]}`);
      if (f.endsWith('.js'))
        // XML namespace names (http://www.w3.org/…) are labels, not requests.
        for (const m of text.matchAll(/["'`](https?:)?\/\/(?!www\.w3\.org\/)[^"'`]+/g)) bad.push(`${f}: ${m[0].slice(0, 80)}`);
    }
    expect(bad).toEqual([]);
  });
});

// The workflows, read as real lines (comments and trailing spaces stripped, P11).
const lines = (file: string) =>
  readFileSync(file, 'utf8').split('\n').map((l) => l.replace(/(^|\s)#.*$/, '').trimEnd()).filter((l) => l.trim());
const indent = (l: string) => l.length - l.trimStart().length;
const block = (ls: string[], key: string, at: number) => {
  const start = ls.findIndex((l) => indent(l) === at && new RegExp(`^["']?${key}["']?:`).test(l.trim()));
  if (start < 0) return { inline: '', body: [] as string[] };
  const end = ls.findIndex((l, i) => i > start && indent(l) <= at);
  return { inline: ls[start].trim().replace(/^[^:]+:\s*/, ''), body: ls.slice(start + 1, end < 0 ? undefined : end) };
};
const list = (v: string) => v.replace(/^\[|\]$/g, '').split(',').map((s) => s.trim().replace(/^["']|["']$/g, '')).filter(Boolean);
// The trigger names under `on:`, whether written inline (`on: [a, b]`, `on: a`) or as a block.
const triggers = (file: string) => {
  const { inline, body } = block(lines(file), 'on', 0);
  if (inline) return list(inline);
  const at = Math.min(...body.map(indent));
  return body.filter((l) => indent(l) === at).map((l) => l.trim().replace(/^["']?([^"':]+)["']?:.*$/, '$1'));
};
const field = (body: string[], key: string) => {
  const at = Math.min(...body.map(indent));
  const l = body.find((x) => indent(x) === at && x.trim().startsWith(`${key}:`));
  return l === undefined ? undefined : l.trim().slice(key.length + 1).trim();
};

test('AC-08.8 · publishing runs the checks first and publishes the real build', () => {
  const jobs = block(lines('.github/workflows/deploy.yml'), 'jobs', 0).body;
  const testJob = block(jobs, 'test', 2).body, build = block(jobs, 'build', 2).body, deploy = block(jobs, 'deploy', 2).body;
  expect(field(testJob, 'uses')).toBe('./.github/workflows/test.yml');
  expect(list(field(build, 'needs') ?? '')).toContain('test');
  // The only condition allowed on the build job is "on main"; anything else (e.g. always()) could skip the checks.
  expect(field(build, 'if') ?? "github.ref == 'refs/heads/main'").toBe("github.ref == 'refs/heads/main'");
  expect(build.map((l) => l.trim())).toContain('- run: npm run build');
  expect(build.map((l) => l.trim())).toContain('path: dist');
  expect(list(field(deploy, 'needs') ?? '')).toContain('build');
});

test('AC-08.9 · until go-live, publishing runs only when started by hand', () => {
  expect(triggers('.github/workflows/deploy.yml')).toEqual(['workflow_dispatch']);
});
