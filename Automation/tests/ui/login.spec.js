// @ts-check
const { test, expect } = require('../../fixtures/test');
const data = require('../../test-data/testData.json');

test.describe('FR-02 Login and logout', () => {
  test('TC-LOG-001 Login with valid credentials (TS-003)', { tag: ['@smoke', '@regression'] }, async ({ loginPage, registeredUser }) => {
    await loginPage.open();
    await loginPage.login(registeredUser.email, registeredUser.password);

    await expect(loginPage.loggedInAs).toContainText(`Logged in as ${registeredUser.name}`);
    await expect(loginPage.navLogout).toBeVisible();
    await expect(loginPage.navDeleteAccount).toBeVisible();
    await expect(loginPage.navSignupLogin).toHaveCount(0);
  });

  test('TC-LOG-002 Login with incorrect password shows an error (TS-004)', { tag: ['@smoke', '@regression'] }, async ({ loginPage, registeredUser }) => {
    await loginPage.open();
    await loginPage.login(registeredUser.email, data.login.wrongPassword);

    await expect(loginPage.loginError).toHaveText(data.messages.loginError);
    await expect(loginPage.loggedInAs).toHaveCount(0);
  });

  test('TC-LOG-003 Login with an unregistered email shows an error', { tag: ['@regression'] }, async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.login(data.login.unregisteredEmail, data.login.wrongPassword);

    await expect(loginPage.loginError).toHaveText(data.messages.loginError);
    await expect(loginPage.loggedInAs).toHaveCount(0);
  });

  test('TC-LOG-004 Login with both fields empty is blocked (TS-005)', { tag: ['@regression'] }, async ({ loginPage, page }) => {
    await loginPage.open();
    await loginPage.loginButton.click();

    expect(await loginPage.isValid(loginPage.loginEmail)).toBe(false);
    expect(await loginPage.validationMessage(loginPage.loginEmail)).not.toBe('');
    await expect(page).toHaveURL(/\/login/);
  });

  test('TC-LOG-005 Login with password empty is blocked', { tag: ['@regression'] }, async ({ loginPage, registeredUser, page }) => {
    await loginPage.open();
    await loginPage.login(registeredUser.email, '');

    expect(await loginPage.isValid(loginPage.loginPassword)).toBe(false);
    await expect(page).toHaveURL(/\/login/);
    await expect(loginPage.loggedInAs).toHaveCount(0);
  });

  // `authenticatedUser` is requested only for its side effect: a logged-in session.
  // eslint-disable-next-line no-unused-vars
  test('TC-LOG-006 Logout ends the session (TS-016)', { tag: ['@smoke', '@regression'] }, async ({ loginPage, authenticatedUser, page }) => {
    await loginPage.logout();

    await expect(page).toHaveURL(/\/login/);
    await expect(loginPage.loggedInAs).toHaveCount(0);
    await expect(loginPage.navSignupLogin).toBeVisible();
  });

  test('TC-LOG-007 Session stays ended after logout when navigating back and reloading', { tag: ['@regression'] }, async ({ loginPage, homePage, authenticatedUser, page }) => {
    await homePage.goto('/');
    await expect(homePage.loggedInAs).toContainText(authenticatedUser.name);

    await homePage.logout();
    await expect(page).toHaveURL(/\/login/);

    await page.goBack();
    await page.reload();
    await expect(homePage.loggedInAs).toHaveCount(0);
    await expect(homePage.navSignupLogin).toBeVisible();
  });
});
