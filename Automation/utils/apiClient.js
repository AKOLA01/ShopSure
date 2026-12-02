/**
 * Thin wrapper around Playwright's APIRequestContext for the
 * automationexercise.com public API (https://automationexercise.com/api_list).
 *
 * Note: the API sends its status in the JSON body ("responseCode") and
 * serves the body as text/html, so we always parse the text ourselves.
 */

class ApiClient {
  /** @param {import('@playwright/test').APIRequestContext} request */
  constructor(request) {
    this.request = request;
  }

  async #parse(response) {
    const text = await response.text();
    let body;
    try {
      body = JSON.parse(text);
    } catch {
      throw new Error(`Expected JSON from ${response.url()} but got:\n${text.slice(0, 300)}`);
    }
    return { status: response.status(), body };
  }

  // ---- Products / brands ----
  async getProducts() {
    return this.#parse(await this.request.get('/api/productsList'));
  }

  async postProducts() {
    return this.#parse(await this.request.post('/api/productsList'));
  }

  async getBrands() {
    return this.#parse(await this.request.get('/api/brandsList'));
  }

  async putBrands() {
    return this.#parse(await this.request.put('/api/brandsList'));
  }

  async searchProduct(term) {
    const options = term === undefined ? {} : { form: { search_product: term } };
    return this.#parse(await this.request.post('/api/searchProduct', options));
  }

  // ---- Accounts ----
  async verifyLogin(credentials) {
    return this.#parse(await this.request.post('/api/verifyLogin', { form: credentials }));
  }

  async deleteVerifyLogin() {
    return this.#parse(await this.request.delete('/api/verifyLogin'));
  }

  async createAccount(user) {
    return this.#parse(await this.request.post('/api/createAccount', { form: user }));
  }

  async updateAccount(user) {
    return this.#parse(await this.request.put('/api/updateAccount', { form: user }));
  }

  async getUserByEmail(email) {
    return this.#parse(await this.request.get('/api/getUserDetailByEmail', { params: { email } }));
  }

  async deleteAccount({ email, password }) {
    return this.#parse(await this.request.delete('/api/deleteAccount', { form: { email, password } }));
  }
}

module.exports = { ApiClient };
