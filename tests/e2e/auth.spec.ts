// spec: tests/test-plan-saucedemo-e2e.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

async function login(page: import('@playwright/test').Page, username: string, password = 'secret_sauce') {
  await page.goto('https://www.saucedemo.com/');
  await page.getByRole('textbox', { name: 'Username' }).fill(username);
  await page.getByRole('textbox', { name: 'Password' }).fill(password);
  await page.getByRole('button', { name: 'Login' }).click();
}

test.describe('Autenticacao', () => {
  test('Login valido com standard_user', async ({ page }) => {
    await login(page, 'standard_user');
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    await expect(page.getByText('Products', { exact: true })).toBeVisible();
    await expect(page.locator('.inventory_item')).toHaveCount(6);
    await expect(page.getByRole('button', { name: 'Cart, empty' })).toBeVisible();
  });

  test('Login com credenciais vazias', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page).toHaveURL('https://www.saucedemo.com/');
    await expect(page.getByRole('alert')).toContainText('Username is required');
  });

  test('Login com usuario bloqueado', async ({ page }) => {
    await login(page, 'locked_out_user');
    await expect(page).toHaveURL('https://www.saucedemo.com/');
    await expect(page.getByRole('alert')).toContainText('Sorry, this user has been locked out');
  });

  test('Login com senha incorreta', async ({ page }) => {
    await login(page, 'standard_user', 'senha_incorreta');
    await expect(page).toHaveURL('https://www.saucedemo.com/');
    await expect(page.getByRole('alert')).toContainText('Username and password do not match');
  });

  test('Logout do usuario autenticado', async ({ page }) => {
    await login(page, 'standard_user');
    await page.getByRole('button', { name: 'Open Menu' }).click();
    await expect(page.locator('[data-test="logout-sidebar-link"]')).toBeVisible();
    await page.locator('[data-test="logout-sidebar-link"]').click();
    await expect(page).toHaveURL('https://www.saucedemo.com/');
    await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
    await page.goto('https://www.saucedemo.com/inventory.html');
    await expect(page).toHaveURL('https://www.saucedemo.com/');
  });
});
