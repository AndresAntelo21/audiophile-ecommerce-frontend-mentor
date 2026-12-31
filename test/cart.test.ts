import { describe, expect, it } from 'vitest';
import { calculateTotals, getCartItems, parseCart, setQuantity } from '../lib/cart';
import { products } from '../lib/catalog';

describe('cart calculations', () => {
  it('adds, changes and removes quantities without mutating the original cart', () => {
    const empty = {};
    const added = setQuantity(empty, 'yx1-earphones', 2);
    expect(empty).toEqual({});
    expect(setQuantity(added, 'yx1-earphones', 3)).toEqual({ 'yx1-earphones': 3 });
    expect(setQuantity(added, 'yx1-earphones', 0)).toEqual({});
    expect(setQuantity(added, 'yx1-earphones', -1)).toEqual({});
    expect(setQuantity(added, 'yx1-earphones', 1.5)).toEqual({});
  });
  it('calculates shipping and included VAT for an empty cart and multiple products', () => {
    expect(calculateTotals([])).toEqual({ total: 0, shipping: 0, vat: 0, grand: 0 });
    const items = getCartItems({ 'yx1-earphones': 2, 'xx59-headphones': 1, missing: 3 }, products);
    expect(calculateTotals(items)).toEqual({ total: 2097, shipping: 50, vat: 419, grand: 2147 });
  });
  it('ignores malformed or invalid persisted quantities', () => {
    expect(parseCart('{')).toEqual({});
    expect(parseCart('[]')).toEqual({});
    expect(parseCart('{"good":2,"zero":0,"bad":"3","fraction":1.5}')).toEqual({ good: 2 });
  });
});
