import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://raleighnc.gov/');
  await page.getByRole('button', { name: 'Open search' }).click();
  await page.getByRole('searchbox', { name: 'Search' }).click();
  await page.getByRole('region', { name: 'Search Form' }).getByLabel('Search').fill('police districts');
  await page.getByRole('region', { name: 'Search Form' }).getByLabel('Search').press('Enter');
  await expect( page.getByRole('link', { name: 'Raleigh Police Districts City' })).toBeVisible();
  await expect( page.getByRole('link', { name: 'Northwest District The' })).toBeVisible();
});