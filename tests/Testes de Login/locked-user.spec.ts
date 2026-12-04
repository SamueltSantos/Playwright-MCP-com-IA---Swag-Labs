import { test, expect } from '@playwright/test';

test('impede login de usuário bloqueado', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.getByRole('textbox', { name: 'Username' }).fill('locked_out_user');
  await page.getByRole('textbox', { name: 'Password' }).fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page).toHaveURL('https://www.saucedemo.com/');
  await expect(page.getByRole('alert')).toContainText('Sorry, this user has been locked out');
});
