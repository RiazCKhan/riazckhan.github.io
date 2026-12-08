// Prototype tablet check (docs/spec/prototype.md). Temporary: removed with the prototype.
const { test, expect, devices } = require('@playwright/test');

// Touch input, like a real tablet or phone (01: "Touch" in the test matrix).
const touch = { hasTouch: true, isMobile: true };
const perRow = page => page.evaluate(() => {
  const tops = [...document.querySelectorAll('#home-screen .icon')].map(el => el.getBoundingClientRect().top);
  return tops.filter(t => t === tops[0]).length;
});
const iconWidth = page => page.evaluate(() => document.querySelector('#home-screen .icon .sq').getBoundingClientRect().width);

test.describe('Tablet', () => {
  test.use({ ...touch });

  test('D2, AC-01.26 · M8 at max width 516px: 6 per row, icons same size as on a phone', async ({ browser }) => {
    const phone = await browser.newPage({ ...touch, viewport: { width: 390, height: 844 } });
    await phone.goto('/prototype/');
    expect(await perRow(phone)).toBe(4);
    const phoneIcon = await iconWidth(phone);

    const tablet = await browser.newPage({ ...touch, viewport: { width: 820, height: 1180 } });
    await tablet.goto('/prototype/?max=516');
    await expect(tablet.locator('html')).toHaveAttribute('data-mode', 'fullscreen');
    expect(await perRow(tablet)).toBe(6);
    expect(await iconWidth(tablet)).toBe(phoneIcon);
  });

  test('O23 data · M8 at the 430px default: 4 per row, like a phone', async ({ browser }) => {
    const tablet = await browser.newPage({ ...touch, viewport: { width: 820, height: 1180 } });
    await tablet.goto('/prototype/');
    expect(await perRow(tablet)).toBe(4);
  });
});
