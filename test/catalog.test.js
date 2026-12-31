const { test } = require('node:test');
const assert = require('node:assert/strict');
const products = require('../lib/product-data.json');
test('catalog contains unique slugs, valid prices and all categories', () => {
  assert.equal(products.length, 6);
  assert.equal(new Set(products.map(p => p.slug)).size, products.length);
  assert.deepEqual([...new Set(products.map(p => p.category))].sort(), ['earphones', 'headphones', 'speakers']);
  for (const p of products) assert.ok(p.price > 0 && p.image.desktop && p.includes.length);
});

