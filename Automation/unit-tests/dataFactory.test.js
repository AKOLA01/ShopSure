const test = require('node:test');
const assert = require('node:assert/strict');
const { uniqueEmail, uniqueSuffix, buildUser } = require('../utils/dataFactory');

test('uniqueEmail creates synthetic example.com addresses', () => {
  const email = uniqueEmail('shopsure.unit');
  assert.ok(email.startsWith('shopsure.unit.'));
  assert.ok(email.endsWith('@example.com'));
});

test('uniqueSuffix returns a non-empty numeric suffix', () => {
  assert.ok(/^[0-9]+$/.test(uniqueSuffix()));
});

test('buildUser provides required synthetic registration fields', () => {
  const user = buildUser();
  for (const field of ['name', 'email', 'password', 'firstname', 'lastname', 'country', 'zipcode']) {
    assert.equal(typeof user[field], 'string');
    assert.ok(user[field].length > 0, 'missing field: ' + field);
  }
  assert.ok(user.email.endsWith('@example.com'));
});

test('buildUser allows explicit overrides without mutating defaults', () => {
  const user = buildUser({ city: 'Udupi', company: 'Example QA' });
  assert.equal(user.city, 'Udupi');
  assert.equal(user.company, 'Example QA');
  assert.equal(buildUser().city, 'Mangaluru');
});
