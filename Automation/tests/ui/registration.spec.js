// @ts-check
const { test, expect } = require('../../fixtures/test');
const { buildUser } = require('../../utils/dataFactory');
const data = require('../../test-data/testData.json');

test.describe('FR-01 User registration', () => {
  test('TC-REG-001 Register with valid details (TS-001)', { tag: ['@smoke', '@regression'] }, async ({ loginPage, signupPage, api }) => {
    const user = buildUser();
    try {
      await loginPage.open();
      await loginPage.startSignup(user.name, user.email);

      await signupPage.expectLoaded();
      // Step-1 values should carry over into the account form
      await expect(signupPage.name).toHaveValue(user.name);
      await expect(signupPage.email).toHaveValue(user.email);

      await signupPage.fillAccountDetails(user);
      await signupPage.submit();

      await expect(signupPage.accountCreatedHeading).toHaveText(data.messages.accountCreated, { ignoreCase: true });
      await signupPage.continueButton.click();
      await expect(signupPage.loggedInAs).toContainText(user.name);

      // Cleanup through the UI also covers "Delete Account"
      await signupPage.deleteAccountViaUi();
    } finally {
      await api.deleteAccount(user).catch(() => {});
    }
  });

  test('TC-REG-002 Register using an existing email is rejected (TS-002)', { tag: ['@smoke', '@regression'] }, async ({ loginPage, registeredUser, page }) => {
    await loginPage.open();
    await loginPage.startSignup('Another Name', registeredUser.email);

    await expect(loginPage.signupError).toHaveText(data.messages.emailExists);
    await expect(page).toHaveURL(/\/signup|\/login/);
    await expect(page.getByText('Enter Account Information')).toHaveCount(0);
  });

  test('TC-REG-003 Signup with empty name is blocked by validation', { tag: ['@regression'] }, async ({ loginPage, page }) => {
    await loginPage.open();
    await loginPage.startSignup('', buildUser().email);

    expect(await loginPage.isValid(loginPage.signupName)).toBe(false);
    expect(await loginPage.validationMessage(loginPage.signupName)).not.toBe('');
    await expect(page).toHaveURL(/\/login/);
  });

  test('TC-REG-004 Signup with empty email is blocked by validation', { tag: ['@regression'] }, async ({ loginPage, page }) => {
    await loginPage.open();
    await loginPage.startSignup('QA User', '');

    expect(await loginPage.isValid(loginPage.signupEmail)).toBe(false);
    await expect(page).toHaveURL(/\/login/);
  });

  for (const invalidEmail of data.invalidEmails) {
    test(`TC-REG-005 Signup rejects invalid email format "${invalidEmail}"`, { tag: ['@regression'] }, async ({ loginPage, page }) => {
      await loginPage.open();
      await loginPage.startSignup('QA User', invalidEmail);

      expect(await loginPage.isValid(loginPage.signupEmail), `"${invalidEmail}" was accepted`).toBe(false);
      await expect(page).toHaveURL(/\/login/);
    });
  }

  test('TC-REG-006 Account form cannot be submitted with mandatory fields empty', { tag: ['@regression'] }, async ({ loginPage, signupPage, page }) => {
    const user = buildUser();
    await loginPage.open();
    await loginPage.startSignup(user.name, user.email);
    await signupPage.expectLoaded();

    await signupPage.submit(); // nothing filled in

    const invalidFields = await page.locator('form :invalid').count();
    expect(invalidFields, 'expected required fields to fail validation').toBeGreaterThan(0);
    await expect(page).toHaveURL(/\/signup/);
    await expect(signupPage.accountCreatedHeading).toHaveCount(0);
  });

  test('TC-SEC-002 Password inputs are masked', { tag: ['@regression'] }, async ({ loginPage, signupPage }) => {
    await loginPage.open();
    await expect(loginPage.loginPassword).toHaveAttribute('type', 'password');

    const user = buildUser();
    await loginPage.startSignup(user.name, user.email);
    await signupPage.expectLoaded();
    await expect(signupPage.password).toHaveAttribute('type', 'password');
  });
});
