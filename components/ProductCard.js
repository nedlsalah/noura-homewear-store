import Link from 'next/link';
import { availableSizes, formatPrice } from '../lib/data';

export default function ProductCard({ product }) {
  const sizes = availableSizes(product);
  return (
    <Link href={`/produit/${product.slug}/`} className="product-card">
      <div className="product-image">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={product.image} alt={product.name} loading="lazy" />
        {product.isNew && <span className="badge">Nouveau</span>}
      </div>
      <h3>{product.name}</h3>
      <p className="sizes">
        {sizes.length ? sizes.join(' · ') : 'Rupture de stock'}
      </p>
      <p className="price">
        <strong>{formatPrice(product.price)}</strong>
        {product.compareAt && <s>{formatPrice(product.compareAt)}</s>}
      </p>
    </Link>
  );
}
