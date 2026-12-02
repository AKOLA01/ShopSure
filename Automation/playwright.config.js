// @ts-check
const { defineConfig, devices } = require('@playwright/test');

const BASE_URL = process.env.BASE_URL || 'https://automationexercise.com';
const isCI = !!process.env.CI;

/**
 * ShopSure - Playwright configuration
 *
 * Projects
 *   chromium      Default fast run (bundled Chromium)          -> tests/ui
 *   chrome        Branded Google Chrome  (NFR-03)              -> tests/ui
 *   edge          Branded Microsoft Edge (NFR-03)              -> tests/ui
 *   mobile-chrome Pixel 7 viewport, @responsive tests only      -> tests/ui
 *   api           No browser, REST checks                       -> tests/api
 */
module.exports = defineConfig({
  testDir: './tests',
  outputDir: './test-results',

  timeout: 60_000,
  expect: { timeout: 10_000 },

  fullyParallel: true,
  forbidOnly: isCI,
  // The AUT is a shared public demo site; one retry on CI absorbs network noise
  // without hiding real failures (retried tests are flagged "flaky" in the report).
  retries: isCI ? 1 : 0,
  // Keep the load on the public site polite.
  workers: isCI ? 2 : 4,

  reporter: [
    ['list'],
    ['html', { outputFolder: 'reports/html', open: 'never' }],
    ['junit', { outputFile: 'reports/junit/results.xml' }],
    ['json', { outputFile: 'reports/json/results.json' }],
  ],

  use: {
    baseURL: BASE_URL,
    // automationexercise.com exposes stable data-qa attributes -> page.getByTestId()
    testIdAttribute: 'data-qa',
    actionTimeout: 15_000,
    navigationTimeout: 30_000,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'retain-on-failure',
  },

  projects: [
    {
      name: 'chromium',
      testDir: './tests/ui',
      use: { ...devices['Desktop Chrome'], viewport: { width: 1366, height: 768 } },
    },
    {
      name: 'chrome',
      testDir: './tests/ui',
      use: { ...devices['Desktop Chrome'], channel: 'chrome', viewport: { width: 1366, height: 768 } },
    },
    {
      name: 'edge',
      testDir: './tests/ui',
      use: { ...devices['Desktop Edge'], channel: 'msedge', viewport: { width: 1366, height: 768 } },
    },
    {
      name: 'mobile-chrome',
      testDir: './tests/ui',
      grep: /@responsive/,
      use: { ...devices['Pixel 7'] },
    },
    {
      name: 'api',
      testDir: './tests/api',
      use: { baseURL: BASE_URL },
    },
  ],
});
