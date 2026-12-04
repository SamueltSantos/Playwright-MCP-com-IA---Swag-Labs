import { test, expect } from '@playwright/test';

test('exibe validação quando o usuário não é informado', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  await expect(page.getByRole('textbox', { name: 'Username' })).toBeVisible();
  await expect(page.getByRole('textbox', { name: 'Password' })).toBeVisible();
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page).toHaveURL('https://www.saucedemo.com/');
  await expect(page.getByRole('alert')).toContainText('Username is required');
});
