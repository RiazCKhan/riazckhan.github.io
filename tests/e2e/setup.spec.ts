// Section 2 checks: the built site, tokens, fonts, meta tags, the PDF and Not found.
// Each test names the check it proves (05, 01, 03). Proof-breaks are listed in 06-tech-stack.md (P6).
import { test, expect } from '@playwright/test';

const S9 = { width: 1280, height: 800 };
const S2 = { width: 390, height: 844 };

test('AC-05.9 · S9 · no font file is requested', async ({ page }) => {
  await page.setViewportSize(S9);
  const fonts: string[] = [];
  page.on('request', (r) => { if (/\.(woff2?|ttf|otf)(\?|$)/i.test(r.url())) fonts.push(r.url()); });
  await page.goto('/', { waitUntil: 'networkidle' });
  expect(fonts).toEqual([]);
});

test('AC-05.13 · S9 · --color-bg on html computes to #0B0F0C', async ({ page }) => {
  await page.setViewportSize(S9);
  await page.goto('/');
  const bg = await page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--color-bg').trim());
  expect(bg.toUpperCase()).toBe('#0B0F0C');
});

test('AC-01.21 · S2 · viewport meta has width=device-width', async ({ page }) => {
  await page.setViewportSize(S2);
  await page.goto('/');
  await expect(page.locator('meta[name="viewport"]')).toHaveAttribute('content', /width=device-width/);
});

test('AC-01.22 · S2 · viewport meta has viewport-fit=cover', async ({ page }) => {
  await page.setViewportSize(S2);
  await page.goto('/');
  await expect(page.locator('meta[name="viewport"]')).toHaveAttribute('content', /viewport-fit=cover/);
});

test('AC-01.24 · S9 · viewport meta does not block zoom', async ({ page }) => {
  await page.setViewportSize(S9);
  await page.goto('/');
  const content = await page.locator('meta[name="viewport"]').getAttribute('content');
  expect(content).not.toMatch(/user-scalable\s*=\s*no|maximum-scale/);
});

test('AC-03.43 · S9 · the resume PDF is served as a PDF', async ({ request }) => {
  const res = await request.get('/resume.pdf');
  expect(res.status()).toBe(200);
  expect(res.headers()['content-type']).toContain('application/pdf');
});

test('Setup · an unknown address gets the 404 page', async ({ page }) => {
  const res = await page.goto('/no-such-address/');
  expect(res?.status()).toBe(404);
  await expect(page.getByTestId('not-found-placeholder')).toBeVisible();
});
