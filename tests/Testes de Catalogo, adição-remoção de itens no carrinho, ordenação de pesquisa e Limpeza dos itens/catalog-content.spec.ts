// spec: tests/inventory-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

const products = [
  'Sauce Labs Backpack',
  'Sauce Labs Bike Light',
  'Sauce Labs Bolt T-Shirt',
  'Sauce Labs Fleece Jacket',
  'Sauce Labs Onesie',
  'Test.allTheThings() T-Shirt (Red)',
];

test.describe('Inventário, produtos e carrinho', () => {
  test('Exibir os seis produtos e seus dados essenciais', async ({ page }) => {
    // 1. Abra uma sessão limpa, faça login com standard_user e secret_sauce, e aguarde /inventory.html.
    await page.goto('https://www.saucedemo.com/');
    await page.getByRole('textbox', { name: 'Username' }).fill('standard_user');
    await page.getByRole('textbox', { name: 'Password' }).fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    await expect(page.getByText('Products', { exact: true })).toBeVisible();

    // 2. Inspecione os cartões de produto e seus dados.
    const cards = page.locator('.inventory_item');
    await expect(cards).toHaveCount(6);
    await expect(cards.locator('.inventory_item_name')).toHaveText(products);

    for (const card of await cards.all()) {
      await expect(card.getByRole('img')).toBeVisible();
      await expect(card.locator('.inventory_item_price')).toHaveText(/^\$\d+\.\d{2}$/);
      await expect(card.getByRole('button', { name: 'Add to cart' })).toBeVisible();
    }
  });
});
