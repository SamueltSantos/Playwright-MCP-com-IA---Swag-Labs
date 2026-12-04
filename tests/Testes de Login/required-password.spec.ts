import { test, expect } from '@playwright/test';

test('exibe validação quando a senha não é informada', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.getByRole('textbox', { name: 'Username' }).fill('standard_user');
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page).toHaveURL('https://www.saucedemo.com/');
  await expect(page.getByRole('alert')).toContainText('Password is required');
});
