const { expect } = require('@playwright/test');
const { BasePage } = require('./BasePage');
const { parsePrice } = require('../utils/price');

/** /view_cart */
class CartPage extends BasePage {
  constructor(page) {
    super(page);
    this.table = page.locator('#cart_info_table');
    this.rows = this.table.locator('tbody tr[id^="product-"]');
    this.emptyCart = page.locator('#empty_cart');
    this.proceedToCheckout = page.locator('.check_out', { hasText: 'Proceed To Checkout' });

    this.checkoutModal = page.locator('#checkoutModal');
    this.modalRegisterLogin = this.checkoutModal.locator('a[href="/login"]');
  }

  async open() {
    await this.goto('/view_cart');
  }

  row(productId) {
    return this.page.locator(`#cart_info_table tr#product-${productId}`);
  }

  /** Reads one cart line as numbers so specs can assert arithmetic. */
  async readLine(productId) {
    const row = this.row(productId);
    await expect(row).toBeVisible();
    const [name, price, quantity, total] = await Promise.all([
      row.locator('.cart_description h4 a').innerText(),
      row.locator('.cart_price p').innerText(),
      row.locator('.cart_quantity button').innerText(),
      row.locator('.cart_total_price').innerText(),
    ]);
    return {
      name: name.trim(),
      price: parsePrice(price),
      quantity: Number(quantity.trim()),
      total: parsePrice(total),
    };
  }

  async readAllLines() {
    const ids = await this.rows.evaluateAll((trs) => trs.map((tr) => tr.id.replace('product-', '')));
    const lines = [];
    for (const id of ids) lines.push({ id: Number(id), ...(await this.readLine(id)) });
    return lines;
  }

  async removeProduct(productId) {
    await this.row(productId).locator('.cart_quantity_delete').click();
    await expect(this.row(productId)).toHaveCount(0);
  }

  /** Empties the cart so each test starts clean (cart is session-scoped). */
  async clear() {
    await this.open();
    const ids = await this.rows.evaluateAll((trs) => trs.map((tr) => tr.id.replace('product-', '')));
    for (const id of ids) await this.removeProduct(id);
  }

  async checkout() {
    await this.proceedToCheckout.click();
  }
}

module.exports = { CartPage };
