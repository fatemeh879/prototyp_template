import { test, expect } from '@playwright/test';

test.describe('Debug Button Issues', () => {
  test('should debug button visibility and form interaction', async ({ page }) => {
    // Navigate to the activities page
    await page.goto('/activities');
    await page.waitForLoadState('networkidle');

    // Take a full screenshot to see what's actually on the page
    await page.screenshot({ path: 'tests/screenshots/debug-full-page.png', fullPage: true });

    // Debug: Log all button elements on the page
    const allButtons = await page.locator('button').all();
    console.log(`Found ${allButtons.length} button elements on page`);

    for (let i = 0; i < allButtons.length; i++) {
      const buttonText = await allButtons[i].textContent();
      const isVisible = await allButtons[i].isVisible();
      console.log(`Button ${i + 1}: "${buttonText}" - Visible: ${isVisible}`);
    }

    // Debug: Check if ViewControls component exists
    const viewControls = page.locator('[class*="ViewControls"], .view-controls');
    const viewControlsExists = await viewControls.count();
    console.log(`ViewControls elements found: ${viewControlsExists}`);

    // Debug: Check for any element containing "New Activity"
    const newActivityElements = page.locator('*:has-text("New Activity")');
    const newActivityCount = await newActivityElements.count();
    console.log(`Elements containing "New Activity": ${newActivityCount}`);

    if (newActivityCount > 0) {
      for (let i = 0; i < newActivityCount; i++) {
        const element = newActivityElements.nth(i);
        const tagName = await element.evaluate(el => el.tagName);
        const isVisible = await element.isVisible();
        const textContent = await element.textContent();
        console.log(
          `New Activity element ${i + 1}: ${tagName} - "${textContent}" - Visible: ${isVisible}`
        );
      }
    }

    // Debug: Check for form elements
    const forms = page.locator('form');
    const formCount = await forms.count();
    console.log(`Form elements found: ${formCount}`);

    // Debug: Check for any elements with addActions or similar
    const actionElements = page.locator(
      '[class*="action"], [class*="button"], [data-testid*="action"]'
    );
    const actionCount = await actionElements.count();
    console.log(`Action-related elements found: ${actionCount}`);

    // Debug: Check the HTML structure around where buttons should be
    const pageContent = await page.content();

    // Look for specific patterns in the HTML
    const hasViewControls =
      pageContent.includes('ViewControls') || pageContent.includes('view-controls');
    const hasAddActions = pageContent.includes('addActions') || pageContent.includes('add-actions');
    const hasNewActivity = pageContent.includes('New Activity');

    console.log(`HTML contains ViewControls: ${hasViewControls}`);
    console.log(`HTML contains addActions: ${hasAddActions}`);
    console.log(`HTML contains "New Activity": ${hasNewActivity}`);

    // Try to find the specific button with different selectors
    const buttonSelectors = [
      'button:has-text("New Activity")',
      '[role="button"]:has-text("New Activity")',
      '*:has-text("New Activity")',
      'button',
      '[class*="btn"]',
    ];

    for (const selector of buttonSelectors) {
      const elements = await page.locator(selector).count();
      console.log(`Selector "${selector}" found ${elements} elements`);
    }
  });
});
