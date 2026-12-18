// 05 · Design system checks built in section 6: contrast, focus, motion, wallpaper, code colours,
// tokens and the favicon. Proof-breaks are listed in 05 (P6).
import { test, expect, type Page } from '@playwright/test';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { use, MANY } from './sizes';

test.use(use('S9'));

// WCAG contrast from computed colours ("rgb(r, g, b)" or "rgba(...)" or "#rrggbb").
type RGB = [number, number, number];
const parse = (c: string): RGB => {
  c = c.trim();
  if (c.startsWith('#')) return [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)) as RGB;
  return c.match(/[\d.]+/g)!.slice(0, 3).map(Number) as RGB;
};
const lum = ([r, g, b]: RGB) => {
  const f = (v: number) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
};
const ratio = (a: string | RGB, b: string | RGB) => {
  const [x, y] = [lum(typeof a === 'string' ? parse(a) : a), lum(typeof b === 'string' ? parse(b) : b)];
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
};
const style = (page: Page, testid: string, prop: string) =>
  page.getByTestId(testid).first().evaluate((el, p) => getComputedStyle(el).getPropertyValue(p), prop);
const token = (page: Page, name: string) =>
  page.evaluate((n) => getComputedStyle(document.documentElement).getPropertyValue(n).trim(), name);
const win = (page: Page) => page.getByTestId('window');
const closeAbout = async (page: Page) => {
  await page.goto('/'); await page.getByTestId('window-close').click(); await expect(win(page)).toHaveCount(0);
};

// Contrast (D67)
test('AC-05.1 · window title on the title bar', async ({ page }) => {
  await page.goto('/resume/');
  expect(ratio(await style(page, 'window-title', 'color'), await style(page, 'title-bar', 'background-color'))).toBeGreaterThanOrEqual(4.5);
});
for (const [n, id] of [[2, 'post-text'], [3, 'post-date']] as const) {
  test(`AC-05.${n} · ${id} on the window`, async ({ page }) => {
    await page.goto('/blog/newest-post/');
    const color = await page.getByTestId(id).evaluate((el) => getComputedStyle(el.querySelector('p') ?? el).color);
    expect(ratio(color, await style(page, 'window', 'background-color'))).toBeGreaterThanOrEqual(4.5);
  });
}
test('AC-05.4 · launch button text on its background', async ({ page }) => {
  await page.goto('/projects/atlas/');
  expect(ratio(await style(page, 'launch-button', 'color'), await style(page, 'launch-button', 'background-color'))).toBeGreaterThanOrEqual(4.5);
});

// Focus ring
// Safari (WebKit) moves Tab to links only with Option held, as AC-04.31 does.
const tabToFirstIcon = async (page: Page, browserName: string) => {
  await page.goto('/'); await page.keyboard.press(browserName === 'webkit' ? 'Alt+Tab' : 'Tab');
  await expect(page.getByTestId('icon').first()).toBeFocused();
};
test('AC-05.5 · focus ring is 2px', async ({ page, browserName }) => {
  await tabToFirstIcon(page, browserName);
  expect(await style(page, 'icon', 'outline-width')).toBe('2px');
});
test('AC-05.6 · focus ring contrast on the background', async ({ page, browserName }) => {
  await tabToFirstIcon(page, browserName);
  expect(ratio(await style(page, 'icon', 'outline-color'), await token(page, '--color-bg'))).toBeGreaterThanOrEqual(3);
});

// Motion (D68)
test('AC-05.7 · the window animation runs for 150ms', async ({ page }) => {
  await closeAbout(page);
  expect(await page.evaluate(() => matchMedia('(prefers-reduced-motion: no-preference)').matches), 'motion is not reduced').toBe(true);
  // Use the animation's own events: a slow runner (CI WebKit stalls ~0.5s after the swap) can start and end a 150ms
  // animation between two frames, so sampling getAnimations() may never see it running. animationend's elapsedTime
  // is the animation's own length, however slowly frames are drawn.
  await page.evaluate(() => {
    const seen = ((window as any).__ends = [] as { name: string; s: number }[]);
    document.addEventListener('animationend', (e) => {
      if ((e.target as Element).matches('[data-testid="window"]')) seen.push({ name: e.animationName, s: e.elapsedTime });
    }, true);
  });
  await page.locator('[data-app="resume"]').click();
  await expect(win(page)).toHaveCount(1);
  await expect.poll(() => page.evaluate(() => (window as any).__ends.map((x: { s: number }) => Math.round(x.s * 1000)))).toContain(150);
});
test('AC-05.8 · reduced motion: no window animation', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await closeAbout(page);
  expect(await page.evaluate(() => matchMedia('(prefers-reduced-motion: reduce)').matches), 'motion is reduced').toBe(true);
  // Record any window animation the moment it starts, so a short one that already ended is still seen.
  await page.evaluate(() => {
    const seen = ((window as any).__anims = [] as string[]);
    document.addEventListener('animationstart', (e) => {
      if ((e.target as Element).matches('[data-testid="window"]')) seen.push((e as AnimationEvent).animationName);
    }, true);
  });
  await page.locator('[data-app="resume"]').click();
  await expect(page.getByTestId('window-title')).toHaveText('Resume');
  await page.waitForTimeout(300);
  expect(await page.evaluate(() => (window as any).__anims)).toEqual([]);
  expect(await win(page).evaluate((el) => el.getAnimations().length)).toBe(0);
});
test('AC-05.14 · no page cross-fade: only the window animates', async ({ page }) => {
  await closeAbout(page);
  // Catch the router's view transition and count its animations the moment they would start (its "ready" promise).
  // Frame sampling can miss them on a slow runner; at "ready" the browser's cross-fade animations always exist unless switched off.
  await page.evaluate(() => {
    const w = window as any;
    const start = document.startViewTransition.bind(document);
    (document as any).startViewTransition = (arg: any) => {
      const t = start(arg);
      w.__vt = 'started';
      t.ready.then(() => {
        w.__vtAnims = document.getAnimations().filter((a) => ((a.effect as KeyframeEffect).pseudoElement ?? '').includes('view-transition')).length;
      }, () => { w.__vtAnims = 'skipped'; });
      return t;
    };
  });
  await page.locator('[data-app="resume"]').click();
  await expect(page.getByTestId('window-title')).toHaveText('Resume');
  expect(await page.evaluate(() => (window as any).__vt), 'the router used a view transition').toBe('started');
  await expect.poll(() => page.evaluate(() => (window as any).__vtAnims)).toBe(0);
});

// Icon labels
test('AC-05.12 · icon labels are at most 2 lines (many-icons build, with a long label)', async ({ page }) => {
  await page.goto(`${MANY}/`);
  // The long label needs more than 2 lines unclamped, so this can fail.
  await expect(page.getByTestId('icon-label').filter({ hasText: 'long enough' })).toHaveCount(1);
  const over = await page.getByTestId('icon-label').evaluateAll((els) => els.filter((e) => {
    const lh = parseFloat(getComputedStyle(e).lineHeight);
    return e.getBoundingClientRect().height > 2 * lh + 1;
  }).length);
  expect(over).toBe(0);
});

// Wallpaper (D53)
const wallpaper = (page: Page) => page.getByTestId('desktop').evaluate((el) => {
  const s = getComputedStyle(el, '::before');
  return { mask: s.maskImage || (s as any).webkitMaskImage, opacity: s.opacity };
});
test('AC-05.15 · wallpaper is an inline SVG under 4 KB', async ({ page }) => {
  await page.goto('/');
  const { mask } = await wallpaper(page);
  expect(mask).toContain('data:image/svg+xml');
  expect(mask.length).toBeLessThan(4096);
});
test('AC-05.16 · wallpaper is faint: under 6%, from the token', async ({ page }) => {
  await page.goto('/');
  const t = parseFloat(await token(page, '--wallpaper-opacity'));
  expect(t).toBeGreaterThan(0); expect(t).toBeLessThan(0.06);
  expect(parseFloat((await wallpaper(page)).opacity)).toBeCloseTo(t, 5);
});
test('AC-05.17 · icon labels keep 4.5:1 on the wallpaper', async ({ page }) => {
  await closeAbout(page);
  const [bg, accent] = [parse(await token(page, '--color-bg')), parse(await token(page, '--color-accent'))];
  const a = parseFloat(await token(page, '--wallpaper-opacity'));
  const worst = bg.map((v, i) => v * (1 - a) + accent[i] * a) as RGB;
  const colors = await page.getByTestId('icon-label').evaluateAll((els) => els.map((e) => getComputedStyle(e).color));
  for (const c of colors) expect(ratio(c, worst)).toBeGreaterThanOrEqual(4.5);
});

test('AC-05.23 · the wallpaper really draws: an empty part of the desktop is not plain background', async ({ page }) => {
  await closeAbout(page);
  // Right of the icon column, below the top bar: nothing but wallpaper there on the bare desktop.
  const png = (await page.screenshot({ clip: { x: 200, y: 80, width: 600, height: 400 } })).toString('base64');
  const bg = parse(await token(page, '--color-bg'));
  // Decode the screenshot's pixels in the page (canvas), so no image package is needed.
  const differing = await page.evaluate(async ([b64, bg]) => {
    const img = await createImageBitmap(await (await fetch(`data:image/png;base64,${b64}`)).blob());
    const c = new OffscreenCanvas(img.width, img.height).getContext('2d')!;
    c.drawImage(img, 0, 0);
    const d = c.getImageData(0, 0, img.width, img.height).data;
    let n = 0;
    for (let i = 0; i < d.length; i += 4) if (Math.abs(d[i] - bg[0]) + Math.abs(d[i + 1] - bg[1]) + Math.abs(d[i + 2] - bg[2]) > 3) n++;
    return n;
  }, [png, bg] as const);
  expect(differing).toBeGreaterThan(500);
});

// Code blocks
test('AC-05.18 · code colours keep 4.5:1 on the code background', async ({ page }) => {
  await page.goto('/blog/newest-post/');
  const pre = page.locator('pre.astro-code');
  const bg = await pre.evaluate((el) => getComputedStyle(el).backgroundColor);
  const colors = await pre.evaluate((el) => [el, ...el.querySelectorAll('span')]
    .filter((s) => (s.textContent ?? '').trim()).map((s) => getComputedStyle(s).color));
  expect(colors.length).toBeGreaterThan(1);
  for (const c of new Set(colors)) expect(ratio(c, bg), c).toBeGreaterThanOrEqual(4.5);
});

// Tokens
test('AC-05.19 · theme-color equals --color-bg', async ({ page }) => {
  await page.goto('/');
  const meta = await page.locator('meta[name="theme-color"]').getAttribute('content');
  expect(meta!.toUpperCase()).toBe((await token(page, '--color-bg')).toUpperCase());
});
test('AC-05.22 · no hard-coded colours, radii or shadows outside tokens.css', () => {
  const files = (d: string): string[] => readdirSync(d).flatMap((f) => {
    const p = join(d, f);
    return statSync(p).isDirectory() ? files(p) : /\.(astro|css)$/.test(p) && !p.endsWith('tokens.css') ? [p] : [];
  });
  const bad: string[] = [];
  for (const f of files('src')) {
    // The theme-color meta tag can't read CSS; it is checked against the token by AC-05.19.
    const text = readFileSync(f, 'utf8').replace(/<meta name="theme-color"[^>]*>/, '');
    // Colours inside the wallpaper's mask SVG don't show (only its shape does); its mask uses no colour words or values.
    for (const m of text.matchAll(/#[0-9a-fA-F]{3,8}\b(?![\w-])|\b(rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\(|(border(-\w+)*-radius|box-shadow):[^;]*\d+px|(?<![\w-])(color|background(-color)?|border(-\w+)*|outline(-color)?|fill|stroke):[^;{}]*?\b(white|black|red|green|blue|gray|grey|silver|yellow|orange|purple)\b/g))
      bad.push(`${f}: ${m[0]}`);
  }
  expect(bad).toEqual([]);
});

// Favicon (D79)
test('AC-05.20 · SVG icon and home-screen icon are linked and served', async ({ page, request }) => {
  await page.goto('/');
  const svg = await page.locator('link[rel="icon"][type="image/svg+xml"]').getAttribute('href');
  const apple = await page.locator('link[rel="apple-touch-icon"]').getAttribute('href');
  for (const href of [svg, apple]) expect((await request.get(href!)).status()).toBe(200);
});
test('AC-05.21 · /favicon.ico is served as an image', async ({ request }) => {
  const r = await request.get('/favicon.ico');
  expect(r.status()).toBe(200);
  const b = await r.body();
  expect([...b.subarray(0, 4)]).toEqual([0, 0, 1, 0]); // ICO header: reserved 0, type 1 (icon)
});
