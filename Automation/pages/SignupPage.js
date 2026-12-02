const { expect } = require('@playwright/test');
const { BasePage } = require('./BasePage');

/** /signup - "Enter Account Information" form (step 2 of registration). */
class SignupPage extends BasePage {
  constructor(page) {
    super(page);
    this.heading = page.getByText('Enter Account Information');
    this.titleMr = page.locator('#id_gender1');
    this.titleMrs = page.locator('#id_gender2');
    this.name = page.getByTestId('name');
    this.email = page.getByTestId('email');
    this.password = page.getByTestId('password');
    this.days = page.getByTestId('days');
    this.months = page.getByTestId('months');
    this.years = page.getByTestId('years');
    this.newsletter = page.locator('#newsletter');
    this.offers = page.locator('#optin');
    this.firstName = page.getByTestId('first_name');
    this.lastName = page.getByTestId('last_name');
    this.company = page.getByTestId('company');
    this.address1 = page.getByTestId('address');
    this.address2 = page.getByTestId('address2');
    this.country = page.getByTestId('country');
    this.state = page.getByTestId('state');
    this.city = page.getByTestId('city');
    this.zipcode = page.getByTestId('zipcode');
    this.mobile = page.getByTestId('mobile_number');
    this.createAccountButton = page.getByTestId('create-account');

    this.accountCreatedHeading = page.getByTestId('account-created');
    this.continueButton = page.getByTestId('continue-button');
  }

  async expectLoaded() {
    await expect(this.heading).toBeVisible();
  }

  /** Fills the account form from a dataFactory user object (all fields). */
  async fillAccountDetails(user) {
    if (user.title === 'Mrs') await this.titleMrs.check();
    else await this.titleMr.check();
    await this.password.fill(user.password);
    await this.days.selectOption(user.birth_date);
    await this.months.selectOption(user.birth_month);
    await this.years.selectOption(user.birth_year);
    await this.newsletter.check();
    await this.offers.check();
    await this.firstName.fill(user.firstname);
    await this.lastName.fill(user.lastname);
    await this.company.fill(user.company);
    await this.address1.fill(user.address1);
    await this.address2.fill(user.address2);
    await this.country.selectOption(user.country);
    await this.state.fill(user.state);
    await this.city.fill(user.city);
    await this.zipcode.fill(user.zipcode);
    await this.mobile.fill(user.mobile_number);
  }

  async submit() {
    await this.createAccountButton.click();
  }
}

module.exports = { SignupPage };
