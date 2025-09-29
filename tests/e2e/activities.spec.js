import { test, expect } from '@playwright/test';

test.describe('Activities Application', () => {
  test('should load the activities page and display the New Activity button', async ({ page }) => {
    // Navigate to the activities page
    await page.goto('/activities');

    // Wait for the page to load
    await page.waitForLoadState('networkidle');

    // Check that the page has loaded correctly
    await expect(page.locator('h1, h2')).toContainText(['Activities', 'Activity']);

    // Check that the New Activity button is visible
    await expect(page.locator('button', { hasText: 'New Activity' })).toBeVisible();

    // Take a screenshot for debugging
    await page.screenshot({ path: 'tests/screenshots/activities-page.png', fullPage: true });
  });

  test('should expand the new activity form when clicking the button', async ({ page }) => {
    // Navigate to the activities page
    await page.goto('/activities');
    await page.waitForLoadState('networkidle');

    // Click the New Activity button
    await page.locator('button', { hasText: 'New Activity' }).click();

    // Wait for the form to appear
    await page.waitForTimeout(500);

    // Check that the form is visible
    await expect(page.locator('form')).toBeVisible();
    await expect(page.locator('text=Create New Activity')).toBeVisible();

    // Check that required form fields are present
    await expect(page.locator('label', { hasText: 'Customer' })).toBeVisible();
    await expect(page.locator('label', { hasText: 'Activity Type' })).toBeVisible();
    await expect(page.locator('label', { hasText: 'Title' })).toBeVisible();

    // Check that the button text changed to Cancel
    await expect(page.locator('button', { hasText: 'Cancel' })).toBeVisible();

    // Take a screenshot of the expanded form
    await page.screenshot({ path: 'tests/screenshots/new-activity-form.png', fullPage: true });
  });

  test('should navigate to dashboard page', async ({ page }) => {
    // Navigate to the dashboard
    await page.goto('/activities/dashboard');
    await page.waitForLoadState('networkidle');

    // Check that the dashboard has loaded
    await expect(page.locator('h1, h2')).toContainText(['Dashboard', 'Activity Dashboard']);

    // Check for dashboard elements like statistics cards
    await expect(page.locator('[data-testid="stat-card"], .stat-card, .statistics')).toBeVisible();

    // Take a screenshot
    await page.screenshot({ path: 'tests/screenshots/dashboard.png', fullPage: true });
  });

  test('should handle navigation between pages', async ({ page }) => {
    // Start at home
    await page.goto('/');
    await page.waitForLoadState('networkidle');

    // Navigate to activities via sidebar or navigation
    const activitiesLink = page
      .locator('a[href*="/activities"], nav a', { hasText: /Activities?/i })
      .first();
    if (await activitiesLink.isVisible()) {
      await activitiesLink.click();
      await page.waitForLoadState('networkidle');

      // Verify we're on the activities page
      await expect(page).toHaveURL(/\/activities/);
    }

    // Take a final screenshot
    await page.screenshot({ path: 'tests/screenshots/navigation-test.png', fullPage: true });
  });
});
