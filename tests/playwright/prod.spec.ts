import { test, expect } from '@playwright/test';

test('Homepage: HTML Loads', async ({ page }) => {
  await page.goto('https://raleighnc.gov/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle( 'RaleighNC.gov | Raleighnc.gov');  
});

test('Homepage: Find My Service', async ({ page }) => {
  await page.goto('https://raleighnc.gov/');
  await page.getByRole('combobox', { name: 'Search' }).click();
  await page.getByRole('combobox', { name: 'Search' }).fill('1 exc');
  await page.getByRole('option', { name: '1 Exchange Plz, Raleigh, NC,' }).click();
  await page.waitForTimeout(3000);
  await expect( page.getByRole('heading', { name: 'Precinct 01-20' })).toBeVisible();
  await page.getByRole('button', { name: 'Search', exact: true }).click();

  await page.screenshot({ path: 'homepage/fms.png' });
  await expect( page.getByRole('heading', { name: 'Precinct 01-20' })).toBeVisible();
});

