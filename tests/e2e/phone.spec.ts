// 01 · View switching, the phone view, and checks that run at every size; 03 and 04 checks at S2;
// AC-05.10/.11. Proof-breaks are listed in 01 (P6).
import { test, expect, type Page } from '@playwright/test';
import { use, S, MANY, type SizeId } from './sizes';

const ALL = Object.keys(S) as SizeId[];
const PHONE: SizeId[] = ['S1', 'S2', 'S3', 'S4', 'S5', 'S13', 'S15', 'S16', 'S18'];
const near = (a: number, b: number, tol = 1) => expect(Math.abs(a - b)).toBeLessThanOrEqual(tol);
const win = (page: Page) => page.getByTestId('window');
const title = (page: Page) => page.getByTestId('window-title');
const icon = (page: Page, app: string) => page.locator(`[data-testid="icon"][data-app="${app}"]`);
const apps = (page: Page) => page.getByRole('navigation', { name: 'Apps' });
const view = (page: Page) => page.locator('html').getAttribute('data-view');
// The window scales in over 150ms (D68); measure it once the animation has finished.
const settled = async (page: Page) =>
  win(page).evaluate((el) => Promise.all(el.getAnimations().map((a) => a.finished)));
// Mark the page so a later check can prove it wasn't reloaded.
const mark = (page: Page) => page.evaluate(() => ((window as any).__mark = 'kept'));
const marked = (page: Page) => page.evaluate(() => (window as any).__mark ?? null);
// Phone checks: About covers the icons at "/", so load "/" and close it first (03).
const bareDesktop = async (page: Page, base = '') => {
  await page.goto(`${base}/`); await page.getByTestId('window-close').tap();
  await expect(win(page)).toHaveCount(0);
};
const firstRow = (page: Page) => page.getByTestId('icon').evaluateAll((els) => {
  const boxes = els.map((e) => e.getBoundingClientRect());
  return boxes.filter((b) => Math.abs(b.top - boxes[0].top) < 1).map((b) => b.left);
});

// All sizes
for (const id of ALL) {
  test.describe(id, () => {
    test.use(use(id));
    const phone = PHONE.includes(id);
    test(`AC-01.1 · ${id} · data-view is ${phone ? 'phone' : 'desktop'}`, async ({ page }) => {
      await page.goto('/'); expect(await view(page)).toBe(phone ? 'phone' : 'desktop');
    });
    for (const path of ['/', '/resume/']) {
      test(`AC-01.26 · ${id} · no sideways scroll on ${path}`, async ({ page }) => {
        await page.goto(path); await settled(page);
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

// View changes without reloading (D52, D62)
// Resize, then wait until the page has seen the new size and rendered twice, so media-query listeners have
// run. Without the wait, a check that the view stays the same passes before the page has reacted.
const resize = async (page: Page, to: SizeId) => {
  await page.setViewportSize({ width: S[to].width, height: S[to].height });
  await page.waitForFunction(([w, h]) => innerWidth === w && innerHeight === h, [S[to].width, S[to].height]);
  await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
};
for (const [from, to, before, after] of [
  ['S9', 'S13', 'desktop', 'phone'], ['S2', 'S4', 'phone', 'phone'],
  ['S17', 'S16', 'desktop', 'phone'], ['S16', 'S17', 'phone', 'desktop'],
] as const) {
  const ac = { S9: '2', S2: '3', S17: '4', S16: '5' }[from];
  test.describe(from, () => {
    test.use(use(from));
    test(`AC-01.${ac} · ${from} → ${to} · data-view ${before} → ${after}`, async ({ page }) => {
      await page.goto('/'); await mark(page);
      expect(await view(page)).toBe(before);
      await resize(page, to);
      expect(await view(page)).toBe(after);
      expect(await marked(page)).toBe('kept');
    });
  });
}

test.describe('S9 view change with a window open', () => {
  test.use(use('S9'));
  test('AC-01.18 · S9 → S13 · window still visible', async ({ page }) => {
    await page.goto('/resume/'); await mark(page); await resize(page, 'S13');
    await expect(page.locator('html')).toHaveAttribute('data-view', 'phone');
    await expect(win(page)).toBeVisible(); expect(await marked(page)).toBe('kept');
  });
  test('AC-01.19 · S9 → S13 · address is still /resume/', async ({ page }) => {
    await page.goto('/resume/'); await resize(page, 'S13');
    await expect(page.locator('html')).toHaveAttribute('data-view', 'phone');
    await expect(page).toHaveURL(/\/resume\/$/);
  });
  test('AC-01.39 · S9 → S13 → S9 · icons leave and rejoin the accessibility tree', async ({ page }) => {
    await page.goto('/resume/'); await expect(apps(page)).toHaveCount(1);
    await resize(page, 'S13'); await expect(apps(page)).toHaveCount(0);
    await resize(page, 'S9'); await expect(apps(page)).toHaveCount(1);
  });
  test('AC-01.41 · S9, swap, resize to S13 · data-view follows the viewport', async ({ page }) => {
    // The router replaces <html>'s attributes on every swap; the value must survive it.
    await page.goto('/'); await icon(page, 'resume').click(); await expect(title(page)).toHaveText('Resume');
    expect(await view(page)).toBe('desktop');
    await resize(page, 'S13'); await expect(page.locator('html')).toHaveAttribute('data-view', 'phone');
  });
});
test.describe('S13 view change with a window open', () => {
  test.use(use('S13'));
  test('AC-01.20 · S13 → S9 · window still visible', async ({ page }) => {
    await page.goto('/resume/'); await resize(page, 'S9');
    await expect(page.locator('html')).toHaveAttribute('data-view', 'desktop');
    await expect(win(page)).toBeVisible();
  });
  test('AC-01.40 · S13, open a window through the router · data-view is still phone', async ({ page }) => {
    await page.goto('/'); await page.getByTestId('window-close').click(); await expect(win(page)).toHaveCount(0);
    await icon(page, 'resume').click(); await expect(title(page)).toHaveText('Resume');
    expect(await view(page)).toBe('phone');
  });
});

// Phone window size (D55)
for (const id of PHONE) {
  test.describe(id, () => {
    test.use(use(id));
    test(`AC-01.12 · ${id} · window spans the full width`, async ({ page }) => {
      await page.goto('/resume/'); await settled(page);
      const b = (await win(page).boundingBox())!;
      near(b.x, 0); near(b.width, S[id].width);
    });
  });
}

test.describe('S2 touch', () => {
  test.use(use('S2'));

  test('AC-01.32 · window top meets the top bar', async ({ page }) => {
    await page.goto('/resume/'); await settled(page);
    const bar = (await page.getByTestId('top-bar').boundingBox())!;
    near((await win(page).boundingBox())!.y, bar.y + bar.height);
  });
  test('AC-01.13 · window bottom is the viewport bottom', async ({ page }) => {
    await page.goto('/resume/'); await settled(page);
    const b = (await win(page).boundingBox())!;
    near(b.y + b.height, await page.evaluate(() => innerHeight));
  });
  test('AC-01.15 · first row holds 4 icons', async ({ page }) => {
    await bareDesktop(page); expect((await firstRow(page)).length).toBe(4);
  });
  test('AC-01.34 · icons in a row are 88px apart', async ({ page }) => {
    await bareDesktop(page); const lefts = await firstRow(page);
    for (let i = 1; i < lefts.length; i++) near(lefts[i] - lefts[i - 1], 88);
  });
  test('AC-01.23 · top bar clears the top safe area', async ({ page }) => {
    await page.goto('/');
    await page.evaluate(() => document.documentElement.style.setProperty('--safe-top', '47px'));
    expect((await page.getByTestId('top-bar-name').boundingBox())!.y).toBeGreaterThanOrEqual(47);
  });
  test('AC-01.25 · touch-action and overscroll-behavior are auto', async ({ page }) => {
    await page.goto('/');
    const b = await page.evaluate(() => { const s = getComputedStyle(document.body); return [s.touchAction, s.overscrollBehavior]; });
    expect(b).toEqual(['auto', 'auto']);
  });

  // D77: icons behind a phone window are out of reach
  // Focusing by script, not Tab: WebKit's phone emulation never Tabs to links, which would pass vacuously.
  const tryFocus = (page: Page) => page.getByTestId('icon').evaluateAll((els) => els.map((e) => {
    (e as HTMLElement).focus(); return document.activeElement === e;
  }));
  test('AC-01.36 · no icon can take focus behind the window', async ({ page }) => {
    await page.goto('/resume/'); await settled(page);
    const got = await tryFocus(page);
    expect(got.length).toBe(6); expect(got.some(Boolean)).toBe(false);
  });
  test('AC-01.37 · icons are not in the accessibility tree', async ({ page }) => {
    await page.goto('/resume/'); await settled(page);
    await expect(apps(page)).toHaveCount(0);
  });
  test('AC-01.42 · tap an icon · icons stay visible during the opening, then leave', async ({ page }) => {
    await bareDesktop(page);
    // Record the icons' visibility the moment the window arrives, inside the page (no round-trip delay).
    await page.evaluate(() => {
      new MutationObserver((_, obs) => {
        if (!document.querySelector('.window')) return;
        (window as any).__seen = getComputedStyle(document.querySelector('.icons')!).visibility;
        obs.disconnect();
      }).observe(document.body, { childList: true, subtree: true });
    });
    await icon(page, 'resume').tap(); await expect(title(page)).toHaveText('Resume');
    expect(await page.evaluate(() => (window as any).__seen)).toBe('visible');
    await expect(apps(page)).toHaveCount(0);
  });
  test('AC-01.38 · after closing, every icon can take focus again', async ({ page }) => {
    await page.goto('/resume/'); await page.getByTestId('window-close').tap();
    await expect(win(page)).toHaveCount(0);
    expect(await tryFocus(page)).toEqual(Array(6).fill(true));
  });

  // 03 at S2
  test('AC-03.4 · icon order by app', async ({ page }) => {
    await bareDesktop(page);
    expect(await page.getByTestId('icon').evaluateAll((e) => e.map((i) => (i as HTMLElement).dataset.app)))
      .toEqual(['about', 'resume', 'blog', 'project', 'project', 'project']);
  });
  test('AC-03.5 · project labels in order', async ({ page }) => {
    await bareDesktop(page);
    await expect(page.locator('[data-app="project"] [data-testid="icon-label"]')).toHaveText(['Zephyr', 'Atlas', 'Moss']);
  });
  test('AC-03.11 · Blog lists 3 posts', async ({ page }) => {
    await bareDesktop(page); await icon(page, 'blog').tap();
    await expect(win(page).getByTestId('post-link')).toHaveCount(3);
  });
  test('AC-03.29 · Atlas launch address', async ({ page }) => {
    await bareDesktop(page); await page.locator('[data-app="project"][data-id="atlas"]').tap();
    await expect(win(page).getByTestId('launch-button')).toHaveAttribute('href', 'https://atlas.example.com/');
  });
  test('AC-03.33 · newest post title visible', async ({ page }) => {
    await bareDesktop(page); await icon(page, 'blog').tap();
    await win(page).getByTestId('post-link').first().tap();
    await expect(win(page).getByTestId('post-title')).toBeVisible();
  });
  test('AC-03.40 · resume content visible', async ({ page }) => {
    await bareDesktop(page); await icon(page, 'resume').tap();
    await expect(win(page).getByTestId('resume-content')).toBeVisible();
  });

  // 04 at S2
  test('AC-04.50 · tap Resume · address and title', async ({ page }) => {
    await bareDesktop(page); await icon(page, 'resume').tap();
    await expect(title(page)).toHaveText('Resume'); await expect(page).toHaveURL(/\/resume\/$/);
  });
  test('AC-04.51 · tap Resume · no reload', async ({ page }) => {
    await page.goto('/'); await mark(page);
    await page.getByTestId('window-close').tap(); await expect(win(page)).toHaveCount(0);
    await icon(page, 'resume').tap(); await expect(title(page)).toHaveText('Resume');
    expect(await marked(page)).toBe('kept');
  });
  test('AC-04.52 · tap close · bare desktop at /', async ({ page }) => {
    await page.goto('/resume/'); await page.getByTestId('window-close').tap();
    await expect(win(page)).toHaveCount(0); await expect(page).toHaveURL(/\/$/);
  });
  test('AC-04.53 · Back and Forward', async ({ page }) => {
    await bareDesktop(page); await icon(page, 'resume').tap(); await expect(title(page)).toHaveText('Resume');
    await page.goBack(); await expect(win(page)).toHaveCount(0);
    await page.goForward(); await expect(title(page)).toHaveText('Resume');
  });
  test('AC-04.54 · Esc returns focus to the Resume icon', async ({ page }) => {
    await page.goto('/resume/'); await settled(page); await page.keyboard.press('Escape');
    await expect(win(page)).toHaveCount(0);
    await expect(icon(page, 'resume')).toBeFocused();
  });
  test('AC-04.55 · post, then All posts', async ({ page }) => {
    await page.goto('/blog/'); await win(page).getByTestId('post-link').first().tap();
    await expect(title(page)).toHaveText('Newest post with a long title that needs to wrap');
    await win(page).getByTestId('all-posts-link').tap(); await expect(title(page)).toHaveText('Blog');
  });
  test('AC-04.56 · Not found fills the width', async ({ page }) => {
    await page.goto('/no-such-address/'); await settled(page);
    await expect(title(page)).toHaveText('Not found');
    near((await win(page).boundingBox())!.width, 390);
    await expect(apps(page)).toHaveCount(0);
  });

  // 05 at S2
  test('AC-05.10 · every icon is at least 44px tall', async ({ page }) => {
    await bareDesktop(page);
    const hs = await page.getByTestId('icon').evaluateAll((els) => els.map((e) => e.getBoundingClientRect().height));
    expect(Math.min(...hs)).toBeGreaterThanOrEqual(44);
  });
  test('AC-05.11 · close button is at least 44px square', async ({ page }) => {
    await page.goto('/resume/'); await settled(page);
    const b = (await page.getByTestId('window-close').boundingBox())!;
    expect(Math.min(b.width, b.height)).toBeGreaterThanOrEqual(44);
  });
});

// Icon grid rows (D55)
for (const [id, n, ac] of [['S1', 3, '14'], ['S5', 6, '16'], ['S4', 6, '17'], ['S18', 4, '33']] as const) {
  test.describe(id, () => {
    test.use(use(id));
    test(`AC-01.${ac} · ${id} · first row holds ${n} icons`, async ({ page }) => {
      await bareDesktop(page); expect((await firstRow(page)).length).toBe(n);
    });
  });
}

test.describe('S1 touch', () => {
  test.use(use('S1'));
  test('AC-01.35 · many icons · the last icon scrolls into view inside the grid', async ({ page }) => {
    await bareDesktop(page, MANY);
    const grid = page.getByTestId('icons');
    // It overflows, and the grid itself is a scroll box (a hidden overflow can only be scrolled by script).
    expect(await grid.evaluate((g) => g.scrollHeight > g.clientHeight)).toBe(true);
    expect(['auto', 'scroll']).toContain(await grid.evaluate((g) => getComputedStyle(g).overflowY));
    const last = page.getByTestId('icon').last();
    await last.scrollIntoViewIfNeeded();
    const g = (await grid.boundingBox())!; const l = (await last.boundingBox())!;
    expect(l.y + l.height).toBeLessThanOrEqual(g.y + g.height + 1);
    expect(await page.evaluate(() => document.scrollingElement!.scrollTop)).toBe(0);
  });
  test('AC-01.28 · wide post content stays inside the viewport', async ({ page }) => {
    await page.goto('/blog/newest-post/'); await settled(page);
    const over = await win(page).evaluate((w) => {
      const vw = document.documentElement.clientWidth;
      return [...w.querySelectorAll('*')]
        .filter((el) => !el.parentElement?.closest('pre, table'))
        .filter((el) => getComputedStyle(el).display !== 'none' && el.getClientRects().length > 0)
        .filter((el) => el.getBoundingClientRect().right > vw + 0.5)
        .map((el) => el.tagName + (el.textContent ?? '').slice(0, 30));
    });
    expect(over).toEqual([]);
    // Wide code and tables scroll inside their own box, not the window's content area.
    const body = page.getByTestId('window-body');
    expect(await body.evaluate((b) => b.scrollWidth <= b.clientWidth)).toBe(true);
  });
});
