import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/login-page';
import { InventoryPage } from '../pages/inventory-page';
import { CartPage } from '../pages/cart-page';
import { users } from '../test-data/users';

type Fixtures = {
    inventoryPage: InventoryPage;
    cartPage: CartPage;
    loginPage: LoginPage;
    userCredentials: { username: string, password: string };
};

export const test = base.extend<Fixtures>({
    inventoryPage: async ({ page }, use) => {
        await page.goto('/inventory.html');
        await use(new InventoryPage(page));
    },
    cartPage: async ({ page }, use) => {
        await use(new CartPage(page));
    },
    loginPage: async ({ page }, use) => {
        await use(new LoginPage(page));
    },
});
export { expect } from '@playwright/test';