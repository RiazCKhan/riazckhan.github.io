// Prototype laptop checks (docs/spec/prototype.md). Temporary: removed with the prototype.
// Test names start with the check they come from in 01-viewports.md (AC-01.x) or decisions.md (D#).
const { test, expect } = require('@playwright/test');
const path = require('path');

const SHOTS = path.join(__dirname, '..', 'screenshots');
const URL = '/prototype/';
const LAPTOPS = { M11: [1024, 768], M12: [1280, 800], M13: [1440, 900], M14: [1920, 1080], M15: [1280, 650] };
const M16 = [800, 500];
const ALWAYS_FRAMED = ['M11', 'M12', 'M13', 'M14'];   // M15 depends on the readable minimum (O2)

async function go(page, [w, h]) {
  await page.setViewportSize({ width: w, height: h });
  await page.goto(URL);
}
const html = page => page.locator('html');
const shot = (page, name, project) => page.screenshot({ path: path.join(SHOTS, `${project}-${name}.png`) });

test.describe('Laptop', () => {
  for (const [id, size] of Object.entries(LAPTOPS)) {
    test(`AC-01.1/.4/.8 · ${id} ${size.join('×')}: framed, iPhone box inside the window`, async ({ page }, info) => {
      await go(page, size);
      await shot(page, `${id}-home`, info.project.name);
      if (!ALWAYS_FRAMED.includes(id) && (await html(page).getAttribute('data-mode')) !== 'framed') {
        test.skip(true, `${id} is full-screen at the current readable minimum (O2): a finding, not a failure`);
      }
      await expect(html(page)).toHaveAttribute('data-mode', 'framed');
      const device = page.getByTestId('device');
      await expect(device).toHaveAttribute('data-device', 'iphone');
      const box = await device.boundingBox();
      expect(box.x).toBeGreaterThanOrEqual(0);
      expect(box.y).toBeGreaterThanOrEqual(0);
      expect(box.x + box.width).toBeLessThanOrEqual(size[0]);
      expect(box.y + box.height).toBeLessThanOrEqual(size[1]);
    });
  }

  test('AC-01.1 · M16 800×500 on load: full-screen', async ({ page }) => {
    await go(page, M16);
    await expect(html(page)).toHaveAttribute('data-mode', 'fullscreen');
    await expect(page.getByTestId('stage')).toHaveCount(0);
  });

  test('AC-01.9 · M14 1920×1080: box no taller than 900px', async ({ page }) => {
    await go(page, LAPTOPS.M14);
    const box = await page.getByTestId('device').boundingBox();
    expect(box.height).toBeLessThanOrEqual(900);
  });

  test('AC-01.3 · shrink to full-screen and back without reloading', async ({ page }) => {
    await go(page, LAPTOPS.M12);
    await expect(html(page)).toHaveAttribute('data-mode', 'framed');
    await page.setViewportSize({ width: M16[0], height: M16[1] });
    await expect(html(page)).toHaveAttribute('data-mode', 'fullscreen');
    await expect(page.getByTestId('stage')).toHaveCount(0);
    await page.setViewportSize({ width: 1280, height: 800 });
    await expect(html(page)).toHaveAttribute('data-mode', 'framed');
    await expect(page.getByTestId('device')).toBeVisible();
  });

  test('D20, D24 · App 1 opens an app window over an inert stage', async ({ page }, info) => {
    await go(page, LAPTOPS.M12);
    await page.getByRole('button', { name: 'App 1' }).click();
    await expect(page.getByTestId('app-window')).toBeVisible();
    expect(await page.getByTestId('stage').evaluate(el => el.inert)).toBe(true);
    await shot(page, 'M12-app-window', info.project.name);
  });

  for (const [id, size] of Object.entries(LAPTOPS).filter(([id]) => ALWAYS_FRAMED.includes(id))) {
    test(`D20 · ${id}: app window wider than the box and inside the browser window`, async ({ page }) => {
      await go(page, size);
      const boxW = (await page.getByTestId('device').boundingBox()).width;
      await page.getByRole('button', { name: 'App 1' }).click();
      const win = await page.getByTestId('app-window').boundingBox();
      expect(win.width).toBeGreaterThan(boxW);
      expect(win.x).toBeGreaterThanOrEqual(0);
      expect(win.y).toBeGreaterThanOrEqual(0);
      expect(win.x + win.width).toBeLessThanOrEqual(size[0]);
      expect(win.y + win.height).toBeLessThanOrEqual(size[1]);
    });
  }

  test('D21 · close icon closes the app window', async ({ page }) => {
    await go(page, LAPTOPS.M12);
    await page.getByRole('button', { name: 'App 1' }).click();
    await page.getByRole('button', { name: 'Close' }).click();
    await expect(page.getByTestId('app-window')).toHaveCount(0);
  });

  test('D21 · Esc closes the app window', async ({ page }) => {
    await go(page, LAPTOPS.M12);
    await page.getByRole('button', { name: 'App 1' }).click();
    await page.keyboard.press('Escape');
    await expect(page.getByTestId('app-window')).toHaveCount(0);
  });

  test('AC-01.17 · app open, shrink to full-screen: app closes, home screen shows', async ({ page }) => {
    await go(page, LAPTOPS.M12);
    await page.getByRole('button', { name: 'App 1' }).click();
    await page.setViewportSize({ width: M16[0], height: M16[1] });
    await expect(html(page)).toHaveAttribute('data-mode', 'fullscreen');
    await expect(page.getByTestId('app-window')).toHaveCount(0);
    await expect(page.getByTestId('app-page')).toHaveCount(0);
    await expect(page.getByTestId('home-screen')).toBeVisible();
  });

  for (const size of [...Object.values(LAPTOPS), M16, [600, 1000], [1600, 400]]) {
    test(`AC-01.19 · ${size.join('×')}: rotate prompt never shows on a laptop`, async ({ page }) => {
      await go(page, size);
      await expect(page.getByTestId('rotate-prompt')).toBeHidden();
    });
    test(`AC-01.21 · ${size.join('×')}: no sideways scrolling`, async ({ page }) => {
      await go(page, size);
      const ok = await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth);
      expect(ok).toBe(true);
    });
  }

  for (const id of ALWAYS_FRAMED) {
    test(`AC-01.22 · ${id}: no lock toggle`, async ({ page }) => {
      await go(page, LAPTOPS[id]);
      await expect(page.getByTestId('lock-toggle')).toHaveCount(0);
    });
    test(`AC-01.24 · ${id}: no device switcher`, async ({ page }) => {
      await go(page, LAPTOPS[id]);
      await expect(page.getByTestId('device-switcher')).toHaveCount(0);
    });
  }

  test('AC-01.23 · dragging across the box never freezes the icons', async ({ page }) => {
    await go(page, LAPTOPS.M12);
    const b = await page.getByTestId('device').boundingBox();
    await page.mouse.move(b.x + 20, b.y + b.height / 2);
    await page.mouse.down();
    await page.mouse.move(b.x + b.width - 20, b.y + b.height / 2, { steps: 10 });
    await page.mouse.up();
    expect(await page.getByTestId('home-screen').evaluate(el => el.inert || !!el.closest('[inert]'))).toBe(false);
  });

  test('AC-01.25 · nothing stored after open, close and reload', async ({ page, context }) => {
    await go(page, LAPTOPS.M12);
    await page.getByRole('button', { name: 'App 1' }).click();
    await page.keyboard.press('Escape');
    await page.reload();
    const stored = await page.evaluate(() => localStorage.length + sessionStorage.length);
    expect(stored).toBe(0);
    expect(await context.cookies()).toHaveLength(0);
  });

  test('AC-01.14, AC-01.16 · page settings: safe areas on, zoom not blocked', async ({ page }) => {
    await go(page, LAPTOPS.M12);
    const meta = await page.locator('meta[name="viewport"]').getAttribute('content');
    expect(meta).toContain('viewport-fit=cover');
    expect(meta).not.toMatch(/user-scalable=no|maximum-scale/);
  });
});
