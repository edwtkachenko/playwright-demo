import { test, expect } from '../fixtures/base-fixtures';
import { users } from '../test-data/users';

test('Login works', async ({ page, loginPage }) => {
    await loginPage.goto();
    await loginPage.login(users.standardUser.username, users.standardUser.password);
  await expect(page).toHaveURL(/inventory/);
});

test('Locked out user cannot login', async ({ page, loginPage }) => {
    await loginPage.goto();
    await loginPage.login(users.lockedOutUser.username, users.lockedOutUser.password);
  await expect(page.locator('[data-test="error"]')).toContainText('Sorry, this user has been locked out');
});

test('Incorrect password', async ({ page, loginPage }) => {
    await loginPage.goto();
    await loginPage.login(users.incorrectPasswordUser.username, users.incorrectPasswordUser.password);
  await expect(page.locator('[data-test="error"]')).toContainText('Username and password do not match any user in this service');
});