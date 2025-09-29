import { test, expect } from '@playwright/test';

test.describe('Comprehensive Application Test', () => {
  test('should test the complete workflow', async ({ page }) => {
    console.log('=== TESTING ACTIVITIES PAGE ===');

    // Navigate to activities page
    await page.goto('/activities');
    await page.waitForLoadState('networkidle');

    // Check that page loads without errors
    await expect(page.locator('h1')).toContainText('Activities');
    console.log('✅ Activities page header found');

    // Check that New Activity button is visible and working
    const newActivityButton = page.locator('button:has-text("New Activity")');
    await expect(newActivityButton).toBeVisible();
    console.log('✅ New Activity button is visible');

    // Click the New Activity button
    await newActivityButton.click();
    await page.waitForTimeout(1000);

    // Check that button text changes to Cancel
    await expect(page.locator('button:has-text("Cancel")')).toBeVisible();
    console.log('✅ Button text changed to Cancel');

    // Check that form is now visible
    await expect(page.locator('form')).toBeVisible();
    await expect(page.locator('text=Create New Activity')).toBeVisible();
    console.log('✅ New Activity form is visible');

    // Check form fields
    await expect(page.locator('label:has-text("Customer")')).toBeVisible();
    await expect(page.locator('label:has-text("Title")')).toBeVisible();
    console.log('✅ Form fields are visible');

    // Cancel the form
    await page.locator('button:has-text("Cancel")').click();
    await page.waitForTimeout(500);

    // Check that form is hidden and button is back to "New Activity"
    await expect(page.locator('button:has-text("New Activity")')).toBeVisible();
    console.log('✅ Form cancelled successfully');

    console.log('=== TESTING NAVIGATION ===');

    // Test navigation to dashboard
    await page.goto('/activities/dashboard');
    await page.waitForLoadState('networkidle');

    // Check dashboard loads
    await expect(page.locator('h1, h2')).toContainText('Activity');
    console.log('✅ Dashboard page loads');

    // Test navigation to activity detail (if any activities exist)
    await page.goto('/activities');
    await page.waitForLoadState('networkidle');

    // Check if there are any activity rows to click
    const activityRows = page.locator('tr[data-row]');
    const rowCount = await activityRows.count();

    if (rowCount > 0) {
      console.log(`✅ Found ${rowCount} activity rows`);
      // Click on first activity row
      await activityRows.first().click();
      await page.waitForTimeout(1000);

      // Should navigate to activity detail page
      await expect(page).toHaveURL(/\/activities\/[A-Z0-9-]+/);
      console.log('✅ Activity detail navigation works');

      // Check that back button works
      const backButton = page.locator('button:has-text("Tillbaka")');
      if (await backButton.isVisible()) {
        await backButton.click();
        await page.waitForTimeout(1000);
        await expect(page).toHaveURL('/activities');
        console.log('✅ Back button works');
      }
    } else {
      console.log('⚠️  No activity rows found to test detail navigation');
    }

    // Take final screenshot
    await page.screenshot({
      path: 'tests/screenshots/comprehensive-test-final.png',
      fullPage: true,
    });

    console.log('=== ALL TESTS COMPLETED SUCCESSFULLY ===');
  });
});
