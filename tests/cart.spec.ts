import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login-page';

test.beforeEach(async ({ page }) => {
const loginPage = new LoginPage(page);
await loginPage.goto();
await loginPage.login('standard_user', 'secret_sauce');
});

test('Add cart icon visibility test', async ({ page }) => {
  await expect(page.locator('[data-test="shopping-cart-link"]')).toBeVisible();
});

test('Add product to cart', async ({ page }) => {
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('1');
  await page.click('[data-test="shopping-cart-link"]');
  await expect(page).toHaveURL(/cart.html/);
  await expect(page.locator('[data-test="inventory-item"]')).toHaveCount(1);
  await expect(page.locator('[data-test="inventory-item-name"]')).toHaveText('Sauce Labs Backpack');
});

test('Remove product from cart', async ({ page }) => {
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await page.click('[data-test="shopping-cart-link"]');
  await page.locator('[data-test="remove-sauce-labs-backpack"]').click();
  await expect(page.locator('[data-test="inventory-item"]')).toHaveCount(0);
  await expect(page.locator('[data-test="shopping-cart-badge"]')).not.toBeVisible;
});