// spec: tests/test-plan-saucedemo-e2e.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

async function startCheckout(page: import('@playwright/test').Page) {
  await page.goto('https://www.saucedemo.com/');
  await page.getByRole('textbox', { name: 'Username' }).fill('standard_user');
  await page.getByRole('textbox', { name: 'Password' }).fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await page.locator('[data-test="shopping-cart-link"]').click();
  await page.locator('[data-test="checkout"]').click();
}

async function fillInformation(page: import('@playwright/test').Page) {
  await page.locator('[data-test="firstName"]').fill('Samuel');
  await page.locator('[data-test="lastName"]').fill('QA');
  await page.locator('[data-test="postalCode"]').fill('01310-100');
}

test.describe('Checkout', () => {
  test('Fluxo completo de compra', async ({ page }) => {
    await startCheckout(page);
    await fillInformation(page);
    await page.locator('[data-test="continue"]').click();
    await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-two.html');
    await expect(page.getByText('Sauce Labs Backpack', { exact: true })).toBeVisible();
    await expect(page.getByText('Item total: $29.99', { exact: true })).toBeVisible();
    await expect(page.getByText('Tax: $2.40', { exact: true })).toBeVisible();
    await expect(page.getByText('Total: $32.39', { exact: true })).toBeVisible();
    await page.locator('[data-test="finish"]').click();
    await expect(page).toHaveURL('https://www.saucedemo.com/checkout-complete.html');
    await expect(page.getByRole('heading', { name: 'Thank you for your order!' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Cart, empty' })).toBeVisible();
    await page.locator('[data-test="back-to-products"]').click();
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
  });

  test('Validacao do primeiro nome', async ({ page }) => {
    await startCheckout(page);
    await page.locator('[data-test="lastName"]').fill('QA');
    await page.locator('[data-test="postalCode"]').fill('01310-100');
    await page.locator('[data-test="continue"]').click();
    await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-one.html');
    await expect(page.getByRole('alert')).toContainText('First Name is required');
  });

  test('Validacao do sobrenome', async ({ page }) => {
    await startCheckout(page);
    await page.locator('[data-test="firstName"]').fill('Samuel');
    await page.locator('[data-test="postalCode"]').fill('01310-100');
    await page.locator('[data-test="continue"]').click();
    await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-one.html');
    await expect(page.getByRole('alert')).toContainText('Last Name is required');
  });

  test('Validacao do CEP', async ({ page }) => {
    await startCheckout(page);
    await page.locator('[data-test="firstName"]').fill('Samuel');
    await page.locator('[data-test="lastName"]').fill('QA');
    await page.locator('[data-test="continue"]').click();
    await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-one.html');
    await expect(page.getByRole('alert')).toContainText('Postal Code is required');
    await page.locator('[data-test="postalCode"]').fill('01310-100');
    await page.locator('[data-test="continue"]').click();
    await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-two.html');
  });

  test('Cancelar checkout na etapa de informacoes', async ({ page }) => {
    await startCheckout(page);
    await page.locator('[data-test="cancel"]').click();
    await expect(page).toHaveURL('https://www.saucedemo.com/cart.html');
    await expect(page.locator('[data-test="item-4-title-link"]')).toBeVisible();
  });

  test('Cancelar checkout na revisao', async ({ page }) => {
    await startCheckout(page);
    await fillInformation(page);
    await page.locator('[data-test="continue"]').click();
    await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-two.html');
    await page.locator('[data-test="cancel"]').click();
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    await expect(page.getByRole('button', { name: 'Cart, 1 items' })).toBeVisible();
  });
});
