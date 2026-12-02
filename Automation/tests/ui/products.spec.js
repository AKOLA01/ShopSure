// @ts-check
const { test, expect } = require('../../fixtures/test');
const data = require('../../test-data/testData.json');

const { blueTop } = data.products;

test.describe('FR-03 Product browsing', () => {
  test('TC-PRD-001 All Products lists products with a name and a price', { tag: ['@smoke', '@regression', '@responsive'] }, async ({ productsPage }) => {
    await productsPage.open();

    const count = await productsPage.productCards.count();
    expect(count, 'product grid is empty').toBeGreaterThan(0);

    const products = await productsPage.readVisibleProducts();
    for (const p of products) {
      expect.soft(p.name, 'product without a name').not.toBe('');
      expect.soft(p.price, `"${p.name}" has an unexpected price format`).toMatch(/^Rs\.\s?\d+/);
    }
  });

  test('TC-PRD-002 Product details show correct information (TS-008)', { tag: ['@smoke', '@regression', '@responsive'] }, async ({ productsPage, productDetailsPage, page }) => {
    await productsPage.open();
    await productsPage.openProductDetails(blueTop.id);

    await expect(page).toHaveURL(new RegExp(`/product_details/${blueTop.id}$`));
    await expect(productDetailsPage.name).toHaveText(blueTop.name);
    await expect(productDetailsPage.category).toContainText(blueTop.category);
    await expect(productDetailsPage.price).toHaveText(`Rs. ${blueTop.price}`);
    await expect(productDetailsPage.availability).toContainText(blueTop.availability);
    await expect(productDetailsPage.condition).toContainText(blueTop.condition);
    await expect(productDetailsPage.brand).toContainText(blueTop.brand);

    // Image is present and actually loaded (naturalWidth > 0)
    await expect(productDetailsPage.image).toBeVisible();
    const loaded = await productDetailsPage.image.evaluate((img) => /** @type {HTMLImageElement} */ (img).naturalWidth > 0);
    expect(loaded, 'product image failed to load').toBe(true);
  });

  for (const key of Object.keys(data.categories)) {
    const cat = data.categories[key];
    test(`TC-PRD-003 Category navigation: ${cat.parent} > ${cat.child}`, { tag: ['@regression'] }, async ({ productsPage, page }) => {
      await productsPage.open();
      await productsPage.openCategory(cat.parent, cat.child);

      await expect(page).toHaveURL(/\/category_products\/\d+/);
      await expect(productsPage.listingTitle).toHaveText(cat.heading, { ignoreCase: true });
      expect(await productsPage.productCards.count()).toBeGreaterThan(0);
    });
  }

  test('TC-PRD-004 Brand navigation shows that brand\'s products', { tag: ['@regression'] }, async ({ productsPage, page }) => {
    await productsPage.open();
    await productsPage.brandsSidebar.locator('a[href="/brand_products/Polo"]').click();

    await expect(page).toHaveURL(/\/brand_products\/Polo/);
    await expect(productsPage.listingTitle).toContainText('Polo', { ignoreCase: true });
    expect(await productsPage.productCards.count()).toBeGreaterThan(0);
  });
});
