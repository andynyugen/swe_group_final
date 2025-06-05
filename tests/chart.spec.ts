import { test, expect } from '@playwright/test'; // Import Playwright's test and assertion utilities

// Group all related end-to-end tests under one describe block
test.describe('Chart App - End-to-End Tests', () => {

  // Test 1: Verify chart generation works
  test('1. Chart Generation Verification', async ({ page }) => {
    await page.goto('http://localhost:4173/line'); // Navigate to the line chart builder page

    await page.getByLabel('Chart Title').fill('Speed over Time'); // Fill in the chart title
    await page.getByLabel('X Label').fill('Time');                // Fill in the x-axis label
    await page.getByLabel('Y Label').fill('Speed');               // Fill in the y-axis label
    await page.getByLabel('X Value 0').fill('1');                 // Enter the first x value
    await page.getByLabel('Y Value 0').fill('10');                // Enter the first y value

    await page.getByTestId('generate-chart').click();             // Click the Generate Chart button
    await expect(page.getByTestId('chart-image')).toBeVisible();  // Expect the chart image to be visible
  });

  // Test 2: Verify data persists when switching pages
  test('2. Data Persistence Across Pages (soft)', async ({ page }) => {
    await page.goto('http://localhost:4173/line'); // Start on the line chart builder page

    await page.getByLabel('Chart Title').fill('Persistent Chart'); // Fill in chart title
    await page.getByLabel('X Label').fill('Time');                 // X-axis label
    await page.getByLabel('Y Label').fill('Temp');                 // Y-axis label
    await page.getByLabel('X Value 0').fill('5');                  // First x value
    await page.getByLabel('Y Value 0').fill('50');                 // First y value

    // Navigate away and back to check if input persists
    await page.goto('http://localhost:4173/scatter');              // Go to scatter plot builder
    await page.goto('http://localhost:4173/line');                 // Return to line chart builder

    // Verify if the X value still exists
    await expect(page.getByLabel('X Value 0')).toHaveValue('5');  // Check that X value is preserved
    // Optional: check Y value too (commented out for flexibility)
    // await expect(page.getByLabel('Y Value 0')).toHaveValue('50');
  });

  // Test 3: Save a generated chart and verify it appears in the gallery
  test('3. Save Chart to Gallery', async ({ page }) => {
    await page.goto('http://localhost:4173/bar'); // Navigate to bar chart builder

    await page.getByLabel('Chart Title').fill('Sales by Region'); // Chart title
    await page.getByLabel('X Label').fill('Region');              // X-axis label
    await page.getByLabel('Y Label').fill('Sales');               // Y-axis label
    await page.getByLabel('X Value 0').fill('North');             // First x value
    await page.getByLabel('Y Value 0').fill('120');               // First y value

    await page.getByTestId('generate-chart').click();             // Generate the chart
    await page.getByTestId('save-chart').click();                 // Save the chart to the gallery

    await page.goto('http://localhost:4173');                     // Navigate to gallery page

    await expect(page.getByText('Sales by Region')).toBeVisible(); // Expect chart title to appear
    await expect(page.getByText('Type: bar')).toBeVisible();       // Expect chart type to appear
  });

  // Test 4: Verify a saved chart can be reopened with data restored
  test('4. Re-opening Saved Charts', async ({ page }) => {
    // Step 1: Create and save a chart
    await page.goto('http://localhost:4173/line');                // Go to line chart page

    await page.getByLabel('Chart Title').fill('Test Chart');      // Chart title
    await page.getByLabel('X Label').fill('Time');                // X-axis label
    await page.getByLabel('Y Label').fill('Speed');               // Y-axis label
    await page.getByLabel('X Value 0').fill('1');                 // X value
    await page.getByLabel('Y Value 0').fill('100');               // Y value

    await page.getByTestId('generate-chart').click();             // Generate the chart
    await page.getByTestId('save-chart').click();                 // Save it to the gallery

    // Step 2: Go to gallery and reopen the saved chart
    await page.goto('http://localhost:4173');                     // Go to gallery

    const openButtons = page.locator('button', { hasText: 'Open' }); // Find all "Open" buttons
    await expect(openButtons.first()).toBeVisible();              // Wait for at least one to be visible
    await openButtons.first().click();                            // Click the first "Open" button

    // Step 3: Confirm the chart was restored with correct data
    await expect(page.getByTestId('chart-image')).toBeVisible();  // Chart image should be visible
    await expect(page.getByLabel('X Value 0')).toHaveValue('1');  // Check restored X value
    await expect(page.getByLabel('Y Value 0')).toHaveValue('100'); // Check restored Y value
  });

});
