// @ts-check
const { test, expect } = require('../../fixtures/test');
const data = require('../../test-data/testData.json');

const { blueTop, menTshirt, sleevelessDress } = data.products;

test.describe('FR-05 Shopping cart', () => {
  test('TC-CRT-001 Add a product to the cart from the product list (TS-009)', { tag: ['@smoke', '@regression', '@responsive'] }, async ({ productsPage, cartPage, page }) => {
    await productsPage.open();
    await productsPage.addToCartFromGrid(blueTop.id);
    await productsPage.viewCartFromModal();

    await expect(page).toHaveURL(/\/view_cart/);
    const line = await cartPage.readLine(blueTop.id);
    expect(line).toEqual({ name: blueTop.name, price: blueTop.price, quantity: 1, total: blueTop.price });
  });

  for (const qty of data.quantities.boundary) {
    test(`TC-CRT-002 Quantity ${qty} set on product details updates cart quantity and subtotal (TS-010)`, { tag: ['@regression'] }, async ({ productDetailsPage, cartPage }) => {
      await productDetailsPage.open(menTshirt.id);
      await productDetailsPage.setQuantity(qty);
      await productDetailsPage.addToCart();
      await productDetailsPage.viewCartFromModal();

      const line = await cartPage.readLine(menTshirt.id);
      expect(line.quantity).toBe(qty);
      expect(line.total).toBe(menTshirt.price * qty);
    });
  }

  test('TC-CRT-003 Adding the same product twice increments its quantity', { tag: ['@regression'] }, async ({ productsPage, cartPage }) => {
    await productsPage.open();
    await productsPage.addToCartFromGrid(blueTop.id);
    await productsPage.continueShopping();
    await productsPage.addToCartFromGrid(blueTop.id);
    await productsPage.viewCartFromModal();

    await expect(cartPage.rows).toHaveCount(1);
    const line = await cartPage.readLine(blueTop.id);
    expect(line.quantity).toBe(2);
    expect(line.total).toBe(blueTop.price * 2);
  });

  test('TC-CRT-004 Remove one product from the cart (TS-011)', { tag: ['@smoke', '@regression'] }, async ({ productsPage, cartPage }) => {
    await productsPage.open();
    await productsPage.addToCartFromGrid(blueTop.id);
    await productsPage.continueShopping();
    await productsPage.addToCartFromGrid(menTshirt.id);
    await productsPage.viewCartFromModal();
    await expect(cartPage.rows).toHaveCount(2);

    await cartPage.removeProduct(blueTop.id);

    await expect(cartPage.rows).toHaveCount(1);
    await expect(cartPage.row(menTshirt.id)).toBeVisible();
  });

  test('TC-CRT-005 Removing the last product shows the empty-cart message', { tag: ['@regression'] }, async ({ productsPage, cartPage }) => {
    await productsPage.open();
    await productsPage.addToCartFromGrid(blueTop.id);
    await productsPage.viewCartFromModal();

    await cartPage.removeProduct(blueTop.id);

    await expect(cartPage.emptyCart).toBeVisible();
    await expect(cartPage.emptyCart).toContainText(data.messages.emptyCart);
  });

  test('TC-CRT-006 Line totals are correct for multiple products (TS-012)', { tag: ['@smoke', '@regression'] }, async ({ productDetailsPage, cartPage }) => {
    const basket = [
      { product: blueTop, qty: 2 },
      { product: menTshirt, qty: 1 },
      { product: sleevelessDress, qty: 3 },
    ];

    for (const { product, qty } of basket) {
      await productDetailsPage.open(product.id);
      await productDetailsPage.setQuantity(qty);
      await productDetailsPage.addToCart();
      await productDetailsPage.continueShopping();
    }

    await cartPage.open();
    const lines = await cartPage.readAllLines();
    expect(lines).toHaveLength(basket.length);

    for (const { product, qty } of basket) {
      const line = lines.find((l) => l.id === product.id);
      expect.soft(line, `${product.name} missing from cart`).toBeDefined();
      if (!line) continue;
      expect.soft(line.price, `${product.name} unit price`).toBe(product.price);
      expect.soft(line.quantity, `${product.name} quantity`).toBe(qty);
      expect.soft(line.total, `${product.name} line total = price x qty`).toBe(line.price * line.quantity);
    }

    const expectedGrandTotal = basket.reduce((sum, { product, qty }) => sum + product.price * qty, 0);
    const actualGrandTotal = lines.reduce((sum, l) => sum + l.total, 0);
    expect(actualGrandTotal).toBe(expectedGrandTotal);
  });

  test('TC-CRT-007 Cart contents persist across page navigation', { tag: ['@regression'] }, async ({ productsPage, cartPage, homePage }) => {
    await productsPage.open();
    await productsPage.addToCartFromGrid(sleevelessDress.id);
    await productsPage.continueShopping();

    await homePage.goto('/');
    await homePage.navContactUs.click();
    await homePage.navCart.click();

    const line = await cartPage.readLine(sleevelessDress.id);
    expect(line.quantity).toBe(1);
  });
});
