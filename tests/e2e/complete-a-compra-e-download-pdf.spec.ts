// spec: tests/test-plan-saucedemo-e2e.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

const baseUrl = 'https://www.saucedemo.com';

test.describe('Checkout', () => {
  test('Fluxo completo de compra e gerar PDF', async ({ page }) => {
    // 1. Acesse SauceDemo em sessão não autenticada e confirme o formulário de login.
    await page.goto(`${baseUrl}/`);
    await expect(page.getByRole('form', { name: 'Login' })).toBeVisible();

    // 2. Faça login, adicione Sauce Labs Backpack, abra o carrinho e inicie o checkout.
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();
    await expect(page).toHaveURL(`${baseUrl}/inventory.html`);
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await expect(page.getByRole('button', { name: 'Cart, 1 items' })).toBeVisible();
    await page.locator('[data-test="shopping-cart-link"]').click();
    await expect(page.locator('.cart_item')).toContainText('Sauce Labs Backpack');
    await expect(page.getByText('$29.99', { exact: true })).toBeVisible();
    await page.locator('[data-test="checkout"]').click();
    await expect(page).toHaveURL(`${baseUrl}/checkout-step-one.html`);
    await expect(page.getByRole('textbox', { name: 'First Name' })).toBeVisible();
    await expect(page.getByRole('textbox', { name: 'Last Name' })).toBeVisible();
    await expect(page.getByRole('textbox', { name: 'Zip/Postal Code' })).toBeVisible();

    // 3. Preencha as informações de checkout e confira os itens e totais da revisão.
    await page.locator('[data-test="firstName"]').fill('Samuel');
    await page.locator('[data-test="lastName"]').fill('QA');
    await page.locator('[data-test="postalCode"]').fill('01310-100');
    await page.locator('[data-test="continue"]').click();
    await expect(page).toHaveURL(`${baseUrl}/checkout-step-two.html`);
    await expect(page.getByText('Sauce Labs Backpack', { exact: true })).toBeVisible();
    await expect(page.getByText('Item total: $29.99', { exact: true })).toBeVisible();
    await expect(page.getByText('Tax: $2.40', { exact: true })).toBeVisible();
    await expect(page.getByText('Total: $32.39', { exact: true })).toBeVisible();

    // 4. Finalize o pedido e valide a confirmação e o carrinho vazio.
    await page.locator('[data-test="finish"]').click();
    await expect(page).toHaveURL(`${baseUrl}/checkout-complete.html`);
    await expect(page.getByRole('heading', { name: 'Thank you for your order!' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Cart, empty' })).toBeVisible();
    const generatePdfButton = page.getByRole('button', { name: 'Generate PDF order' });
    await expect(generatePdfButton).toBeVisible();

    // 5. Gere o PDF e confirme o download e o conteúdo do arquivo.
    const downloadPromise = page.waitForEvent('download');
    await generatePdfButton.click();
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toMatch(/^swag-labs-order-.*\.pdf$/);
    await expect(page.getByRole('heading', { name: 'Thank you for your order!' })).toBeVisible();
  });
});
