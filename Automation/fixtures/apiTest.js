/**
 * Fixtures for API specs - no browser is launched.
 */
const base = require('@playwright/test');
const { ApiClient } = require('../utils/apiClient');
const { buildUser } = require('../utils/dataFactory');

const test = base.test.extend({
  api: async ({ request }, use) => use(new ApiClient(request)),

  /** A user object that is NOT yet registered; deleted afterwards if a test created it. */
  newUser: async ({ api }, use) => {
    const user = buildUser();
    await use(user);
    await api.deleteAccount(user).catch(() => {});
  },
});

module.exports = { test, expect: base.expect };
