/**
 * Price helpers. The AUT renders prices as "Rs. 1000" (sometimes with
 * stray whitespace or thousands separators).
 */

function parsePrice(text) {
  if (text == null) throw new Error('parsePrice: received null/undefined');
  const match = String(text).replace(/,/g, '').match(/(-?\d+(?:\.\d+)?)/);
  if (!match) throw new Error(`parsePrice: no number found in "${text}"`);
  return Number(match[1]);
}

function formatPrice(amount) {
  return `Rs. ${amount}`;
}

module.exports = { parsePrice, formatPrice };
