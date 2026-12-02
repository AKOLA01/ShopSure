// @ts-check
const { test, expect } = require('../../fixtures/apiTest');

/** automationexercise.com API list, APIs 7-14 (account lifecycle). */
test.describe('API - account lifecycle', () => {
  test('TC-API-007/011/012/013/014 Create, verify, read, update and delete an account', { tag: ['@smoke', '@regression', '@api'] }, async ({ api, newUser }) => {
    await test.step('API 11: create account -> 201 User created!', async () => {
      const { body } = await api.createAccount(newUser);
      expect(body.responseCode).toBe(201);
      expect(body.message).toBe('User created!');
    });

    await test.step('API 7: verify login with valid credentials -> 200 User exists!', async () => {
      const { body } = await api.verifyLogin({ email: newUser.email, password: newUser.password });
      expect(body.responseCode).toBe(200);
      expect(body.message).toBe('User exists!');
    });

    await test.step('API 14: get user detail by email', async () => {
      const { body } = await api.getUserByEmail(newUser.email);
      expect(body.responseCode).toBe(200);
      expect(body.user).toEqual(
        expect.objectContaining({ name: newUser.name, email: newUser.email, first_name: newUser.firstname, last_name: newUser.lastname }),
      );
    });

    await test.step('API 13: update account -> 200 User updated!', async () => {
      const { body } = await api.updateAccount({ ...newUser, city: 'Udupi' });
      expect(body.responseCode).toBe(200);
      expect(body.message).toBe('User updated!');

      const after = await api.getUserByEmail(newUser.email);
      expect(after.body.user.city).toBe('Udupi');
    });

    await test.step('API 12: delete account -> 200 Account deleted!', async () => {
      const { body } = await api.deleteAccount(newUser);
      expect(body.responseCode).toBe(200);
      expect(body.message).toBe('Account deleted!');
    });

    await test.step('Deleted account can no longer log in -> 404', async () => {
      const { body } = await api.verifyLogin({ email: newUser.email, password: newUser.password });
      expect(body.responseCode).toBe(404);
    });
  });

  test('TC-API-008 POST /api/verifyLogin without email returns 400', { tag: ['@regression', '@api'] }, async ({ api }) => {
    const { body } = await api.verifyLogin({ password: 'anything' });
    expect(body.responseCode).toBe(400);
    expect(body.message).toBe('Bad request, email or password parameter is missing in POST request.');
  });

  test('TC-API-009 DELETE /api/verifyLogin is not supported (405)', { tag: ['@regression', '@api'] }, async ({ api }) => {
    const { body } = await api.deleteVerifyLogin();
    expect(body.responseCode).toBe(405);
    expect(body.message).toBe('This request method is not supported.');
  });

  test('TC-API-010 POST /api/verifyLogin with invalid credentials returns 404', { tag: ['@regression', '@api'] }, async ({ api }) => {
    const { body } = await api.verifyLogin({ email: 'nobody.registered.shopsure@example.com', password: 'wrong' });
    expect(body.responseCode).toBe(404);
    expect(body.message).toBe('User not found!');
  });

  test('TC-API-015 Creating an account with an already-registered email is rejected', { tag: ['@regression', '@api'] }, async ({ api, newUser }) => {
    const first = await api.createAccount(newUser);
    expect(first.body.responseCode).toBe(201);

    const duplicate = await api.createAccount(newUser);
    test.info().annotations.push({ type: 'duplicate response', description: JSON.stringify(duplicate.body) });
    expect(duplicate.body.responseCode).toBe(400);
  });
});
