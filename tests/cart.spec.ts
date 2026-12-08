import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login-page';
import { InventoryPage } from '../pages/inventory-page';
import { CartPage } from '../pages/cart-page';

let inventoryPage: InventoryPage;
let cartPage: CartPage;

test.beforeEach(async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');
  inventoryPage = new InventoryPage(page);
  cartPage = new CartPage(page);
});

test('Add cart icon visibility test', async ({ page }) => {
  await expect(page.locator('[data-test="shopping-cart-link"]')).toBeVisible();
});

test('Add product to cart', async ({ page }) => {
  await inventoryPage.addBackpackToCart();
  await expect(inventoryPage.cartLink).toHaveText('1');
  await inventoryPage.openCart();
  await expect(page).toHaveURL(/cart.html/);
  await expect(cartPage.cartItems).toHaveCount(1);
  await expect(cartPage.itemName).toHaveText('Sauce Labs Backpack');
});

test('Remove product from cart', async ({ page }) => {
  await inventoryPage.addBackpackToCart();
  await inventoryPage.openCart();
  await cartPage.removeBackpackFromCart();
  await expect(cartPage.cartItems).toHaveCount(0);
  await expect(inventoryPage.cartBadge).not.toBeVisible();
});