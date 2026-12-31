import { describe, expect, it } from 'vitest';
import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { CartProvider, useCart } from '../components/cart/cart-context';
import { AddToCart } from '../components/cart/add-to-cart';
import { CartDialog } from '../components/cart/cart-dialog';
import { CheckoutPage } from '../components/checkout/checkout-page';
import { getProduct } from '../lib/catalog';
import { CART_KEY } from '../lib/cart';

function CartControls() {
  const { items, count, change } = useCart();
  return <><output aria-label="Cart count">{count}</output>{items.map(item => <button key={item.slug} onClick={() => change(item.slug, item.quantity - 1)}>Remove one</button>)}</>;
}

describe('shopping flows', () => {
  it('persists quantity changes across a remount and removes the last unit', async () => {
    const user = userEvent.setup();
    const product = getProduct('yx1-earphones')!;
    const view = render(<CartProvider><AddToCart product={product} /><CartControls /></CartProvider>);
    await user.click(screen.getByRole('button', { name: 'Increase quantity' }));
    await user.click(screen.getByRole('button', { name: 'Add to cart' }));
    await waitFor(() => expect(JSON.parse(localStorage.getItem(CART_KEY)!)).toEqual({ 'yx1-earphones': 2 }));
    expect(screen.getByLabelText('Cart count')).toHaveTextContent('2');
    view.unmount();
    render(<CartProvider><CartControls /></CartProvider>);
    expect(await screen.findByText('Remove one')).toBeInTheDocument();
    await user.click(screen.getByText('Remove one'));
    await user.click(screen.getByText('Remove one'));
    await waitFor(() => expect(JSON.parse(localStorage.getItem(CART_KEY)!)).toEqual({}));
    expect(screen.getByLabelText('Cart count')).toHaveTextContent('0');
  });
  it('opens the cart, updates quantities and removes all items', async () => {
    const user = userEvent.setup();
    render(<CartProvider><AddToCart product={getProduct('yx1-earphones')!} /><CartDialog /></CartProvider>);
    await user.click(screen.getByRole('button', { name: 'Add to cart' }));
    const dialog = await screen.findByRole('dialog', { name: 'Cart (1)' });
    expect(within(dialog).getAllByText('$ 599')).toHaveLength(2);
    await user.click(within(dialog).getByRole('button', { name: /Add one/i }));
    expect(within(dialog).getByText('$ 1,198')).toBeInTheDocument();
    await user.click(within(dialog).getByRole('button', { name: 'Remove all' }));
    expect(within(dialog).getByText('Your cart is empty.')).toBeInTheDocument();
    expect(within(dialog).getByRole('button', { name: 'Close cart' })).toHaveFocus();
  });
  it('validates checkout, calculates totals, confirms the order and clears the cart', async () => {
    localStorage.setItem(CART_KEY, JSON.stringify({ 'yx1-earphones': 1 }));
    const user = userEvent.setup();
    render(<CartProvider><CheckoutPage /></CartProvider>);
    expect(await screen.findByText('$ 649')).toBeInTheDocument();
    expect(screen.getByText('$ 120')).toBeInTheDocument();
    const form = screen.getByRole('button', { name: 'Continue & pay' }).closest('form')!;
    expect(form.checkValidity()).toBe(false);
    await user.click(screen.getByLabelText('Cash on Delivery'));
    expect(screen.queryByLabelText('e-Money Number')).not.toBeInTheDocument();
    for (const [label, value] of Object.entries({ Name: 'Alex Ward', 'Email Address': 'alex@example.com', 'Phone Number': '+1 202-555-0136', Address: '123 Main Street', 'ZIP Code': '10001', City: 'New York', Country: 'USA' })) await user.type(screen.getByLabelText(label), value);
    expect(form.checkValidity()).toBe(true);
    await user.click(screen.getByRole('button', { name: 'Continue & pay' }));
    const dialog = await screen.findByRole('dialog', { name: /thank you/i });
    expect(within(dialog).getByText('$ 649')).toBeInTheDocument();
    await waitFor(() => expect(JSON.parse(localStorage.getItem(CART_KEY)!)).toEqual({}));
  });
  it('requires valid e-Money details when that payment method is selected', async () => {
    localStorage.setItem(CART_KEY, JSON.stringify({ 'yx1-earphones': 1 }));
    render(<CartProvider><CheckoutPage /></CartProvider>);
    await screen.findByText('$ 649');
    const number = screen.getByLabelText('e-Money Number') as HTMLInputElement;
    const pin = screen.getByLabelText('e-Money PIN') as HTMLInputElement;
    number.value = 'abc'; pin.value = '12';
    expect(number.checkValidity()).toBe(false);
    expect(pin.checkValidity()).toBe(false);
  });
});
