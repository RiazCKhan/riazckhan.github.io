// 07 · Content: the content check, optional resume links (D78), screenshot alt text, 2x images, CI builds
// the real content. Proof-breaks are listed in 07 (P6).
import { test, expect } from '@playwright/test';
import { execFileSync } from 'node:child_process';
import { rmSync, mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { use, ZERO } from './sizes';

test.use(use('S9'));

// Runs the built-site check on a folder; returns whether it passed and what it printed.
const checkBuilt = (dir: string) => {
  try {
    execFileSync('node', ['scripts/check-built.mjs', dir], { stdio: 'pipe' });
    return { ok: true, out: '' };
  } catch (e: any) {
    return { ok: false, out: String(e.stderr) };
  }
};

test('AC-07.1 · a page with a second top-level heading fails the built-site check', () => {
  const dir = `tests/.generated/check-h1-${test.info().project.name}`; // one folder per browser run
  rmSync(dir, { recursive: true, force: true });
  mkdirSync(`${dir}/blog/a-post`, { recursive: true });
  writeFileSync(`${dir}/blog/a-post/index.html`, '<h1 id="window-title">A post</h1><h1>From the content</h1>');
  try {
    const r = checkBuilt(dir);
    expect(r.ok).toBe(false);
    expect(r.out).toContain('a-post');
    expect(r.out).toContain('top-level headings');
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
test('AC-07.2 · the default test build passes, though a post has "# " inside a code block', () => {
  expect(readFileSync('tests/fixtures/content/default/posts/newest-post.md', 'utf8')).toMatch(/^# a shell comment/m);
  expect(checkBuilt('dist-test')).toEqual({ ok: true, out: '' });
});

test('AC-07.3 · no LinkedIn link when it is not set', async ({ page }) => {
  await page.goto(`${ZERO}/resume/`); await expect(page.getByTestId('resume-link-github')).toBeVisible();
  await expect(page.getByTestId('resume-link-linkedin')).toHaveCount(0);
});
test('AC-07.4 · no email link when it is not set', async ({ page }) => {
  await page.goto(`${ZERO}/resume/`); await expect(page.getByTestId('resume-link-github')).toBeVisible();
  await expect(page.getByTestId('resume-link-email')).toHaveCount(0);
});
test('AC-07.5 · the GitHub link is still shown', async ({ page }) => {
  await page.goto(`${ZERO}/resume/`); await expect(page.getByTestId('resume-link-github')).toBeVisible();
});

test('AC-07.6 · screenshot alt text comes from the content', async ({ page }) => {
  await page.goto('/projects/atlas/');
  await expect(page.getByTestId('project-screenshots').locator('img')).toHaveAttribute('alt', 'Atlas home screen');
});
test('AC-07.7 · a PNG icon is also served at 2x', async ({ page }) => {
  await page.goto('/');
  const srcset = await page.locator('[data-app="project"][data-id="zephyr"] img').getAttribute('srcset');
  expect(srcset ?? '').toMatch(/\s2x(,|$)/);
});

test('AC-07.9 · a PNG icon is also served at 2x on the project page', async ({ page }) => {
  await page.goto('/projects/zephyr/');
  expect((await page.getByTestId('project-icon-image').getAttribute('srcset')) ?? '').toMatch(/\s2x(,|$)/);
});
test('AC-07.10 · an SVG icon is served once (no 2x copy)', async ({ page }) => {
  await page.goto('/');
  const img = page.locator('[data-app="project"][data-id="atlas"] img');
  await expect(img).toHaveAttribute('src', /\.svg$/);
  expect(await img.getAttribute('srcset')).toBeNull();
});
test('AC-07.8 · CI builds the real content before the checks', () => {
  const wf = readFileSync('.github/workflows/test.yml', 'utf8');
  // Only real steps count, not commented-out ones.
  const build = wf.search(/^\s*- run: npm run build(\s|#|$)/m), checks = wf.search(/^\s*- run: npx playwright test\b/m);
  expect(build).toBeGreaterThan(-1);
  expect(build).toBeLessThan(checks);
});
