import { describe, expect, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { HomePage, CategoryPage, ProductPage } from '../components/catalog/catalog-pages';
import { CartProvider } from '../components/cart/cart-context';
import { getProduct } from '../lib/catalog';

describe('server-rendered catalog pages', () => {
  it('renders the featured product and links to all categories on the home page', () => {
    const html = renderToStaticMarkup(<HomePage />);
    expect(html).toContain('XX99 Mark II');
    for (const path of ['/headphones', '/speakers', '/earphones']) expect(html).toContain(`href="${path}"`);
  });
  it('renders only matching products on a category page', () => {
    const html = renderToStaticMarkup(<CategoryPage category="speakers" />);
    expect(html).toContain('ZX9 Speaker');
    expect(html).toContain('ZX7 Speaker');
    expect(html).not.toContain('XX99 Mark II Headphones');
  });
  it('renders product information and related product links', () => {
    const html = renderToStaticMarkup(<CartProvider><ProductPage product={getProduct('yx1-earphones')!} /></CartProvider>);
    expect(html).toContain('YX1 Wireless Earphones');
    expect(html).toContain('In the box');
    expect(html).toContain('/product/xx59-headphones');
  });
});
