/**
 * Custom Playwright fixtures for UI specs.
 *
 *  - Page objects injected per test (no `new XPage(page)` noise in specs)
 *  - Ad / consent-network blocking: the AUT serves Google ads and full-page
 *    "vignette" interstitials that randomly cover elements and cause flaky clicks
 *  - registeredUser: a fresh account created through the public API and
 *    deleted afterwards, so UI tests never depend on shared state
 *  - authenticatedUser: registeredUser + logged in through the UI
 *  - Evidence: failed tests always get a full-page screenshot saved to
 *    /Screenshots/Failed; set CAPTURE_EVIDENCE=1 to also save passes
 */
const fs = require('fs');
const path = require('path');
const base = require('@playwright/test');

const { HomePage } = require('../pages/HomePage');
const { LoginPage } = require('../pages/LoginPage');
const { SignupPage } = require('../pages/SignupPage');
const { ProductsPage } = require('../pages/ProductsPage');
const { ProductDetailsPage } = require('../pages/ProductDetailsPage');
const { CartPage } = require('../pages/CartPage');
const { CheckoutPage } = require('../pages/CheckoutPage');
const { PaymentPage } = require('../pages/PaymentPage');
const { ContactPage } = require('../pages/ContactPage');
const { ApiClient } = require('../utils/apiClient');
const { buildUser } = require('../utils/dataFactory');

const AD_HOSTS =
  /(googlesyndication|doubleclick|googleadservices|adservice\.google|googletagservices|googletagmanager|google-analytics|fundingchoicesmessages|amazon-adsystem|adsbygoogle)/;

const SCREENSHOT_ROOT = path.resolve(__dirname, '..', '..', 'Screenshots');

const test = base.test.extend({
  // ---------- infrastructure (auto) ----------
  blockAds: [
    async ({ context }, use) => {
      await context.route(AD_HOSTS, (route) => route.abort());
      await use();
    },
    { auto: true },
  ],

  consentHandler: [
    async ({ page }, use) => {
      // EU visitors may get a Google consent dialog; dismiss it whenever it appears.
      await page.addLocatorHandler(page.getByRole('button', { name: 'Consent' }), async (btn) => {
        await btn.click();
      });
      await use();
    },
    { auto: true },
  ],

  evidence: [
    async ({ page }, use, testInfo) => {
      await use();
      const failed = testInfo.status !== testInfo.expectedStatus;
      if (!failed && !process.env.CAPTURE_EVIDENCE) return;

      const folder = path.join(SCREENSHOT_ROOT, failed ? 'Failed' : 'Passed', testInfo.project.name);
      fs.mkdirSync(folder, { recursive: true });
      const safeTitle = testInfo.titlePath.slice(1).join(' - ').replace(/[^a-z0-9-_ ]/gi, '').slice(0, 120);
      const file = path.join(folder, `${safeTitle}.png`);
      try {
        await page.screenshot({ path: file, fullPage: true });
        await testInfo.attach('evidence', { path: file, contentType: 'image/png' });
      } catch {
        /* page may already be closed after a crash - Playwright's own screenshot still applies */
      }
    },
    { auto: true },
  ],

  // ---------- page objects ----------
  homePage: async ({ page }, use) => use(new HomePage(page)),
  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  signupPage: async ({ page }, use) => use(new SignupPage(page)),
  productsPage: async ({ page }, use) => use(new ProductsPage(page)),
  productDetailsPage: async ({ page }, use) => use(new ProductDetailsPage(page)),
  cartPage: async ({ page }, use) => use(new CartPage(page)),
  checkoutPage: async ({ page }, use) => use(new CheckoutPage(page)),
  paymentPage: async ({ page }, use) => use(new PaymentPage(page)),
  contactPage: async ({ page }, use) => use(new ContactPage(page)),

  // ---------- data ----------
  api: async ({ request }, use) => use(new ApiClient(request)),

  registeredUser: async ({ api }, use) => {
    const user = buildUser();
    const created = await api.createAccount(user);
    base.expect(created.body.responseCode, `createAccount failed: ${JSON.stringify(created.body)}`).toBe(201);

    await use(user);

    // Best-effort cleanup; the test itself may already have deleted the account.
    await api.deleteAccount(user).catch(() => {});
  },

  authenticatedUser: async ({ registeredUser, loginPage }, use) => {
    await loginPage.open();
    await loginPage.login(registeredUser.email, registeredUser.password);
    await base.expect(loginPage.loggedInAs).toContainText(registeredUser.name);
    await use(registeredUser);
  },
});

module.exports = { test, expect: base.expect };
