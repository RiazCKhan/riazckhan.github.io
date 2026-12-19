// Playwright is the test tool (D49). Tests run against the built site with the
// fixed test content (03), in Chromium and WebKit, in a fixed time zone.
import { defineConfig, devices } from '@playwright/test';
import { ZERO, MANY } from './tests/e2e/sizes';

// Ports differ from Astro's default (4321) so a running `npm run dev` is never tested by mistake,
// and servers are never reused, so every run tests a fresh build.

export default defineConfig({
  testDir: './tests/e2e',
  reporter: process.env.CI ? [['list'], ['github']] : [['list']],
  forbidOnly: !!process.env.CI,
  // Motion is pinned to "no preference" so no check depends on the machine's setting (P12).
  // Checks of the reduced-motion case ask for it with page.emulateMedia.
  use: { baseURL: 'http://localhost:4401', timezoneId: 'America/Los_Angeles', reducedMotion: 'no-preference' },
  webServer: [
    {
      command: 'npm run build:test && npx astro preview --outDir dist-test --port 4401 --ignore-lock',
      url: 'http://localhost:4401/',
      env: { TZ: 'America/Los_Angeles' },
      reuseExistingServer: false,
      timeout: 120_000,
    },
    {
      command: 'npm run build:test-many && npx astro preview --outDir dist-test-many --port 4403 --ignore-lock',
      url: `${MANY}/`,
      env: { TZ: 'America/Los_Angeles' },
      reuseExistingServer: false,
      timeout: 120_000,
    },
    {
      command: 'npm run build:test-zero && npx astro preview --outDir dist-test-zero --port 4402 --ignore-lock',
      url: `${ZERO}/`,
      env: { TZ: 'America/Los_Angeles' },
      reuseExistingServer: false,
      timeout: 120_000,
    },
    {
      // The real build (the real content), for the launch smoke check (08).
      command: 'npm run build && npx astro preview --outDir dist --port 4404 --ignore-lock',
      url: 'http://localhost:4404/',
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
