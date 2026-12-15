import { notFound } from 'next/navigation';
import ProductDetail from '../../../components/ProductDetail';
import { products } from '../../../lib/data';

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);
  if (!product) notFound();
  return <ProductDetail product={product} />;
}
