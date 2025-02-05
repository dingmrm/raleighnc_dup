import { test, expect } from '@playwright/test';

test('Webform: Test Submission', async ({ page }) => {
  await page.goto('https://raleighnc.gov/form/nicole-test-webform');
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
  await page.getByRole('option', { name: 'Public Nuisance Abatement — 1503 Beauty Avenue (District C)' }).click();
  await page.getByText('opposed').click();
  await page.getByRole('button', { name: 'Submit button' }).click();
  await page.waitForTimeout(3000);
  await expect( page.getByRole('alert')).toBeVisible();
  //  await expect( page.getByText(' There was an error during validation of your form submission, please try to reload the page and submit form again. '));
  await page.getByRole('textbox', { name: 'Optional: Please provide' }).fill('DISABLE');
  await page.waitForTimeout(10000);
  await page.getByRole('button', { name: 'Submit button' }).click();
  await expect( page.getByText('Your request has been submitted. A confirmation email will be sent to the email provided.') ).toBeVisible();
});

