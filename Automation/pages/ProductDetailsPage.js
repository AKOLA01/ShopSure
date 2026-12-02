const { expect } = require('@playwright/test');
const { BasePage } = require('./BasePage');

/** /product_details/:id */
class ProductDetailsPage extends BasePage {
  constructor(page) {
    super(page);
    this.info = page.locator('.product-information');
    this.name = this.info.locator('h2');
    this.category = this.info.locator('p', { hasText: 'Category:' });
    this.price = this.info.locator('span > span').first();
    this.availability = this.info.locator('p', { hasText: 'Availability:' });
    this.condition = this.info.locator('p', { hasText: 'Condition:' });
    this.brand = this.info.locator('p', { hasText: 'Brand:' });
    this.image = page.locator('.view-product img');

    this.quantity = page.locator('#quantity');
    this.addToCartButton = this.info.locator('button.cart');

    this.cartModal = page.locator('#cartModal');
    this.modalViewCart = this.cartModal.locator('a[href="/view_cart"]');
    this.modalContinueShopping = this.cartModal.locator('button.close-modal');
  }

  async open(productId) {
    await this.goto(`/product_details/${productId}`);
    await expect(this.name).toBeVisible();
  }

  async setQuantity(qty) {
    await this.quantity.fill(String(qty));
  }

  async addToCart() {
    await this.addToCartButton.click();
    await expect(this.cartModal).toBeVisible();
  }

  async viewCartFromModal() {
    await this.modalViewCart.click();
  }

  async continueShopping() {
    await this.modalContinueShopping.click();
    await expect(this.cartModal).toBeHidden();
  }
}

module.exports = { ProductDetailsPage };
