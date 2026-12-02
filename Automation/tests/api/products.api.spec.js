// @ts-check
const { test, expect } = require('../../fixtures/apiTest');

/**
 * automationexercise.com API list, APIs 1-6.
 * The API reports its real status in the JSON body ("responseCode");
 * the HTTP status is recorded as an annotation for the QA report.
 */
test.describe('API - products and brands', () => {
  test('TC-API-001 GET /api/productsList returns all products', { tag: ['@smoke', '@regression', '@api'] }, async ({ api }) => {
    const { status, body } = await api.getProducts();
    test.info().annotations.push({ type: 'HTTP status', description: String(status) });

    expect(body.responseCode).toBe(200);
    expect(Array.isArray(body.products)).toBe(true);
    expect(body.products.length).toBeGreaterThan(0);

    for (const product of body.products) {
      expect.soft(product).toEqual(
        expect.objectContaining({
          id: expect.any(Number),
          name: expect.any(String),
          price: expect.stringMatching(/^Rs\.\s?\d+/),
          brand: expect.any(String),
          category: expect.objectContaining({ category: expect.any(String) }),
        }),
      );
    }
  });

  test('TC-API-002 POST /api/productsList is not supported (405)', { tag: ['@regression', '@api'] }, async ({ api }) => {
    const { body } = await api.postProducts();
    expect(body.responseCode).toBe(405);
    expect(body.message).toBe('This request method is not supported.');
  });

  test('TC-API-003 GET /api/brandsList returns all brands', { tag: ['@regression', '@api'] }, async ({ api }) => {
    const { body } = await api.getBrands();
    expect(body.responseCode).toBe(200);
    expect(body.brands.length).toBeGreaterThan(0);
    for (const brand of body.brands) {
      expect.soft(brand).toEqual(expect.objectContaining({ id: expect.any(Number), brand: expect.any(String) }));
    }
  });

  test('TC-API-004 PUT /api/brandsList is not supported (405)', { tag: ['@regression', '@api'] }, async ({ api }) => {
    const { body } = await api.putBrands();
    expect(body.responseCode).toBe(405);
    expect(body.message).toBe('This request method is not supported.');
  });

  for (const term of ['top', 'tshirt', 'jean']) {
    test(`TC-API-005 POST /api/searchProduct returns matches for "${term}"`, { tag: ['@regression', '@api'] }, async ({ api }) => {
      const { body } = await api.searchProduct(term);
      expect(body.responseCode).toBe(200);
      expect(body.products.length).toBeGreaterThan(0);
    });
  }

  test('TC-API-006 POST /api/searchProduct without search_product returns 400', { tag: ['@regression', '@api'] }, async ({ api }) => {
    const { body } = await api.searchProduct(undefined);
    expect(body.responseCode).toBe(400);
    expect(body.message).toBe('Bad request, search_product parameter is missing in POST request.');
  });
});
