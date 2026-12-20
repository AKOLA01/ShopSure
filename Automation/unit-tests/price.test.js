const test = require('node:test');
const assert = require('node:assert/strict');
const { parsePrice, formatPrice } = require('../utils/price');

test('parsePrice handles currency labels, whitespace and thousands separators', () => {
  assert.equal(parsePrice('Rs. 1,234.50'), 1234.5);
  assert.equal(parsePrice('  INR  900 '), 900);
});

test('parsePrice rejects missing and non-numeric values', () => {
  assert.throws(() => parsePrice(null), (error) => error.message.includes('null/undefined'));
  assert.throws(() => parsePrice(undefined), (error) => error.message.includes('null/undefined'));
  assert.throws(() => parsePrice('price unavailable'), (error) => error.message.includes('no number found'));
});

test('parsePrice preserves a negative adjustment sign', () => {
  assert.equal(parsePrice('Rs. -125.50'), -125.5);
});

test('formatPrice prefixes the rupee label', () => {
  assert.equal(formatPrice(1250), 'Rs. 1250');
});
