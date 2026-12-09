import { test, expect } from '../fixtures/base-fixtures';
import { users } from '../test-data/users';
test.use({ userCredentials: users.problemUser });

test('Add cart icon visibility test', async ({ page, inventoryPage }) => {
  await expect(page.locator('[data-test="shopping-cart-link"]')).toBeVisible();
});

test('Add product to cart', async ({ page, inventoryPage, cartPage }) => {
  await inventoryPage.addBackpackToCart();
  await expect(inventoryPage.cartLink).toHaveText('1');
  await inventoryPage.openCart();
  await expect(page).toHaveURL(/cart.html/);
  await expect(cartPage.cartItems).toHaveCount(1);
  await expect(cartPage.itemName).toHaveText('Sauce Labs Backpack');
});

test('Remove product from cart', async ({ page, inventoryPage, cartPage }) => {
  await inventoryPage.addBackpackToCart();
  await inventoryPage.openCart();
  await cartPage.removeBackpackFromCart();
  await expect(cartPage.cartItems).toHaveCount(0);
  await expect(inventoryPage.cartBadge).not.toBeVisible();
});