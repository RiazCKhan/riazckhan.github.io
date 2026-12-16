// 04 · App behaviour, desktop view. One test per check; default test build at S9 unless named.
import { test, expect, type Page } from '@playwright/test';
import { use, MANY, ZERO } from './sizes';

const icon = (page: Page, app: string) => page.locator(`[data-testid="icon"][data-app="${app}"]`);
const title = (page: Page) => page.getByTestId('window-title');
const win = (page: Page) => page.getByTestId('window');
const mark = (page: Page) => page.getByTestId('top-bar').evaluate((el) => ((el as any).__mark = 'kept'));
const marked = (page: Page) => page.getByTestId('top-bar').evaluate((el) => (el as any).__mark ?? null);
const closeAndWait = async (page: Page) => { await page.getByTestId('window-close').click(); await expect(win(page)).toHaveCount(0); };

test.describe('S9', () => {
  test.use(use('S9'));

  // Opening and closing
  test('AC-04.1 · open Resume · address is /resume/', async ({ page }) => {
    await page.goto('/'); await icon(page, 'resume').click();
    await expect(page).toHaveURL(/\/resume\/$/);
  });
  test('AC-04.2 · open Resume · window title is Resume', async ({ page }) => {
    await page.goto('/'); await icon(page, 'resume').click();
    await expect(title(page)).toHaveText('Resume');
  });
  test('AC-04.3 · open Resume · top bar is not reloaded', async ({ page }) => {
    await page.goto('/'); await mark(page); await icon(page, 'resume').click();
    await expect(title(page)).toHaveText('Resume');
    expect(await marked(page)).toBe('kept');
  });
  test('AC-04.4 · close · address is /', async ({ page }) => {
    await page.goto('/resume/'); await closeAndWait(page);
    await expect(page).toHaveURL(/:\d+\/$/);
  });
  test('AC-04.5 · close · window is absent', async ({ page }) => {
    await page.goto('/resume/'); await page.getByTestId('window-close').click();
    await expect(win(page)).toHaveCount(0);
  });
  test('AC-04.6 · Esc closes the window', async ({ page }) => {
    await page.goto('/resume/'); await page.keyboard.press('Escape');
    await expect(win(page)).toHaveCount(0);
  });
  test('AC-04.7 · Esc on the bare desktop does nothing', async ({ page }) => {
    await page.goto('/resume/'); await closeAndWait(page);
    const before = await page.evaluate(() => history.length);
    await page.keyboard.press('Escape'); await page.waitForTimeout(300);
    expect(await page.evaluate(() => history.length)).toBe(before);
  });
  test('AC-04.42 · About from the bare desktop, then Back · bare desktop', async ({ page }) => {
    await page.goto('/resume/'); await closeAndWait(page);
    await icon(page, 'about').click(); await expect(title(page)).toHaveText('About');
    await page.goBack(); await expect(win(page)).toHaveCount(0);
  });
  test('AC-04.43 · About from the bare desktop, Back, Forward · About', async ({ page }) => {
    await page.goto('/resume/'); await closeAndWait(page);
    await icon(page, 'about').click(); await expect(title(page)).toHaveText('About');
    await page.goBack(); await expect(win(page)).toHaveCount(0);
    await page.goForward(); await expect(title(page)).toHaveText('About');
  });
  test('AC-04.57 · close About at /, open Resume, Back · bare desktop', async ({ page }) => {
    await page.goto('/'); await closeAndWait(page);
    await icon(page, 'resume').click(); await expect(title(page)).toHaveText('Resume');
    await page.goBack(); await expect(win(page)).toHaveCount(0);
    await page.goForward(); await expect(title(page)).toHaveText('Resume');
  });
  test('AC-04.44 · resizing smaller keeps every icon inside the icon area', async ({ page }) => {
    await page.goto('/resume/'); await page.setViewportSize({ width: 800, height: 500 }); await page.waitForTimeout(200);
    const navRight = (await page.getByTestId('icons').boundingBox())!;
    const rights = await page.getByTestId('icon').evaluateAll((els) => els.map((e) => e.getBoundingClientRect().right));
    expect(Math.max(...rights)).toBeLessThanOrEqual(navRight.x + navRight.width + 0.5);
  });
  test('AC-04.45 · resizing smaller keeps the window clear of the icons', async ({ page }) => {
    await page.goto('/resume/'); await page.setViewportSize({ width: 800, height: 500 }); await page.waitForTimeout(200);
    const rights = await page.getByTestId('icon').evaluateAll((els) => els.map((e) => e.getBoundingClientRect().right));
    expect((await win(page).boundingBox())!.x).toBeGreaterThanOrEqual(Math.max(...rights) + 24 - 1);
  });
  test('AC-04.8 · clicking the open window\'s icon adds no history entry', async ({ page }) => {
    await page.goto('/'); await icon(page, 'resume').click(); await expect(title(page)).toHaveText('Resume');
    const before = await page.evaluate(() => history.length);
    await icon(page, 'resume').click(); await page.waitForTimeout(300);
    expect(await page.evaluate(() => history.length)).toBe(before);
  });
  test('AC-04.9 · a post link opens the post', async ({ page }) => {
    await page.goto('/blog/'); await page.getByTestId('post-link').first().click();
    await expect(page).toHaveURL(/\/blog\/newest-post\/$/);
  });

  // Back and Forward
  test('AC-04.10 · Back after opening returns to About', async ({ page }) => {
    await page.goto('/'); await icon(page, 'resume').click(); await expect(title(page)).toHaveText('Resume');
    await page.goBack(); await expect(title(page)).toHaveText('About');
  });
  test('AC-04.11 · Back after closing reopens the window', async ({ page }) => {
    await page.goto('/'); await icon(page, 'resume').click(); await expect(title(page)).toHaveText('Resume');
    await closeAndWait(page); await page.goBack();
    await expect(title(page)).toHaveText('Resume');
  });
  test('AC-04.12 · Forward to the closed entry shows the bare desktop', async ({ page }) => {
    await page.goto('/'); await icon(page, 'resume').click(); await expect(title(page)).toHaveText('Resume');
    await closeAndWait(page); await page.goBack(); await expect(title(page)).toHaveText('Resume');
    await page.goForward(); await expect(win(page)).toHaveCount(0);
  });
  test('AC-04.13 · reloading the bare desktop shows About', async ({ page }) => {
    await page.goto('/'); await icon(page, 'resume').click(); await expect(title(page)).toHaveText('Resume');
    await closeAndWait(page); await page.reload();
    await expect(title(page)).toHaveText('About');
  });
  test('AC-04.14 · Back does not reload the top bar', async ({ page }) => {
    await page.goto('/'); await mark(page); await icon(page, 'resume').click(); await expect(title(page)).toHaveText('Resume');
    await page.goBack(); await expect(title(page)).toHaveText('About');
    expect(await marked(page)).toBe('kept');
  });

  // Coming back from a live project (D61)
  test('AC-04.15 · Back from a live project returns to its window', async ({ page }) => {
    await page.route('https://atlas.example.com/**', (r) => r.fulfill({ contentType: 'text/html', body: '<h1>Atlas live</h1>' }));
    await page.goto('/projects/atlas/'); await page.getByTestId('launch-button').click();
    await expect(page.locator('h1')).toHaveText('Atlas live');
    await page.goBack(); await expect(title(page)).toHaveText('Atlas');
  });

  // Direct loads and titles
  test('AC-04.16 · /projects/moss-garden/ shows Moss', async ({ page }) => {
    await page.goto('/projects/moss-garden/'); await expect(title(page)).toHaveText('Moss');
  });
  test('AC-04.17 · a post address shows the post', async ({ page }) => {
    await page.goto('/blog/newest-post/'); await expect(title(page)).toHaveText('Newest post with a long title that needs to wrap');
  });
  test('AC-04.18 · / shows About', async ({ page }) => {
    await page.goto('/'); await expect(title(page)).toHaveText('About');
  });
  test('AC-04.19 · /blog/ shows Blog', async ({ page }) => {
    await page.goto('/blog/'); await expect(title(page)).toHaveText('Blog');
  });
  test('AC-04.20 · tab title on /resume/', async ({ page }) => {
    await page.goto('/resume/'); await expect(page).toHaveTitle('Resume · Riaz Khan');
  });
  test('AC-04.21 · tab title on /', async ({ page }) => {
    await page.goto('/'); await expect(page).toHaveTitle('Riaz Khan');
  });

  // Not found (D64)
  test('AC-04.22 · unknown address answers 404', async ({ page }) => {
    const res = await page.goto('/no-such-address/'); expect(res?.status()).toBe(404);
  });
  test('AC-04.23 · unknown address shows the Not found window', async ({ page }) => {
    await page.goto('/no-such-address/'); await expect(title(page)).toHaveText('Not found');
  });
  test('AC-04.24 · Not found links home', async ({ page }) => {
    await page.goto('/no-such-address/'); await expect(page.getByTestId('not-found-home-link')).toHaveAttribute('href', '/');
  });
  test('AC-04.25 · Not found shows the icons', async ({ page }) => {
    await page.goto('/no-such-address/'); await expect(page.getByTestId('icon')).toHaveCount(6);
  });

  // Keyboard (D76)
  test('AC-04.31 · Tab reaches the first icon first', async ({ page, browserName }) => {
    await page.goto('/'); await page.keyboard.press(browserName === 'webkit' ? 'Alt+Tab' : 'Tab');
    await expect(page.getByTestId('icon').first()).toBeFocused();
  });
  test('AC-04.32 · Enter on an icon opens it', async ({ page }) => {
    await page.goto('/'); await icon(page, 'resume').focus(); await page.keyboard.press('Enter');
    await expect(title(page)).toHaveText('Resume');
  });
  test('AC-04.33 · opening by keyboard moves focus to the window title', async ({ page }) => {
    await page.goto('/'); await icon(page, 'resume').focus(); await page.keyboard.press('Enter');
    await expect(title(page)).toHaveText('Resume'); await expect(title(page)).toBeFocused();
  });
  test('AC-04.34 · Space on an icon opens it', async ({ page }) => {
    await page.goto('/'); await icon(page, 'resume').focus(); await page.keyboard.press('Space');
    await expect(title(page)).toHaveText('Resume');
  });
  test('AC-04.35 · closing returns focus to the icon', async ({ page }) => {
    await page.goto('/'); await icon(page, 'resume').focus(); await page.keyboard.press('Enter');
    await expect(title(page)).toHaveText('Resume'); await page.keyboard.press('Escape');
    await expect(icon(page, 'resume')).toBeFocused();
  });
  test('AC-04.36 · closing a post focuses the Blog icon', async ({ page }) => {
    await page.goto('/blog/newest-post/'); await page.keyboard.press('Escape');
    await expect(icon(page, 'blog')).toBeFocused();
  });
  test('AC-04.37 · closing Not found focuses the first icon', async ({ page }) => {
    await page.goto('/no-such-address/'); await page.keyboard.press('Escape');
    await expect(page.getByTestId('icon').first()).toBeFocused();
  });

  test('AC-04.46 · a post link moves focus to the window title', async ({ page }) => {
    await page.goto('/blog/'); await page.getByTestId('post-link').first().click();
    await expect(page).toHaveURL(/newest-post/); await expect(title(page)).toBeFocused();
  });
  test('AC-04.47 · Back moves focus to the window title', async ({ page }) => {
    await page.goto('/'); await icon(page, 'resume').click(); await expect(title(page)).toHaveText('Resume');
    await page.goBack(); await expect(title(page)).toHaveText('About'); await expect(title(page)).toBeFocused();
  });
  test('AC-04.48 · Back after closing Not found shows Not found', async ({ page }) => {
    await page.goto('/no-such-address/'); await closeAndWait(page);
    await page.goBack(); await expect(title(page)).toHaveText('Not found');
  });

  // The window as a dialog
  test('AC-04.38 · window role is dialog', async ({ page }) => {
    await page.goto('/resume/'); await expect(win(page)).toHaveAttribute('role', 'dialog');
  });
  test('AC-04.39 · window is not modal', async ({ page }) => {
    await page.goto('/resume/'); await expect(win(page)).toHaveAttribute('aria-modal', 'false');
  });
  test('AC-04.40 · window is labelled by its title', async ({ page }) => {
    await page.goto('/resume/');
    const id = await title(page).getAttribute('id');
    await expect(win(page)).toHaveAttribute('aria-labelledby', id!);
  });
});

for (const id of ['S12', 'S14'] as const) {
  test.describe(id, () => {
    test.use(use(id));
    test(`AC-04.26 · ${id} · every icon can be clicked with a window open`, async ({ page }) => {
      await page.goto('/resume/');
      for (const i of await page.getByTestId('icon').all()) await i.click({ trial: true, timeout: 2000 });
    });
  });
}

test.describe('S6 touch', () => {
  test.use(use('S6'));
  test('AC-04.49 · S6 · tapping an icon opens it', async ({ page }) => {
    await page.goto('/blog/'); await icon(page, 'resume').tap();
    await expect(title(page)).toHaveText('Resume');
  });
});

test.describe('S12', () => {
  test.use(use('S12'));
  test('AC-04.27 · many icons · window is 24px right of the icons', async ({ page }) => {
    await page.goto(`${MANY}/resume/`);
    await win(page).evaluate((el) => Promise.all(el.getAnimations().map((a) => a.finished)));
    const rights = await page.getByTestId('icon').evaluateAll((els) => els.map((e) => e.getBoundingClientRect().right));
    const box = (await win(page).boundingBox())!;
    expect(box.x).toBeGreaterThanOrEqual(Math.max(...rights) + 24 - 1);
  });
  test('AC-04.28 · many icons · window right edge is 24px inside', async ({ page }) => {
    await page.goto(`${MANY}/resume/`);
    await win(page).evaluate((el) => Promise.all(el.getAnimations().map((a) => a.finished)));
    const box = (await win(page).boundingBox())!;
    expect(box.x + box.width).toBeLessThanOrEqual(800 - 24 + 1);
  });
  test('AC-04.29 · many icons · icons wrap into columns', async ({ page }) => {
    await page.goto(`${MANY}/`);
    const lefts = await page.getByTestId('icon').evaluateAll((els) => els.map((e) => Math.round(e.getBoundingClientRect().left)));
    expect(new Set(lefts).size).toBeGreaterThan(1);
  });
});

test.describe('Zero posts', () => {
  test.use(use('S9'));
  test('AC-04.30 · /blog/ says No posts yet.', async ({ page }) => {
    await page.goto(`${ZERO}/blog/`); await expect(win(page)).toContainText('No posts yet.');
  });
});
