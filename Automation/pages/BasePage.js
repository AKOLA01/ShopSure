const { expect } = require('@playwright/test');

/**
 * Shared header navigation + helpers used by every page object.
 * Page objects expose locators and actions; assertions live in the specs,
 * except for small "expectLoaded()" guards that confirm we landed on the page.
 */
class BasePage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;

    const nav = page.locator('.shop-menu');
    this.navHome = nav.getByRole('link', { name: 'Home' });
    this.navProducts = nav.locator('a[href="/products"]');
    this.navCart = nav.locator('a[href="/view_cart"]');
    this.navSignupLogin = nav.locator('a[href="/login"]');
    this.navLogout = nav.locator('a[href="/logout"]');
    this.navDeleteAccount = nav.locator('a[href="/delete_account"]');
    this.navContactUs = nav.locator('a[href="/contact_us"]');
    this.loggedInAs = nav.locator('li', { hasText: 'Logged in as' });

    this.logo = page.locator('.logo img');
  }

  async goto(path = '/') {
    await this.page.goto(path, { waitUntil: 'domcontentloaded' });
  }

  async logout() {
    await this.navLogout.click();
  }

  async deleteAccountViaUi() {
    await this.navDeleteAccount.click();
    await expect(this.page.getByTestId('account-deleted')).toBeVisible();
  }

  /** Returns the browser's native HTML5 validation message ('' when valid). */
  async validationMessage(locator) {
    return locator.evaluate((el) => /** @type {HTMLInputElement} */ (el).validationMessage);
  }

  /** True when the element passes native constraint validation. */
  async isValid(locator) {
    return locator.evaluate((el) => /** @type {HTMLInputElement} */ (el).validity.valid);
  }
}

module.exports = { BasePage };
