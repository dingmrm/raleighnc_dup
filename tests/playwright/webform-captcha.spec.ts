import { test, expect } from '@playwright/test';

test('Webform: simple_recaptcha handler test', async ({ page }) => {
  await page.goto('https://raleighnc.gov/playwright-test/captcha');
  await page.getByRole('textbox', { name: 'Email' }).click();
  await page.getByRole('textbox', { name: 'Email' }).fill('test@test.com');
  await page.getByRole('button', { name: 'Submit button' }).click();
  await expect( page.getByRole('alert')).toBeVisible();
});

