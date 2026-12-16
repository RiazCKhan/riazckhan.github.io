// Playwright is the test tool (D49). Tests run against the built site with the
// fixed test content (03), in Chromium and WebKit, in a fixed time zone.
import { defineConfig, devices } from '@playwright/test';

export const ZERO_POSTS_URL = 'http://localhost:4322';

export default defineConfig({
  testDir: './tests/e2e',
  reporter: process.env.CI ? [['list'], ['github']] : [['list']],
  forbidOnly: !!process.env.CI,
  use: { baseURL: 'http://localhost:4321', timezoneId: 'America/Los_Angeles' },
  webServer: [
    {
      command: 'npm run build:test && npx astro preview --outDir dist-test --port 4321 --ignore-lock',
      url: 'http://localhost:4321/',
      reuseExistingServer: !process.env.CI,
      timeout: 120_000,
    },
    {
      command: 'npm run build:test-zero && npx astro preview --outDir dist-test-zero --port 4322 --ignore-lock',
      url: `${ZERO_POSTS_URL}/`,
      reuseExistingServer: !process.env.CI,
      timeout: 120_000,
    },
  ],
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
  ],
});
