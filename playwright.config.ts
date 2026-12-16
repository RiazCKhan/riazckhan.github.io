// Playwright is the test tool (D49). Tests run against the built site with the
// fixed test content (03), in Chromium and WebKit, in a fixed time zone.
import { defineConfig, devices } from '@playwright/test';

// Ports differ from Astro's default (4321) so a running `npm run dev` is never tested by mistake,
// and servers are never reused, so every run tests a fresh build.
export const ZERO_POSTS_URL = 'http://localhost:4402';

export default defineConfig({
  testDir: './tests/e2e',
  reporter: process.env.CI ? [['list'], ['github']] : [['list']],
  forbidOnly: !!process.env.CI,
  use: { baseURL: 'http://localhost:4401', timezoneId: 'America/Los_Angeles' },
  webServer: [
    {
      command: 'npm run build:test && npx astro preview --outDir dist-test --port 4401 --ignore-lock',
      url: 'http://localhost:4401/',
      env: { TZ: 'America/Los_Angeles' },
      reuseExistingServer: false,
      timeout: 120_000,
    },
    {
      command: 'npm run build:test-zero && npx astro preview --outDir dist-test-zero --port 4402 --ignore-lock',
      url: `${ZERO_POSTS_URL}/`,
      env: { TZ: 'America/Los_Angeles' },
      reuseExistingServer: false,
      timeout: 120_000,
    },
  ],
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
  ],
});
