import { test, expect } from '../fixtures/base-fixtures';

test('Login works', async ({ page, loginPage }) => {
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
  await expect(page).toHaveURL(/inventory/);
});

test('Locked out user cannot login', async ({ page, loginPage }) => {
    await loginPage.goto();
    await loginPage.login('locked_out_user', 'secret_sauce');
  await expect(page.locator('[data-test="error"]')).toContainText('Sorry, this user has been locked out');
});

test('Incorrect password', async ({ page, loginPage }) => {
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce_1');
  await expect(page.locator('[data-test="error"]')).toContainText('Username and password do not match any user in this service');
});