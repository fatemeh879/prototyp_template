import { defineConfig, devices } from '@playwright/test';

/**
 * Playwright Configuration for Authentication Testing
 * Supports both mock and real API modes for comprehensive testing
 */
export default defineConfig({
  testDir: './tests/e2e',

  // Test execution settings
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'html',

  // Global test timeout and expect timeout
  timeout: 30000,
  expect: {
    timeout: 5000,
  },

  use: {
    // Base URL for the application
    baseURL: process.env.VITE_DEV_SERVER_URL || 'http://localhost:5175',

    // Browser settings for test stability
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',

    // Viewport for consistent testing
    viewport: { width: 1280, height: 720 },

    // Ignore HTTPS errors for local development
    ignoreHTTPSErrors: true,

    // Extra HTTP headers for API testing
    extraHTTPHeaders: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
    },
  },

  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        // Use test-specific storage state for isolation
        storageState: undefined,
      },
    },

    // Uncomment other browsers for full cross-browser testing
    // {
    //   name: 'firefox',
    //   use: {
    //     ...devices['Desktop Firefox'],
    //     storageState: undefined,
    //   },
    // },

    // {
    //   name: 'webkit',
    //   use: {
    //     ...devices['Desktop Safari'],
    //     storageState: undefined,
    //   },
    // },

    // // Mobile testing for responsive auth forms
    // {
    //   name: 'Mobile Chrome',
    //   use: {
    //     ...devices['Pixel 5'],
    //     storageState: undefined,
    //   },
    // },
  ],

  // Development server configuration
  webServer: process.env.CI
    ? undefined
    : {
        command: 'yarn dev',
        url: 'http://localhost:5175',
        reuseExistingServer: !process.env.CI,
        timeout: 120 * 1000,
      },

  // Global setup for test environment preparation
  globalSetup: './tests/e2e/setup/global-setup.js',
});
