// Playwright is the project's test tool (see decisions.md).
// For now it runs the prototype's laptop checks; the testDir moves when the prototype is removed.
const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './prototype/tests',
  reporter: [['list']],
  use: { baseURL: 'http://localhost:8765' },
  webServer: {
    command: 'python3 -m http.server 8765 --bind 127.0.0.1',
    url: 'http://localhost:8765/prototype/',
    reuseExistingServer: true,
    stderr: 'ignore',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
  ],
});
