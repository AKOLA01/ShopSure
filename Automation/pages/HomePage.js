const { expect } = require('@playwright/test');
const { BasePage } = require('./BasePage');

class HomePage extends BasePage {
  constructor(page) {
    super(page);
    this.slider = page.locator('#slider-carousel');
    this.featuresItems = page.locator('.features_items');
    this.categorySidebar = page.locator('#accordian');
    this.brandsSidebar = page.locator('.brands_products');
    this.footer = page.locator('#footer');
  }

  async open() {
    await this.goto('/');
    await this.expectLoaded();
  }

  async expectLoaded() {
    await expect(this.page).toHaveTitle(/Automation Exercise/);
    await expect(this.logo).toBeVisible();
  }
}

module.exports = { HomePage };
