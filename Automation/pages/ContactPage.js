const { expect } = require('@playwright/test');
const { BasePage } = require('./BasePage');

/** /contact_us */
class ContactPage extends BasePage {
  constructor(page) {
    super(page);
    this.heading = page.getByRole('heading', { name: 'Get In Touch' });
    this.name = page.getByTestId('name');
    this.email = page.getByTestId('email');
    this.subject = page.getByTestId('subject');
    this.message = page.getByTestId('message');
    this.upload = page.locator('input[name="upload_file"]');
    this.submitButton = page.getByTestId('submit-button');
    this.successAlert = page.locator('#contact-page .status.alert-success');
  }

  async open() {
    await this.goto('/contact_us');
    await expect(this.heading).toBeVisible();
  }

  async fill({ name = '', email = '', subject = '', message = '' }) {
    await this.name.fill(name);
    await this.email.fill(email);
    await this.subject.fill(subject);
    await this.message.fill(message);
  }

  /**
   * Submitting opens a native confirm() ("Press OK to proceed!").
   * We accept it once, scoped to this submit only.
   */
  async submitAndConfirm() {
    this.page.once('dialog', (dialog) => dialog.accept());
    await this.submitButton.click();
  }
}

module.exports = { ContactPage };
