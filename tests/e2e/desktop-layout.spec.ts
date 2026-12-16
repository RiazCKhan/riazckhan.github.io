// 01 · Desktop view layout checks. Window checks load /resume/.
import { test, expect, type Page } from '@playwright/test';
import { use, S, type SizeId } from './sizes';

const near = (a: number, b: number, tol = 2) => expect(Math.abs(a - b)).toBeLessThanOrEqual(tol);
// The window scales in over 150ms (D68); measure it once the animation has finished.
const settled = async (page: Page) =>
  page.getByTestId('window').evaluate((el) => Promise.all(el.getAnimations().map((a) => a.finished)));
const openResume = async (page: Page) => { await page.goto('/resume/'); await settled(page); };

for (const id of ['S8', 'S9', 'S12', 'S14'] as SizeId[]) {
  test.describe(id, () => {
    test.use(use(id));
    const { width, height } = S[id];
    test(`AC-01.7 · ${id} · window is 60% wide`, async ({ page }) => {
      await openResume(page); near((await page.getByTestId('window').boundingBox())!.width, width * 0.6);
    });
    test(`AC-01.9 · ${id} · window top is 24px below the top bar`, async ({ page }) => {
      await openResume(page);
      const bar = (await page.getByTestId('top-bar').boundingBox())!;
      near((await page.getByTestId('window').boundingBox())!.y, bar.y + bar.height + 24);
    });
    test(`AC-01.10 · ${id} · window bottom is 24px above the viewport bottom`, async ({ page }) => {
      await openResume(page); const b = (await page.getByTestId('window').boundingBox())!;
      near(b.y + b.height, height - 24);
    });
    test(`AC-01.30 · ${id} · window clears the icons by 24px`, async ({ page }) => {
      await openResume(page);
      const rights = await page.getByTestId('icon').evaluateAll((els) => els.map((e) => e.getBoundingClientRect().right));
      expect((await page.getByTestId('window').boundingBox())!.x).toBeGreaterThanOrEqual(Math.max(...rights) + 24 - 1);
    });
  });
}

test.describe('S9', () => {
  test.use(use('S9'));
  test('AC-01.8 · S9 · window is centred', async ({ page }) => {
    await openResume(page); const b = (await page.getByTestId('window').boundingBox())!;
    near(b.x + b.width / 2, 1280 / 2);
  });
  test('AC-01.31 · S9 · icons sit in the left 25%', async ({ page }) => {
    await page.goto('/');
    const rights = await page.getByTestId('icon').evaluateAll((els) => els.map((e) => e.getBoundingClientRect().right));
    expect(Math.max(...rights)).toBeLessThanOrEqual(1280 * 0.25);
  });
  test('AC-01.29 · S9 · nothing remembered except the router\'s session scroll positions', async ({ page, context }) => {
    await page.goto('/'); await page.locator('[data-app="resume"]').click();
    await expect(page.getByTestId('window-title')).toHaveText('Resume');
    await page.getByTestId('window-close').click(); await expect(page.getByTestId('window')).toHaveCount(0);
    await page.reload();
    const store = await page.evaluate(() => ({ local: localStorage.length, session: Object.keys(sessionStorage) }));
    expect(store.local).toBe(0);
    expect(store.session.every((k) => k.startsWith('astro:'))).toBe(true);
    expect(await context.cookies()).toEqual([]);
  });
});

for (const id of ['S6', 'S7', 'S8', 'S9', 'S10', 'S11', 'S12', 'S14', 'S17'] as SizeId[]) {
  test.describe(id, () => {
    test.use(use(id));
    test(`AC-01.6 · ${id} · top bar at the top`, async ({ page }) => {
      await page.goto('/'); expect((await page.getByTestId('top-bar').boundingBox())!.y).toBe(0);
    });
    for (const path of ['/', '/resume/']) {
      test(`AC-01.26 · ${id} · no sideways scroll on ${path}`, async ({ page }) => {
        await page.goto(path);
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true);
      });
    }
    test(`AC-01.27 · ${id} · overflow-x not hidden`, async ({ page }) => {
      await page.goto('/');
      const o = await page.evaluate(() => [getComputedStyle(document.documentElement).overflowX, getComputedStyle(document.body).overflowX]);
      expect(o).not.toContain('hidden');
    });
  });
}

test.describe('S7 touch', () => {
  test.use(use('S7'));
  test('AC-01.11 · S7 · tapping an icon opens it', async ({ page }) => {
    await page.goto('/blog/'); await page.locator('[data-app="resume"]').tap();
    await expect(page.getByTestId('window-title')).toHaveText('Resume');
  });
});
