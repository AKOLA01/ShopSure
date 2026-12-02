const { expect } = require('@playwright/test');
const { BasePage } = require('./BasePage');

/** /payment and /payment_done/:id */
class PaymentPage extends BasePage {
  constructor(page) {
    super(page);
    this.nameOnCard = page.getByTestId('name-on-card');
    this.cardNumber = page.getByTestId('card-number');
    this.cvc = page.getByTestId('cvc');
    this.expiryMonth = page.getByTestId('expiry-month');
    this.expiryYear = page.getByTestId('expiry-year');
    this.payButton = page.getByTestId('pay-button');

    this.orderPlacedHeading = page.getByTestId('order-placed');
    this.orderConfirmedText = page.getByText('Congratulations! Your order has been confirmed!');
    this.downloadInvoice = page.getByRole('link', { name: 'Download Invoice' });
    this.continueButton = page.getByTestId('continue-button');
  }

  async expectLoaded() {
    await expect(this.page).toHaveURL(/\/payment/);
    await expect(this.payButton).toBeVisible();
  }

  async pay(card) {
    await this.nameOnCard.fill(card.nameOnCard);
    await this.cardNumber.fill(card.cardNumber);
    await this.cvc.fill(card.cvc);
    await this.expiryMonth.fill(card.expiryMonth);
    await this.expiryYear.fill(card.expiryYear);
    await this.payButton.click();
  }
}

module.exports = { PaymentPage };
