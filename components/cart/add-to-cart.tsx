'use client';
import { useState } from 'react';
import type { Product } from '../../lib/catalog';
import { styles } from '../style-classes';
import { useCart } from './cart-context';

export function AddToCart({ product }: { product: Product }) {
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState('');
  const { add, setCartOpen } = useCart();
  return <><div className={styles.purchase}><div className={styles.quantity}><button type="button" onClick={() => setQuantity(value => Math.max(1, value - 1))} aria-label="Decrease quantity">-</button><span>{quantity}</span><button type="button" onClick={() => setQuantity(value => value + 1)} aria-label="Increase quantity">+</button></div><button type="button" className={styles.button} onClick={() => { add(product.slug, quantity); setCartOpen(true); setMessage(`${quantity} ${product.name} added to your cart.`); }}>Add to cart</button></div><span className="sr-only" role="status">{message}</span></>;
}
