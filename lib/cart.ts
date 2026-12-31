import type { Product } from './catalog';

export type Cart = Record<string, number>;
export type CartItem = Product & { quantity: number };
export const CART_KEY = 'audiophile-cart';

export function parseCart(raw: string | null): Cart {
  try {
    const parsed: unknown = JSON.parse(raw ?? '{}');
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
    return Object.fromEntries(Object.entries(parsed).filter(([slug, quantity]) => slug.length > 0 && Number.isSafeInteger(quantity) && (quantity as number) > 0));
  } catch { return {}; }
}

export function setQuantity(cart: Cart, slug: string, quantity: number): Cart {
  const next = { ...cart };
  if (Number.isSafeInteger(quantity) && quantity > 0) next[slug] = quantity;
  else delete next[slug];
  return next;
}
export function getCartItems(cart: Cart, catalog: Product[]): CartItem[] {
  return catalog.filter(product => Number.isSafeInteger(cart[product.slug]) && cart[product.slug] > 0)
    .map(product => ({ ...product, quantity: cart[product.slug] }));
}
export function calculateTotals(items: CartItem[]) {
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = total > 0 ? 50 : 0;
  return { total, shipping, vat: Math.round(total * .2), grand: total + shipping };
}
export const money = (value: number) => `$ ${value.toLocaleString('en-US')}`;
