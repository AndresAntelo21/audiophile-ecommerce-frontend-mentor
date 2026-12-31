import productData from './product-data.json';

export type Product = (typeof productData)[number];
export type Category = Product['category'];
export type Route =
  | { kind: 'home' }
  | { kind: 'category'; category: Category }
  | { kind: 'product'; product: Product }
  | { kind: 'checkout' };

export const products: Product[] = productData;
export const categories: Category[] = [...new Set([...products].reverse().map(product => product.category))];
export const getProduct = (slug: string, catalog: Product[] = products) => catalog.find(product => product.slug === slug);
export const getCategoryProducts = (category: Category, catalog: Product[] = products) => catalog.filter(product => product.category === category).reverse();

export function resolveRoute(segments: string[], catalog: Product[] = products): Route | null {
  if (segments.length === 0) return { kind: 'home' };
  if (segments.length === 1 && segments[0] === 'checkout') return { kind: 'checkout' };
  if (segments.length === 1 && catalog.some(product => product.category === segments[0])) {
    return { kind: 'category', category: segments[0] };
  }
  if (segments.length === 2 && segments[0] === 'product') {
    const product = getProduct(segments[1], catalog);
    return product ? { kind: 'product', product } : null;
  }
  return null;
}
