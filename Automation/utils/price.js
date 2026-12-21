/**
 * Price helpers. The AUT renders prices as "Rs. 1000" (sometimes with
 * stray whitespace or thousands separators).
 */

function parsePrice(text) {
  if (text == null) throw new Error('parsePrice: received null/undefined');
  const match = String(text).replace(/,/g, '').match(/(-?\d+(?:\.\d+)?)/);
  if (!match) throw new Error(`parsePrice: no number found in "${text}"`);
  const amount = Number(match[1]);
  if (!Number.isFinite(amount)) {
    throw new Error(`parsePrice: invalid finite amount in "${text}"`);
  }
  return amount;
}

function formatPrice(amount) {
  if (typeof amount !== 'number' || !Number.isFinite(amount)) {
    throw new TypeError('formatPrice: amount must be a finite number');
  }
  return `Rs. ${amount}`;
}

module.exports = { parsePrice, formatPrice };
