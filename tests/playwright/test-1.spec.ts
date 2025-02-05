import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://raleighnc.gov/');
  await page.getByRole('combobox', { name: 'Search' }).click();
  await page.getByRole('combobox', { name: 'Search' }).fill('1 exc');
  await page.getByRole('option', { name: '1 Exchange Plz, Raleigh, NC,' }).click();
  await page.getByRole('button', { name: 'Search', exact: true }).click();

});
