import { test, expect } from '@playwright/test';

test.describe('Navigation and Form Tests', () => {
  test('should navigate to new activity page when clicking New Activity button', async ({
    page,
  }) => {
    console.log('=== TESTING NEW ACTIVITY NAVIGATION ===');

    // Navigate to activities page
    await page.goto('/activities');
    await page.waitForLoadState('networkidle');

    // Check that page loads correctly
    await expect(page.locator('h1')).toContainText('Activities');
    console.log('✅ Activities page loaded');

    // Find and click the New Activity button
    const newActivityButton = page.locator('button:has-text("New Activity")');
    await expect(newActivityButton).toBeVisible();
    console.log('✅ New Activity button is visible');

    await newActivityButton.click();

    // Wait for navigation
    await page.waitForURL('**/activities/new');
    console.log('✅ Navigated to /activities/new');

    // Verify we're on the new activity page
    await expect(page).toHaveURL(/\/activities\/new/);

    // Check that the form page has loaded
    await expect(page.locator('h1')).toBeVisible();
    console.log('✅ New activity form page loaded');

    // Take screenshot
    await page.screenshot({ path: 'tests/screenshots/new-activity-form.png', fullPage: true });
  });

  test('should have working back button on new activity form', async ({ page }) => {
    console.log('=== TESTING BACK BUTTON FUNCTIONALITY ===');

    // Go directly to new activity page
    await page.goto('/activities/new');
    await page.waitForLoadState('networkidle');

    // Find the back button (Tillbaka)
    const backButton = page.locator('button:has-text("Tillbaka")');
    await expect(backButton).toBeVisible();
    console.log('✅ Back button (Tillbaka) is visible');

    await backButton.click();

    // Wait for navigation back to activities list
    await page.waitForURL('**/activities');
    console.log('✅ Navigated back to /activities');

    // Verify we're back on the activities list page
    await expect(page).toHaveURL(/\/activities$/);
    await expect(page.locator('h1')).toContainText('Activities');
    console.log('✅ Back navigation successful');

    // Take screenshot
    await page.screenshot({ path: 'tests/screenshots/back-navigation.png', fullPage: true });
  });

  test('should not show activity list on new activity form page', async ({ page }) => {
    console.log('=== TESTING FORM PAGE LAYOUT ===');

    // Go to new activity page
    await page.goto('/activities/new');
    await page.waitForLoadState('networkidle');

    // Check that we don't see the activity list table
    const activityTable = page.locator('table');
    await expect(activityTable).not.toBeVisible();
    console.log('✅ Activity list table is not visible on form page');

    // Check that we have a form instead
    const form = page.locator('form');
    await expect(form).toBeVisible();
    console.log('✅ Form is visible on new activity page');

    // Take screenshot
    await page.screenshot({ path: 'tests/screenshots/form-without-list.png', fullPage: true });
  });
});
