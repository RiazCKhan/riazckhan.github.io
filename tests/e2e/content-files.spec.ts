// 07 · Content: the content check, optional resume links (D78), screenshot alt text, 2x images, CI builds
// the real content. Proof-breaks are listed in 07 (P6).
import { test, expect } from '@playwright/test';
import { execFileSync } from 'node:child_process';
import { cpSync, rmSync, writeFileSync, readFileSync } from 'node:fs';
import { use, ZERO } from './sizes';

test.use(use('S9'));

// Runs the content check on a copy of the default test content whose newest post gets `body`.
const checkWith = (name: string, body: string) => {
  const dir = `tests/.generated/check-${name}-${test.info().project.name}`; // one folder per browser run
  rmSync(dir, { recursive: true, force: true });
  cpSync('tests/fixtures/content/default', dir, { recursive: true });
  writeFileSync(`${dir}/posts/newest-post.md`, `---\ntitle: T\ndate: "2026-11-01"\n---\n${body}\n`);
  try {
    execFileSync('node', ['scripts/check-content.mjs'], { env: { ...process.env, CONTENT_DIR: dir }, stdio: 'pipe' });
    return { ok: true, out: '' };
  } catch (e: any) {
    return { ok: false, out: String(e.stderr) };
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
};

test('AC-07.1 · a "# " heading fails the content check, naming the file', () => {
  const r = checkWith('h1', 'Text.\n\n# A top-level heading\n\nMore.');
  expect(r.ok).toBe(false);
  expect(r.out).toContain('newest-post.md');
});
test('AC-07.2 · "# " inside a code block passes the content check', () => {
  const r = checkWith('code', 'Text.\n\n```sh\n# a shell comment\n```\n\n~~~\n# another\n~~~\n');
  expect(r.ok).toBe(true);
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

test('AC-07.8 · CI builds the real content before the checks', () => {
  const wf = readFileSync('.github/workflows/test.yml', 'utf8');
  // Only real steps count, not commented-out ones.
  const build = wf.search(/^\s*- run: npm run build\b/m), checks = wf.search(/^\s*- run: npx playwright test\b/m);
  expect(build).toBeGreaterThan(-1);
  expect(build).toBeLessThan(checks);
});
