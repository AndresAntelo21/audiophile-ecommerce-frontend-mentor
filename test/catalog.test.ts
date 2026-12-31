import { describe, expect, it } from 'vitest';
import { categories, getCategoryProducts, getProduct, products, resolveRoute } from '../lib/catalog';

describe('catalog and routing', () => {
  it('resolves the home and checkout routes', () => {
    expect(resolveRoute([])).toEqual({ kind: 'home' });
    expect(resolveRoute(['checkout'])).toEqual({ kind: 'checkout' });
  });
  it('derives categories from the catalog and returns only matching products', () => {
    expect([...categories].sort()).toEqual(['earphones', 'headphones', 'speakers']);
    const headphones = getCategoryProducts('headphones');
    expect(headphones).toHaveLength(3);
    expect(headphones.every(product => product.category === 'headphones')).toBe(true);
  });
  it('resolves existing products and rejects invalid or incomplete paths', () => {
    expect(resolveRoute(['product', 'yx1-earphones'])).toMatchObject({ kind: 'product', product: { slug: 'yx1-earphones' } });
    for (const path of [['product'], ['product', 'missing'], ['speakers', 'extra'], ['unknown']]) expect(resolveRoute(path)).toBeNull();
    expect(getProduct('missing')).toBeUndefined();
  });
  it('handles an empty catalog and ensures product slugs are unique', () => {
    expect(resolveRoute(['headphones'], [])).toBeNull();
    expect(getProduct('yx1-earphones', [])).toBeUndefined();
    expect(getCategoryProducts('headphones', [])).toEqual([]);
    expect(new Set(products.map(product => product.slug)).size).toBe(products.length);
  });
});
