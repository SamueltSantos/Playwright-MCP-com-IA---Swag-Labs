// spec: tests/test-plan-saucedemo-e2e.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

async function login(page: import('@playwright/test').Page, username: string) {
  await page.goto('https://www.saucedemo.com/');
  await page.getByRole('textbox', { name: 'Username' }).fill(username);
  await page.getByRole('textbox', { name: 'Password' }).fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();
}

test.describe('Usuarios especiais e resiliencia', () => {
  test('problem_user visualiza catalogo', async ({ page }) => {
    await login(page, 'problem_user');
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    await expect(page.getByText('Products', { exact: true })).toBeVisible();
    await expect(page.locator('.inventory_item')).toHaveCount(6);
  });

  test('performance_glitch_user tolerancia temporal', async ({ page }) => {
    await login(page, 'performance_glitch_user');
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html', { timeout: 15000 });
    await expect(page.getByText('Products', { exact: true })).toBeVisible();
  });

  test('error_user fluxo basico de compra', async ({ page }) => {
    await login(page, 'error_user');
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await expect(page.getByRole('button', { name: 'Cart, 1 items' })).toBeVisible();
  });

  test('Acesso direto sem autenticacao', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/inventory.html');
    await expect(page).toHaveURL('https://www.saucedemo.com/');
    await expect(page.getByRole('alert')).toContainText('You can only access');
  });

  test('Navegacao pelo historico', async ({ page }) => {
    await login(page, 'standard_user');
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await page.locator('[data-test="shopping-cart-link"]').click();
    await page.locator('[data-test="checkout"]').click();
    await page.locator('[data-test="firstName"]').fill('Samuel');
    await page.locator('[data-test="lastName"]').fill('QA');
    await page.locator('[data-test="postalCode"]').fill('01310-100');
    await page.locator('[data-test="continue"]').click();
    await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-two.html');
    await page.goBack();
    await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-one.html');
    await page.goForward();
    await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-two.html');
  });

});
