/**
 * Test-data factory.
 * Every run builds fresh, synthetic users so tests never depend on
 * leftover state and never use real personal or payment data (PRD §11).
 */

function uniqueSuffix() {
  return `${Date.now()}${Math.floor(Math.random() * 1e4)}`;
}

function uniqueEmail(prefix = 'shopsure.qa') {
  return `${prefix}.${uniqueSuffix()}@example.com`;
}

/**
 * Builds a user object whose keys match the automationexercise.com
 * createAccount API, so the same object drives API and UI registration.
 */
function buildUser(overrides = {}) {
  const suffix = uniqueSuffix().slice(-6);
  return {
    name: `QA User ${suffix}`,
    email: uniqueEmail(),
    password: `Sh0pSure!${suffix}`,
    title: 'Mr',
    birth_date: '15',
    birth_month: '6',
    birth_year: '1998',
    firstname: 'Test',
    lastname: `User${suffix}`,
    company: 'ShopSure QA',
    address1: '221 Test Street',
    address2: 'Block B',
    country: 'India',
    zipcode: '575001',
    state: 'Karnataka',
    city: 'Mangaluru',
    mobile_number: '9000000000',
    ...overrides,
  };
}

module.exports = { uniqueEmail, uniqueSuffix, buildUser };
