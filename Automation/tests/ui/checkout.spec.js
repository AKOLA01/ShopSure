// @ts-check
const { test, expect } = require('../../fixtures/test');
const data = require('../../test-data/testData.json');

const { blueTop, menTshirt } = data.products;

test.describe('FR-06 Checkout and order placement', () => {
  test('TC-CHK-001 Guest checkout is blocked with a login prompt (NFR-05)', { tag: ['@smoke', '@regression'] }, async ({ productsPage, cartPage, page }) => {
    await productsPage.open();
    await productsPage.addToCartFromGrid(blueTop.id);
    await productsPage.viewCartFromModal();

    await cartPage.checkout();

    await expect(cartPage.checkoutModal).toBeVisible();
    await expect(cartPage.checkoutModal).toContainText(data.messages.checkoutLoginPrompt);
    await expect(page).not.toHaveURL(/\/checkout/);

    await cartPage.modalRegisterLogin.click();
    await expect(page).toHaveURL(/\/login/);
  });

  test.describe('as a logged-in customer', () => {
    test.beforeEach(async ({ authenticatedUser, productDetailsPage }) => {
      expect(authenticatedUser.email).toContain('@'); // ensures the session fixture ran

      await productDetailsPage.open(blueTop.id);
      await productDetailsPage.setQuantity(2);
      await productDetailsPage.addToCart();
      await productDetailsPage.continueShopping();

      await productDetailsPage.open(menTshirt.id);
      await productDetailsPage.addToCart();
      await productDetailsPage.continueShopping();
    });

    test('TC-CHK-002 Proceed to checkout shows the registered delivery and billing address (TS-013)', { tag: ['@smoke', '@regression'] }, async ({ authenticatedUser: user, cartPage, checkoutPage }) => {
      await cartPage.open();
      await cartPage.checkout();
      await checkoutPage.expectLoaded();

      for (const address of [checkoutPage.deliveryAddress, checkoutPage.billingAddress]) {
        await expect.soft(address).toContainText(`${user.firstname} ${user.lastname}`);
        await expect.soft(address).toContainText(user.address1);
        await expect.soft(address).toContainText(user.city);
        await expect.soft(address).toContainText(user.zipcode);
        await expect.soft(address).toContainText(user.country);
        await expect.soft(address).toContainText(user.mobile_number);
      }
    });

    test('TC-CHK-003 Order summary shows correct products, quantities and total', { tag: ['@regression'] }, async ({ cartPage, checkoutPage }) => {
      await cartPage.open();
      await cartPage.checkout();
      await checkoutPage.expectLoaded();

      await expect(checkoutPage.orderRows).toHaveCount(2);
      await expect(checkoutPage.orderTable.locator(`tr#product-${blueTop.id}`)).toContainText(blueTop.name);
      await expect(checkoutPage.orderTable.locator(`tr#product-${blueTop.id} .cart_quantity`)).toHaveText('2');
      await expect(checkoutPage.orderTable.locator(`tr#product-${menTshirt.id}`)).toContainText(menTshirt.name);

      const expected = blueTop.price * 2 + menTshirt.price;
      expect(await checkoutPage.readTotalAmount()).toBe(expected);
    });

    test('TC-CHK-004 Complete order placement shows confirmation (TS-014)', { tag: ['@smoke', '@regression'] }, async ({ cartPage, checkoutPage, paymentPage, page }) => {
      await cartPage.open();
      await cartPage.checkout();
      await checkoutPage.expectLoaded();
      await checkoutPage.placeOrder();

      await paymentPage.expectLoaded();
      await paymentPage.pay(data.payment);

      await expect(page).toHaveURL(/\/payment_done/);
      await expect(paymentPage.orderPlacedHeading).toHaveText(data.messages.orderPlaced, { ignoreCase: true });
      await expect(paymentPage.orderConfirmedText).toBeVisible();
      await expect(paymentPage.downloadInvoice).toBeVisible();
    });

    test('TC-CHK-005 Payment cannot be submitted with empty card details', { tag: ['@regression'] }, async ({ cartPage, checkoutPage, paymentPage, page }) => {
      await cartPage.open();
      await cartPage.checkout();
      await checkoutPage.placeOrder();
      await paymentPage.expectLoaded();

      await paymentPage.payButton.click();

      const invalidFields = await page.locator('form :invalid').count();
      expect(invalidFields, 'empty card form was accepted').toBeGreaterThan(0);
      await expect(page).not.toHaveURL(/\/payment_done/);
    });
  });
});
