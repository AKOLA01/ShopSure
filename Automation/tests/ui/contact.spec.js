// @ts-check
const path = require('path');
const { test, expect } = require('../../fixtures/test');
const data = require('../../test-data/testData.json');

const ATTACHMENT = path.resolve(__dirname, '../../test-data/files/contact-attachment.txt');

test.describe('FR-07 Contact form', () => {
  test('TC-CON-001 Valid submission with attachment shows success', { tag: ['@smoke', '@regression', '@responsive'] }, async ({ contactPage }) => {
    await contactPage.open();
    await contactPage.fill(data.contact.valid);
    await contactPage.upload.setInputFiles(ATTACHMENT);
    await contactPage.submitAndConfirm();

    await expect(contactPage.successAlert).toBeVisible();
    await expect(contactPage.successAlert).toContainText(data.messages.contactSuccess);
  });

  test('TC-CON-002 Submission without email is blocked (TS-015)', { tag: ['@smoke', '@regression'] }, async ({ contactPage }) => {
    await contactPage.open();
    await contactPage.fill({ ...data.contact.valid, email: '' });
    await contactPage.submitButton.click();

    expect(await contactPage.isValid(contactPage.email)).toBe(false);
    await expect(contactPage.successAlert).toBeHidden();
  });

  test('TC-CON-003 Invalid email format is rejected', { tag: ['@regression'] }, async ({ contactPage }) => {
    await contactPage.open();
    await contactPage.fill({ ...data.contact.valid, email: data.invalidEmails[0] });
    await contactPage.submitButton.click();

    expect(await contactPage.isValid(contactPage.email)).toBe(false);
    await expect(contactPage.successAlert).toBeHidden();
  });

  test('TC-CON-004 Completely empty form cannot be submitted', { tag: ['@regression'] }, async ({ contactPage, page }) => {
    await contactPage.open();
    await contactPage.submitButton.click();

    const invalidFields = await page.locator('#contact-page form :invalid').count();
    expect(invalidFields, 'empty contact form passed validation').toBeGreaterThan(0);
    await expect(contactPage.successAlert).toBeHidden();
  });
});
