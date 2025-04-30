import { test, expect } from '@playwright/test';

test('Webform: Test Submission', async ({ page }) => {
  await page.goto('https://raleighnc.gov/playwright-test/hearing');
  await page.getByRole('textbox', { name: 'First' }).fill('Nicole');
  await page.getByRole('textbox', { name: 'Last' }).fill('Benes');
  await page.locator('div').filter({ hasText: /^- Select -$/ }).first().click();
  await page.getByRole('option', { name: 'March 3rd, 2150 Press to' }).click();
  await page.getByRole('textbox', { name: 'Address', exact: true }).fill('1 Exchange Plaza');
  await page.getByRole('textbox', { name: 'City/Town' }).fill('Raleigh');
  await page.getByLabel('State/Province').selectOption('North Carolina');
  await page.getByRole('textbox', { name: 'ZIP/Postal Code' }).fill('12345');
  await page.getByRole('textbox', { name: 'Phone', exact: true }).fill('0987654321');
  await page.getByRole('textbox', { name: 'Email Address Email Address' }).fill('nicole.benes@raleighnc.gov');
  await page.getByRole('textbox', { name: 'Optional: Please provide' }).fill('DISABLE');
  await page.locator('span#select2-edit-hearing-description2-container').click();
  await page.getByRole('option', { name: 'Public Nuisance Abatement — 1503 Beauty Avenue (District C)' }).click();
  await page.getByText('opposed').click();
  await page.getByRole('textbox', { name: 'Optional: Please provide' }).fill('DISABLE');
  await page.getByRole('button', { name: 'Submit button' }).click();
  await expect( page.getByText('Your request has been submitted. A confirmation email will be sent to the email provided.') ).toBeVisible();
});

