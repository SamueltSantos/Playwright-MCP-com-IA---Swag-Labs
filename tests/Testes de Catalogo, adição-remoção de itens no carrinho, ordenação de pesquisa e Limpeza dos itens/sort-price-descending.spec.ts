// spec: tests/inventory-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Inventário, produtos e carrinho', () => {
  test('Ordenar produtos por preço decrescente', async ({ page }) => {
    // 1. Inicie sessão limpa e autenticada com standard_user; selecione Price (high to low) no controle Sort products.
    await page.goto('https://www.saucedemo.com/');
    await page.getByRole('textbox', { name: 'Username' }).fill('standard_user');
    await page.getByRole('textbox', { name: 'Password' }).fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    await page.getByRole('combobox', { name: 'Sort products' }).selectOption('hilo');

    const cards = page.locator('.inventory_item');
    await expect(cards).toHaveCount(6);
    await expect(cards.locator('.inventory_item_name')).toHaveText([
      'Sauce Labs Fleece Jacket',
      'Sauce Labs Backpack',
      'Sauce Labs Bolt T-Shirt',
      'Test.allTheThings() T-Shirt (Red)',
      'Sauce Labs Bike Light',
      'Sauce Labs Onesie',
    ]);
    await expect(cards.locator('.inventory_item_price')).toHaveText([
      '$49.99',
      '$29.99',
      '$15.99',
      '$15.99',
      '$9.99',
      '$7.99',
    ]);
  });
});
