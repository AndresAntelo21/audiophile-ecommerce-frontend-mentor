const { test } = require('node:test');
const assert = require('node:assert/strict');
const products = require('../lib/product-data.json');

test('content is rendered for home, categories and product pages without a browser', async () => {
  const { renderPage } = await import('../public/scripts/render-page.js');
  assert.match(renderPage([], products), /XX99 Mark II/);
  assert.match(renderPage(['headphones'], products), /XX99 Mark II Headphones/);
  assert.match(renderPage(['product', 'yx1-earphones'], products), /YX1 Wireless Earphones/);
  assert.match(renderPage(['checkout'], products), /Checkout/);
});
