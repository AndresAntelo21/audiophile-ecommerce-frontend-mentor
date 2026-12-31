'use client';
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { CART_KEY, calculateTotals, getCartItems, parseCart, setQuantity } from '../../lib/cart';
import type { Cart } from '../../lib/cart';
import { products } from '../../lib/catalog';

function useCartState() {
  const [cart, setCart] = useState<Cart>({});
  const [ready, setReady] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  useEffect(() => {
    try { setCart(parseCart(localStorage.getItem(CART_KEY))); } catch { /* Storage may be unavailable. */ }
    setReady(true);
  }, []);
  useEffect(() => {
    if (!ready) return;
    try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch { /* Keep the cart in memory. */ }
  }, [cart, ready]);
  const items = useMemo(() => getCartItems(cart, products), [cart]);
  const add = useCallback((slug: string, quantity: number) => setCart(current => setQuantity(current, slug, (current[slug] ?? 0) + quantity)), []);
  const change = useCallback((slug: string, quantity: number) => setCart(current => setQuantity(current, slug, quantity)), []);
  const clear = useCallback(() => setCart({}), []);
  return { items, totals: calculateTotals(items), count: items.reduce((sum, item) => sum + item.quantity, 0), add, change, clear, ready, cartOpen, setCartOpen };
}
const CartContext = createContext<ReturnType<typeof useCartState> | null>(null);
export function CartProvider({ children }: { children: ReactNode }) {
  const value = useCartState();
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within CartProvider');
  return context;
}
