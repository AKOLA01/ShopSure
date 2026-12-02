const { expect } = require('@playwright/test');
const { BasePage } = require('./BasePage');
const { parsePrice } = require('../utils/price');

/** /checkout - address review + order summary. */
class CheckoutPage extends BasePage {
  constructor(page) {
    super(page);
    this.deliveryAddress = page.locator('#address_delivery');
    this.billingAddress = page.locator('#address_invoice');
    this.orderTable = page.locator('#cart_info');
    this.orderRows = this.orderTable.locator('tbody tr[id^="product-"]');
    this.totalAmount = this.orderTable.locator('tr', { hasText: 'Total Amount' }).locator('.cart_total_price');
    this.comment = page.locator('textarea[name="message"]');
    this.placeOrderButton = page.locator('a[href="/payment"]');
  }

  async expectLoaded() {
    await expect(this.page).toHaveURL(/\/checkout/);
    await expect(this.deliveryAddress).toBeVisible();
  }

  async readTotalAmount() {
    return parsePrice(await this.totalAmount.innerText());
  }

  async placeOrder(comment = 'ShopSure automated order - test data only.') {
    await this.comment.fill(comment);
    await this.placeOrderButton.click();
  }
}

module.exports = { CheckoutPage };
