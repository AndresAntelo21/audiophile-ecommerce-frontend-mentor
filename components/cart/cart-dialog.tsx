'use client';
import { useEffect, useRef } from 'react';
import type { CartItem } from '../../lib/cart';
import { money } from '../../lib/cart';
import { styles } from '../style-classes';
import { useCart } from './cart-context';

export function CartRows({ items, editable = false }: { items: CartItem[]; editable?: boolean }) {
  const { change } = useCart();
  const closeButton = () => document.querySelector<HTMLButtonElement>('.close-dialog')?.focus();
  return <>{items.map(item => <div className={styles.cartRow} key={item.slug}><img src={`/assets/cart/image-${item.slug}.jpg`} alt="" /><div><strong>{item.name.replace(' Wireless', '')}</strong><span>{money(item.price)}</span></div>{editable ? <div className={styles.quantity}><button type="button" aria-label={`Remove one ${item.name}`} onClick={() => { if (item.quantity === 1) closeButton(); change(item.slug, item.quantity - 1); }}>-</button><span>{item.quantity}</span><button type="button" aria-label={`Add one ${item.name}`} onClick={() => change(item.slug, item.quantity + 1)}>+</button></div> : <span>×{item.quantity}</span>}</div>)}</>;
}
export function Total({ label, value, grand = false }: { label: string; value: number; grand?: boolean }) {
  return <div className={grand ? styles.grandTotal : styles.total}><span>{label}</span><strong>{money(value)}</strong></div>;
}
export function CartDialog() {
  const { items, count, totals, clear, cartOpen, setCartOpen } = useCart();
  const ref = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (cartOpen && !dialog.open) dialog.showModal();
    if (!cartOpen && dialog.open) dialog.close();
  }, [cartOpen]);
  return <dialog ref={ref} className="w-[min(377px,calc(100%_-_48px))] rounded-lg border-0 p-8 shadow-[0_10px_60px_#0002] backdrop:bg-black/50 motion-safe:animate-[surface-enter_.22s_ease-out_both] fixed mt-[115px] mr-[max(calc((100vw_-_1110px)/2),24px)] mb-auto ml-auto" aria-labelledby="cart-title" onClose={() => setCartOpen(false)} onClick={event => { if (event.target === event.currentTarget) setCartOpen(false); }}><div className={styles.cartHeading}><h2 id="cart-title">Cart ({count})</h2><button type="button" className={styles.textButton} onClick={() => { closeRef.current?.focus(); clear(); }}>Remove all</button></div><div aria-live="polite">{items.length ? <><CartRows items={items} editable /><Total label="Total" value={totals.total} /><a className={`${styles.button} full`} href="/checkout">Checkout</a></> : <p>Your cart is empty.</p>}</div><button ref={closeRef} type="button" className={styles.closeDialog} aria-label="Close cart" onClick={() => setCartOpen(false)}>×</button></dialog>;
}
