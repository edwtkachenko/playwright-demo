import { test, expect } from '@playwright/test';
import { users } from '../test-data/users';
import { LoginPage } from '../pages/login-page';

test('Authenticate', async ({ page }) => {
const loginPage = new LoginPage(page);
await loginPage.goto();
await loginPage.login(users.standardUser.username, users.standardUser.password);
await expect(page).toHaveURL(/inventory/);
await page.context().storageState({ path: 'playwright/.auth/standard.json' });
});