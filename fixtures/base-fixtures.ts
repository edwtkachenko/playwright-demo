import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/login-page';
import { InventoryPage } from '../pages/inventory-page';
import { CartPage } from '../pages/cart-page';

type Fixtures = {
inventoryPage: InventoryPage;
cartPage: CartPage;
loginPage: LoginPage;
};

export const test = base.extend<Fixtures>({
inventoryPage: async ({ page }, use) => {
const loginPage = new LoginPage(page);
await loginPage.goto();
await loginPage.login('standard_user', 'secret_sauce');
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