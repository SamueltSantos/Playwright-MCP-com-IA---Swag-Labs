import { test, expect } from '@playwright/test';

test('envia o formulário pela tecla Enter', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.getByRole('textbox', { name: 'Username' }).fill('standard_user');
  const password = page.getByRole('textbox', { name: 'Password' });
  await password.fill('secret_sauce');
  await password.press('Enter');

  await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
  await expect(page.getByText('Products', { exact: true })).toBeVisible();
});
