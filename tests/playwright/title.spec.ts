import { test, expect } from '@playwright/test';

test('Homepage: HTML Loads', async ({ page }) => {
  await page.goto('https://raleighnc.gov/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle( 'RaleighNC.gov | Raleighnc.gov');  
});



