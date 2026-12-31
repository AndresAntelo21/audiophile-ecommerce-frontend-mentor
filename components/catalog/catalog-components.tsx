import type { ReactNode } from 'react';
import type { Product } from '../../lib/catalog';
import { categories } from '../../lib/catalog';
import { styles } from '../style-classes';

type ResponsiveImage = Product['image'];
export function ProductImage({ images, alt = '' }: { images: ResponsiveImage; alt?: string }) {
  const path = (value: string) => `/${value.replace('./', '')}`;
  return <picture><source media="(max-width: 600px)" srcSet={path(images.mobile)} /><source media="(max-width: 900px)" srcSet={path(images.tablet)} /><img src={path(images.desktop)} alt={alt} /></picture>;
}
export function ProductLink({ slug, children = 'See product', variant = '' }: { slug: string; children?: ReactNode; variant?: string }) {
  return <a className={`${styles.button} ${variant}`} href={`/product/${slug}`}>{children}</a>;
}
export function ProductIntro({ product, heading = 'h2' }: { product: Product; heading?: 'h1' | 'h2' }) {
  const Heading = heading;
  return <>{product.new && <p className={styles.eyebrow}>New product</p>}<Heading>{product.name}</Heading><p>{product.description}</p></>;
}
export function CategoryCards({ className = styles.categories }: { className?: string }) {
  return <section className={className} aria-label="Shop by category">{categories.map(category => <a className={styles.categoryCard} href={`/${category}`} key={category}><img src={`/assets/shared/desktop/image-category-thumbnail-${category}.png`} alt="" /><h3>{category}</h3><span>Shop <b aria-hidden="true">&#8250;</b></span></a>)}</section>;
}
export function About() {
  return <section className={styles.about}><div><h2>Bringing you the <em>best</em> audio gear</h2><p>Located at the heart of New York City, Audiophile is the premier store for high end headphones, earphones, speakers, and audio accessories. We have a large showroom and luxury demonstration rooms available for you to browse and experience a wide range of our products. Stop by our store to meet some of the fantastic people who make Audiophile the best place to buy your portable audio equipment.</p></div><picture><source media="(max-width: 600px)" srcSet="/assets/shared/mobile/image-best-gear.jpg" /><source media="(max-width: 900px)" srcSet="/assets/shared/tablet/image-best-gear.jpg" /><img src="/assets/shared/desktop/image-best-gear.jpg" alt="A person enjoying headphones" /></picture></section>;
}
