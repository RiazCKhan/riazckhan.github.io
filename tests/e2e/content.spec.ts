// 03 · App model checks at S9 (desktop view). The S2 checks are in phone.spec.ts.
import { test, expect, type Page } from '@playwright/test';
import { use, ZERO } from './sizes';

const inWin = (page: Page, id: string) => page.getByTestId('window').getByTestId(id);
const open = async (page: Page, sel: string) => { await page.goto('/'); await page.locator(sel).click(); };
const project = (id: string) => `[data-testid="icon"][data-app="project"][data-id="${id}"]`;
const NEWEST = 'Newest post with a long title that needs to wrap';

test.use(use('S9'));

// Icons
test('AC-03.1 · 6 icons', async ({ page }) => { await page.goto('/'); await expect(page.getByTestId('icons').getByTestId('icon')).toHaveCount(6); });
test('AC-03.2 · icon order by app', async ({ page }) => {
  await page.goto('/');
  expect(await page.getByTestId('icon').evaluateAll((e) => e.map((i) => (i as HTMLElement).dataset.app)))
    .toEqual(['about', 'resume', 'blog', 'project', 'project', 'project']);
});
test('AC-03.3 · project labels in order', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('[data-app="project"] [data-testid="icon-label"]')).toHaveText(['Zephyr', 'Atlas', 'Moss']);
});
test('AC-03.6 · zero posts · no Blog icon', async ({ page }) => {
  await page.goto(`${ZERO}/`);
  await expect(page.getByTestId('icon')).toHaveCount(5); // proves the page loaded with icons
  await expect(page.locator('[data-testid="icon"][data-app="blog"]')).toHaveCount(0);
});

// About
test('AC-03.7 · About content in the window', async ({ page }) => { await page.goto('/'); await expect(inWin(page, 'about-content')).toBeVisible(); });

// Blog
test('AC-03.8 · 3 post links', async ({ page }) => { await open(page, '[data-app="blog"]'); await expect(inWin(page, 'post-list').getByTestId('post-link')).toHaveCount(3); });
test('AC-03.9 · post titles newest first', async ({ page }) => {
  await open(page, '[data-app="blog"]');
  await expect(inWin(page, 'post-link-title')).toHaveText([NEWEST, 'Middle post', 'Oldest post']);
});
test('AC-03.10 · post dates', async ({ page }) => {
  await open(page, '[data-app="blog"]');
  await expect(inWin(page, 'post-link-date')).toHaveText(['1 Nov 2026', '1 Jun 2026', '15 Jan 2026']);
});

// Project
test('AC-03.12 · Zephyr name', async ({ page }) => { await open(page, project('zephyr')); await expect(inWin(page, 'project-name')).toHaveText('Zephyr'); });
test('AC-03.13 · Zephyr window title', async ({ page }) => { await open(page, project('zephyr')); await expect(page.getByTestId('window-title')).toHaveText('Zephyr'); });
test('AC-03.14 · Zephyr icon image loaded', async ({ page }) => {
  await open(page, project('zephyr'));
  await expect.poll(() => inWin(page, 'project-icon-image').evaluate((i) => (i as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
});
for (const [n, id] of [[15, 'project-summary'], [16, 'project-writeup'], [17, 'project-tools'], [18, 'project-source-link'], [19, 'project-screenshots']] as const) {
  test(`AC-03.${n} · Zephyr ${id} visible`, async ({ page }) => { await open(page, project('zephyr')); await expect(inWin(page, id)).toBeVisible(); });
}
test('AC-03.20 · Zephyr year', async ({ page }) => { await open(page, project('zephyr')); await expect(inWin(page, 'project-year-value')).toHaveText('2026'); });
test('AC-03.21 · Zephyr launch address', async ({ page }) => { await open(page, project('zephyr')); await expect(inWin(page, 'launch-button')).toHaveAttribute('href', 'https://apps.apple.com/app/id0000000001'); });
test('AC-03.22 · launch opens in the same tab', async ({ page }) => {
  await open(page, project('zephyr'));
  const target = await inWin(page, 'launch-button').getAttribute('target');
  expect(target === null || target === '_self').toBe(true);
});
test('AC-03.23 · Zephyr launch label', async ({ page }) => { await open(page, project('zephyr')); await expect(inWin(page, 'launch-button')).toHaveText('View on App Store'); });
test('AC-03.24 · Atlas launch address', async ({ page }) => { await open(page, project('atlas')); await expect(inWin(page, 'launch-button')).toHaveAttribute('href', 'https://atlas.example.com/'); });
test('AC-03.25 · Atlas launch label', async ({ page }) => { await open(page, project('atlas')); await expect(inWin(page, 'launch-button')).toHaveText('Visit website'); });
for (const [n, id] of [[26, 'project-source-link'], [27, 'project-screenshots'], [28, 'project-year']] as const) {
  test(`AC-03.${n} · Moss has no ${id}`, async ({ page }) => {
    await open(page, project('moss-garden')); await expect(inWin(page, 'project-writeup')).toBeVisible();
    await expect(inWin(page, id)).toHaveCount(0);
  });
}

// Post
test('AC-03.30 · post title', async ({ page }) => { await page.goto('/blog/'); await inWin(page, 'post-link').first().click(); await expect(inWin(page, 'post-title')).toHaveText(NEWEST); });
test('AC-03.31 · post date', async ({ page }) => { await page.goto('/blog/'); await inWin(page, 'post-link').first().click(); await expect(inWin(page, 'post-date')).toHaveText('1 Nov 2026'); });
test('AC-03.32 · post text', async ({ page }) => { await page.goto('/blog/'); await inWin(page, 'post-link').first().click(); await expect(inWin(page, 'post-text')).toBeVisible(); });
test('AC-03.41 · All posts link', async ({ page }) => { await page.goto('/blog/'); await inWin(page, 'post-link').first().click(); await expect(inWin(page, 'all-posts-link')).toHaveAttribute('href', '/blog/'); });

// Resume
test('AC-03.34 · resume content', async ({ page }) => { await open(page, '[data-app="resume"]'); await expect(inWin(page, 'resume-content')).toBeVisible(); });
test('AC-03.35 · PDF link', async ({ page }) => { await open(page, '[data-app="resume"]'); await expect(inWin(page, 'resume-pdf')).toHaveAttribute('href', /\.pdf$/); });
test('AC-03.36 · GitHub link', async ({ page }) => { await open(page, '[data-app="resume"]'); await expect(inWin(page, 'resume-link-github')).toHaveAttribute('href', /^https:\/\/github\.com\//); });
test('AC-03.37 · LinkedIn link', async ({ page }) => { await open(page, '[data-app="resume"]'); await expect(inWin(page, 'resume-link-linkedin')).toHaveAttribute('href', /^https:\/\/www\.linkedin\.com\//); });
test('AC-03.38 · email link', async ({ page }) => { await open(page, '[data-app="resume"]'); await expect(inWin(page, 'resume-link-email')).toHaveAttribute('href', /^mailto:/); });
test('AC-03.39 · no phone link', async ({ page }) => {
  await open(page, '[data-app="resume"]'); await expect(inWin(page, 'resume-content')).toBeVisible();
  await expect(page.getByTestId('window').locator('a[href^="tel:"]')).toHaveCount(0);
});
test('AC-03.42 · Resume window title', async ({ page }) => { await open(page, '[data-app="resume"]'); await expect(page.getByTestId('window-title')).toHaveText('Resume'); });

// IDs
test('AC-03.44 · Moss address uses its ID', async ({ page }) => { await open(page, project('moss-garden')); await expect(page).toHaveURL(/\/projects\/moss-garden\/$/); });
