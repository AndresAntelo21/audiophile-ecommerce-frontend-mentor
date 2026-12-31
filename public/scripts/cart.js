const key = 'audiophile-cart';
export function readCart() { try { const value = JSON.parse(localStorage.getItem(key) || '{}'); return value && typeof value === 'object' ? value : {}; } catch { return {}; } }
export function saveCart(cart) { localStorage.setItem(key, JSON.stringify(cart)); }
export function updateCart(slug, quantity) { const cart = readCart(); if (quantity > 0) cart[slug] = quantity; else delete cart[slug]; saveCart(cart); }
export const money = value => `$ ${value.toLocaleString('en-US')}`;
export function cartItems(products) { const cart = readCart(); return products.filter(p => Number.isInteger(cart[p.slug]) && cart[p.slug] > 0).map(p => ({...p, quantity: cart[p.slug]})); }
export function totals(items) { const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0); return { total, shipping: total ? 50 : 0, vat: Math.round(total * .2), grand: total ? total + 50 : 0 }; }
