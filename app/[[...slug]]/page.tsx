import { notFound } from 'next/navigation';
import Storefront from '../../components/storefront';
import products from '../../lib/product-data.json';
import { renderPage } from '../../public/scripts/render-page.js';

export default async function Page({ params }: { params: Promise<{ slug?: string[] }> }) {
  const { slug = [] } = await params;
  const valid = slug.length === 0 || (slug.length === 1 && ['headphones', 'speakers', 'earphones', 'checkout'].includes(slug[0])) || (slug.length === 2 && slug[0] === 'product' && products.some(product => product.slug === slug[1]));
  if (!valid) notFound();
  return <Storefront html={renderPage(slug, products)} products={products} />;
}
