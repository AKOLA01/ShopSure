// @ts-check
const { test, expect } = require('../../fixtures/test');

test.describe('Home & general UI (NFR-01, NFR-02, NFR-03)', () => {
  test('TC-UI-001 Homepage loads with logo, slider and products', { tag: ['@smoke', '@regression', '@responsive'] }, async ({ homePage }) => {
    await homePage.open();
    await expect(homePage.slider).toBeVisible();
    await expect(homePage.featuresItems).toBeVisible();
    await expect(homePage.categorySidebar).toBeVisible();
    await expect(homePage.footer).toBeVisible();
  });

  test('TC-UI-002 Header navigation links open the correct pages', { tag: ['@regression'] }, async ({ homePage, page }) => {
    await homePage.open();

    const routes = [
      { link: homePage.navProducts, url: /\/products/ },
      { link: homePage.navCart, url: /\/view_cart/ },
      { link: homePage.navSignupLogin, url: /\/login/ },
      { link: homePage.navContactUs, url: /\/contact_us/ },
    ];

    for (const { link, url } of routes) {
      await homePage.goto('/');
      await link.click();
      await expect(page).toHaveURL(url);
    }
  });

  test('TC-UI-003 Layout has no horizontal overflow and key elements are visible', { tag: ['@responsive', '@regression'] }, async ({ homePage, page }) => {
    await homePage.open();
    await expect(homePage.logo).toBeVisible();

    const { scrollWidth, innerWidth } = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
    }));
    expect(scrollWidth, `page is ${scrollWidth}px wide in a ${innerWidth}px viewport`).toBeLessThanOrEqual(innerWidth + 1);
  });

  test('TC-PERF-001 Homepage DOM is ready within the performance budget', { tag: ['@regression'] }, async ({ homePage, page }) => {
    const budget = Number(process.env.PERF_BUDGET_MS || 8000);
    await homePage.open();

    const domReadyMs = await page.evaluate(() => {
      const [nav] = /** @type {PerformanceNavigationTiming[]} */ (performance.getEntriesByType('navigation'));
      return Math.round(nav.domContentLoadedEventEnd - nav.startTime);
    });

    test.info().annotations.push({ type: 'DOMContentLoaded (ms)', description: String(domReadyMs) });
    expect(domReadyMs, `DOMContentLoaded took ${domReadyMs} ms (budget ${budget} ms)`).toBeLessThan(budget);
  });
});
