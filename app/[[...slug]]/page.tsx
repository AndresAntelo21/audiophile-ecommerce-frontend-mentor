import { notFound } from 'next/navigation';
import { resolveRoute } from '../../lib/catalog';
import Storefront from '../../components/layout/storefront';
import { CategoryPage, HomePage, ProductPage } from '../../components/catalog/catalog-pages';
import { CheckoutPage } from '../../components/checkout/checkout-page';

export default async function Page({ params }: { params: Promise<{ slug?: string[] }> }) {
  const { slug = [] } = await params;
  const route = resolveRoute(slug);
  if (!route) notFound();
  return <Storefront>{route.kind === 'home' ? <HomePage /> : route.kind === 'category' ? <CategoryPage category={route.category} /> : route.kind === 'product' ? <ProductPage product={route.product} /> : <CheckoutPage />}</Storefront>;
}
