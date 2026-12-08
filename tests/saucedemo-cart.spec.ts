import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
await page.goto('https://www.saucedemo.com');
await page.fill('#user-name', 'standard_user');
await page.fill('#password', 'secret_sauce');
await page.click('#login-button');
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