import { test, expect } from '@playwright/test';

test('recusa senha incorreta para usuário válido', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.getByRole('textbox', { name: 'Username' }).fill('standard_user');
  await page.getByRole('textbox', { name: 'Password' }).fill('senha_incorreta');
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page).toHaveURL('https://www.saucedemo.com/');
  await expect(page.getByRole('alert')).toContainText(
    'Username and password do not match any user in this service',
  );
});
