import { test, expect } from '@playwright/test';

test.describe('Button Click Test', () => {
  test('should click New Activity button and check form appearance', async ({ page }) => {
    // Navigate to the activities page
    await page.goto('/activities');
    await page.waitForLoadState('networkidle');

    console.log('=== INITIAL STATE ===');

    // Check initial state
    const initialButton = page.locator('button:has-text("New Activity")');
    await expect(initialButton).toBeVisible();

    const initialButtonText = await initialButton.textContent();
    console.log(`Initial button text: "${initialButtonText}"`);

    // Take screenshot before click
    await page.screenshot({ path: 'tests/screenshots/before-click.png', fullPage: true });

    console.log('=== CLICKING BUTTON ===');

    // Click the button
    await initialButton.click();

    // Wait a moment for any state changes
    await page.waitForTimeout(1000);

    console.log('=== AFTER CLICK STATE ===');

    // Check if button text changed
    const afterClickButton = page.locator(
      'button:has-text("Cancel"), button:has-text("New Activity")'
    );
    const afterClickButtonText = await afterClickButton.textContent();
    console.log(`After click button text: "${afterClickButtonText}"`);

    // Check for form
    const forms = await page.locator('form').count();
    console.log(`Forms found after click: ${forms}`);

    // Check for form-related elements
    const createNewActivityText = await page.locator('text=Create New Activity').count();
    console.log(`"Create New Activity" text found: ${createNewActivityText}`);

    const customerLabel = await page.locator('label:has-text("Customer")').count();
    console.log(`Customer label found: ${customerLabel}`);

    const titleLabel = await page.locator('label:has-text("Title")').count();
    console.log(`Title label found: ${titleLabel}`);

    // Take screenshot after click
    await page.screenshot({ path: 'tests/screenshots/after-click.png', fullPage: true });

    // Check browser console for any errors
    const consoleMessages = [];
    page.on('console', msg => consoleMessages.push(msg.text()));

    // Wait a bit more to see if anything appears
    await page.waitForTimeout(2000);

    console.log('=== CONSOLE MESSAGES ===');
    consoleMessages.forEach(msg => console.log(`Console: ${msg}`));

    // Final check for any changes
    const finalForms = await page.locator('form').count();
    console.log(`Final forms count: ${finalForms}`);

    // Take a final screenshot
    await page.screenshot({ path: 'tests/screenshots/final-state.png', fullPage: true });
  });
});
