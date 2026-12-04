import { test, expect } from '@playwright/test';

test('fecha a mensagem de erro de login', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.getByRole('button', { name: 'Login' }).click();

  const alert = page.getByRole('alert');
  await expect(alert).toContainText('Username is required');
  await page.getByRole('button', { name: 'Dismiss error' }).click();

  await expect(alert).toBeHidden();
  await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
});
