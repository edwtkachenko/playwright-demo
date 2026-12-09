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
    userCredentials: [users.standardUser, { option: true }],
    inventoryPage: async ({ page, userCredentials }, use) => {
        const loginPage = new LoginPage(page);
        await loginPage.goto();
        await loginPage.login(userCredentials.username, userCredentials.password);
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