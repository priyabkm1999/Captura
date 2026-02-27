import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://accountstg.eflag.in/users/sign_in');
  await page.getByRole('textbox', { name: 'Email' }).click();
  await page.getByRole('textbox', { name: 'Email' }).fill('admin@parxsys.com');
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('ampmDW@789');
  await page.getByRole('textbox', { name: 'Password' }).press('Enter');
  await page.getByRole('button', { name: 'Login' }).click();
  await page.getByRole('link', { name: 'captura' }).click();
  await page.getByRole('link', { name: 'satellite Campaigns' }).click();
});