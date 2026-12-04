// spec: tests/inventory-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Inventário, produtos e carrinho', () => {
  test('Redirecionar ao login quando o inventário é acessado sem sessão', async ({ page }) => {
    // 1. Abra um contexto de navegador limpo, sem cookies nem armazenamento de sessão, e navegue diretamente para https://www.saucedemo.com/inventory.html.
    await page.goto('https://www.saucedemo.com/inventory.html');

    await expect(page).toHaveURL('https://www.saucedemo.com/');
    await expect(page.getByRole('alert')).toContainText('You can only access');
  });
});
