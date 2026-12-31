'use client';
import { useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import type { CartItem } from '../../lib/cart';
import { calculateTotals } from '../../lib/cart';
import { styles } from '../style-classes';
import { CartRows, Total } from '../cart/cart-dialog';
import { useCart } from '../cart/cart-context';

type FieldProps = { name: string; label: string; placeholder: string; type?: string; wide?: boolean; pattern?: string; inputMode?: 'numeric' };
function Field({ name, label, placeholder, type = 'text', wide, pattern, inputMode }: FieldProps) {
  return <label className={`${styles.field} ${wide ? 'wide' : ''}`}>{label}<input name={name} type={type} placeholder={placeholder} pattern={pattern} inputMode={inputMode} required /></label>;
}
export function CheckoutPage() {
  const { items, totals, clear, ready } = useCart();
  const [payment, setPayment] = useState('e-money');
  const [orderedItems, setOrderedItems] = useState<CartItem[] | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => { if (orderedItems && dialog.current && !dialog.current.open) dialog.current.showModal(); }, [orderedItems]);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!items.length) return;
    setOrderedItems(items);
    clear();
  }
  return <><div className={styles.checkoutBg}><div className={styles.wrap}><a className={styles.back} href="/">Go back</a><form className={styles.checkoutLayout} onSubmit={submit}><div className={styles.checkoutCard}><h1>Checkout</h1><h3>Billing details</h3><div className={styles.fields}><Field name="name" label="Name" placeholder="Alexei Ward" /><Field name="email" label="Email Address" placeholder="alexei@mail.com" type="email" /><Field name="phone" label="Phone Number" placeholder="+1 202-555-0136" type="tel" pattern="(?:\+)?[0-9](?:[0-9]| |-){5,18}[0-9]" /></div><h3>Shipping info</h3><div className={styles.fields}><Field name="address" label="Address" placeholder="1137 Williams Avenue" wide /><Field name="zip" label="ZIP Code" placeholder="10001" /><Field name="city" label="City" placeholder="New York" /><Field name="country" label="Country" placeholder="United States" /></div><h3>Payment details</h3><fieldset className={`${styles.payment} border-0 p-0 m-0`}><legend className="sr-only">Payment Method</legend><strong aria-hidden="true">Payment Method</strong><div><label className={styles.radio}><input type="radio" name="payment" value="e-money" checked={payment === 'e-money'} onChange={() => setPayment('e-money')} /> e-Money</label><label className={styles.radio}><input type="radio" name="payment" value="cash" checked={payment === 'cash'} onChange={() => setPayment('cash')} /> Cash on Delivery</label></div></fieldset>{payment === 'e-money' && <div className={styles.fields}><Field name="emoney" label="e-Money Number" placeholder="238521993" inputMode="numeric" pattern="[0-9]{9}" /><Field name="pin" label="e-Money PIN" placeholder="6891" inputMode="numeric" pattern="[0-9]{4}" /></div>}</div><aside className={styles.summary}><h2>Summary</h2>{items.length ? <CartRows items={items} /> : <p>{ready ? 'Your cart is empty.' : 'Loading cart…'}</p>}<Total label="Total" value={totals.total} /><Total label="Shipping" value={totals.shipping} /><Total label="VAT (included)" value={totals.vat} /><Total label="Grand total" value={totals.grand} grand /><button className={`${styles.button} full`} disabled={!ready || !items.length}>Continue &amp; pay</button></aside></form></div></div><dialog ref={dialog} className="w-[min(377px,calc(100%_-_48px))] rounded-lg border-0 p-8 shadow-[0_10px_60px_#0002] backdrop:bg-black/50 motion-safe:animate-[surface-enter_.22s_ease-out_both] w-[min(540px,calc(100%_-_48px))] p-12 max-[600px]:p-8 [&_h2]:mb-6 [&_h2]:text-[2rem]" aria-labelledby="confirmation-title" onClose={() => { window.location.href = '/'; }}><div className={styles.checkmark} aria-hidden="true">✓</div><h2 id="confirmation-title">Thank you<br />for your order</h2><p>Your order has been recorded for this demo.</p>{orderedItems && <div className={styles.confirmationSummary}><div><CartRows items={orderedItems} />{orderedItems.length > 1 && <small>and {orderedItems.length - 1} other item(s)</small>}</div><div><span>Grand total</span><strong>$ {calculateTotals(orderedItems).grand.toLocaleString('en-US')}</strong></div></div>}<a className={`${styles.button} full`} href="/">Back to home</a></dialog></>;
}
