const { expect } = require('@playwright/test');
const { BasePage } = require('./BasePage');

/** /products - listing, search, category/brand sidebar, add-to-cart modal. */
class ProductsPage extends BasePage {
  constructor(page) {
    super(page);
    this.listingTitle = page.locator('.features_items h2.title');
    this.productCards = page.locator('.features_items .product-image-wrapper');
    this.productNames = this.productCards.locator('.productinfo p');
    this.productPrices = this.productCards.locator('.productinfo h2');

    this.searchInput = page.locator('#search_product');
    this.searchButton = page.locator('#submit_search');

    this.categorySidebar = page.locator('#accordian');
    this.brandsSidebar = page.locator('.brands_products');

    this.cartModal = page.locator('#cartModal');
    this.modalViewCart = this.cartModal.locator('a[href="/view_cart"]');
    this.modalContinueShopping = this.cartModal.locator('button.close-modal');
  }

  async open() {
    await this.goto('/products');
    await expect(this.listingTitle).toHaveText(/All Products/i);
  }

  async search(term) {
    await this.searchInput.fill(term);
    await this.searchButton.click();
  }

  cardByName(name) {
    return this.productCards.filter({
      has: this.page.locator('.productinfo p', { hasText: new RegExp(`^\\s*${escapeRegex(name)}\\s*$`) }),
    });
  }

  async openProductDetails(productId) {
    await this.page.locator(`a[href="/product_details/${productId}"]`).first().click();
  }

  /** Adds a product from the grid and waits for the confirmation modal. */
  async addToCartFromGrid(productId) {
    const card = this.productCards.filter({ has: this.page.locator(`[data-product-id="${productId}"]`) }).first();
    await card.scrollIntoViewIfNeeded();
    await card.hover();
    await card.locator(`.productinfo a[data-product-id="${productId}"]`).click();
    await expect(this.cartModal).toBeVisible();
  }

  async continueShopping() {
    await this.modalContinueShopping.click();
    await expect(this.cartModal).toBeHidden();
  }

  async viewCartFromModal() {
    await this.modalViewCart.click();
  }

  async openCategory(parent, child) {
    await this.categorySidebar.locator(`a[href="#${parent}"]`).click();
    await this.categorySidebar.locator(`#${parent}`).getByRole('link', { name: child, exact: true }).click();
  }

  /** Returns [{ name, price }] for every card currently displayed. */
  async readVisibleProducts() {
    const names = await this.productNames.allInnerTexts();
    const prices = await this.productPrices.allInnerTexts();
    return names.map((name, i) => ({ name: name.trim(), price: (prices[i] || '').trim() }));
  }
}

function escapeRegex(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

module.exports = { ProductsPage };
