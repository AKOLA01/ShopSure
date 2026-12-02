const { expect } = require('@playwright/test');
const { BasePage } = require('./BasePage');

/** /login - holds both the "Login to your account" and "New User Signup!" forms. */
class LoginPage extends BasePage {
  constructor(page) {
    super(page);
    this.loginForm = page.locator('.login-form');
    this.loginEmail = page.getByTestId('login-email');
    this.loginPassword = page.getByTestId('login-password');
    this.loginButton = page.getByTestId('login-button');
    this.loginError = this.loginForm.locator('p');

    this.signupForm = page.locator('.signup-form');
    this.signupName = page.getByTestId('signup-name');
    this.signupEmail = page.getByTestId('signup-email');
    this.signupButton = page.getByTestId('signup-button');
    this.signupError = this.signupForm.locator('p');
  }

  async open() {
    await this.goto('/login');
    await this.expectLoaded();
  }

  async expectLoaded() {
    await expect(this.page.getByRole('heading', { name: 'Login to your account' })).toBeVisible();
  }

  async login(email, password) {
    await this.loginEmail.fill(email);
    await this.loginPassword.fill(password);
    await this.loginButton.click();
  }

  /** Step 1 of registration: name + email, lands on /signup on success. */
  async startSignup(name, email) {
    await this.signupName.fill(name);
    await this.signupEmail.fill(email);
    await this.signupButton.click();
  }
}

module.exports = { LoginPage };
