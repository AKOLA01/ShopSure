// @ts-check
const { test, expect } = require('../../fixtures/test');
const data = require('../../test-data/testData.json');

test.describe('FR-04 Product search', () => {
  for (const term of data.search.existing) {
    test(`TC-SRC-001 Search for an existing product: "${term}" (TS-006)`, { tag: ['@smoke', '@regression'] }, async ({ productsPage, page }) => {
      await productsPage.open();
      await productsPage.search(term);

      await expect(page).toHaveURL(/search=/);
      await expect(productsPage.listingTitle).toHaveText(/Searched Products/i);
      await expect(productsPage.cardByName(term)).toHaveCount(1);
    });
  }

  test('TC-SRC-002 Partial search term returns matching products', { tag: ['@regression'] }, async ({ productsPage }) => {
    await productsPage.open();
    await productsPage.search(data.search.partial);

    await expect(productsPage.listingTitle).toHaveText(/Searched Products/i);
    const names = await productsPage.productNames.allInnerTexts();
    expect(names.length, 'no results for a partial term').toBeGreaterThan(0);

    const matching = names.filter((n) => n.toLowerCase().includes(data.search.partial.toLowerCase()));
    expect(matching.length, `none of [${names.join(', ')}] contain "${data.search.partial}"`).toBeGreaterThan(0);
  });

  test('TC-SRC-003 Search for an unavailable product returns no results (TS-007)', { tag: ['@smoke', '@regression', '@responsive'] }, async ({ productsPage }) => {
    await productsPage.open();
    await productsPage.search(data.search.nonExisting);

    await expect(productsPage.listingTitle).toHaveText(/Searched Products/i);
    await expect(productsPage.productCards).toHaveCount(0);
  });

  test('TC-SRC-004 Empty search is handled without errors', { tag: ['@regression'] }, async ({ productsPage, page }) => {
    await productsPage.open();
    await productsPage.search('');

    // Acceptable outcomes: stay on All Products, or show the full list under "Searched Products".
    await expect(productsPage.listingTitle).toHaveText(/All Products|Searched Products/i);
    await expect(page.locator('body')).not.toContainText(/server error|exception|traceback/i);
    test.info().annotations.push({ type: 'observed heading', description: await productsPage.listingTitle.innerText() });
  });

  test('TC-SRC-005 Script input in search is not executed', { tag: ['@regression'] }, async ({ productsPage, page }) => {
    let dialogFired = false;
    page.on('dialog', async (dialog) => {
      dialogFired = true;
      await dialog.dismiss();
    });

    await productsPage.open();
    await productsPage.search(data.search.specialCharacters);

    await expect(productsPage.listingTitle).toBeVisible();
    expect(dialogFired, 'search input was executed as script (possible reflected XSS)').toBe(false);
  });
});
