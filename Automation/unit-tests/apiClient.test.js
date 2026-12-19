const test = require('node:test');
const assert = require('node:assert/strict');
const { ApiClient } = require('../utils/apiClient');

function response(body, status = 200, url = 'https://example.test/api') {
  return {
    text: async () => body,
    status: () => status,
    url: () => url,
  };
}

test('getProducts returns HTTP status and parsed JSON body', async () => {
  const client = new ApiClient({
    get: async (path) => {
      assert.equal(path, '/api/productsList');
      return response('{"responseCode":200,"products":[{"id":1}]}');
    },
  });
  assert.deepEqual(await client.getProducts(), {
    status: 200,
    body: { responseCode: 200, products: [{ id: 1 }] },
  });
});

test('API client reports a useful error when the response is not JSON', async () => {
  const client = new ApiClient({
    get: async () => response('<html>service unavailable</html>', 503, 'https://example.test/api/productsList'),
  });
  await assert.rejects(
    client.getProducts(),
    (error) => error.message.includes('Expected JSON from https://example.test/api/productsList'),
  );
});

test('searchProduct omits form data when no term is supplied', async () => {
  let requestOptions;
  const client = new ApiClient({
    post: async (_path, options) => {
      requestOptions = options;
      return response('{"responseCode":400}');
    },
  });
  await client.searchProduct();
  assert.deepEqual(requestOptions, {});
});

test('searchProduct sends the search term as form data', async () => {
  let requestOptions;
  const client = new ApiClient({
    post: async (_path, options) => {
      requestOptions = options;
      return response('{"responseCode":200,"products":[]}');
    },
  });
  await client.searchProduct('shirt');
  assert.deepEqual(requestOptions, { form: { search_product: 'shirt' } });
});
