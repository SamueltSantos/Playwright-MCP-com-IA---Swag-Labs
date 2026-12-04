// spec: tests/inventory-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Inventário, produtos e carrinho', () => {
  test('Validar navegação do menu e encerramento da sessão', async ({ page }) => {
    // 1. Inicie sessão limpa e autenticada com standard_user e abra o menu lateral.
    await page.goto('https://www.saucedemo.com/');
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    await page.locator('#react-burger-menu-btn').click();

    await expect(page.locator('[data-test="inventory-sidebar-link"]')).toBeVisible();
    await expect(page.locator('[data-test="dynamic-catalog-sidebar-link"]')).toBeVisible();
    await expect(page.locator('[data-test="about-sidebar-link"]')).toBeVisible();
    await expect(page.locator('[data-test="logout-sidebar-link"]')).toBeVisible();
    await expect(page.locator('[data-test="reset-sidebar-link"]')).toBeVisible();

    // 2. Selecione All Items.
    await page.locator('[data-test="inventory-sidebar-link"]').click();
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    // All Items leaves the sidebar open in the current SauceDemo behavior.
    await expect(page.locator('[data-test="logout-sidebar-link"]')).toBeVisible();

    // 3. Selecione Logout no menu ainda aberto.
    await page.locator('[data-test="logout-sidebar-link"]').click();
    await expect(page).toHaveURL('https://www.saucedemo.com/');
    await expect(page.locator('[data-test="login-button"]')).toBeVisible();

    await page.goto('https://www.saucedemo.com/inventory.html');
    await expect(page).toHaveURL('https://www.saucedemo.com/');
    await expect(page.locator('[data-test="login-button"]')).toBeVisible();
  });
});
