'use client';

import Link from 'next/link';
import { availableSizes } from '../lib/data';
import { useLanguage } from '../lib/i18n';

export default function ProductCard({ product }) {
  const { t, productName, price } = useLanguage();
  const sizes = availableSizes(product);
  return (
    <Link href={`/produit/${product.slug}/`} className="product-card">
      <div className="product-image">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={product.image} alt={productName(product)} loading="lazy" />
        {product.isNew && <span className="badge">{t.isNew}</span>}
      </div>
      <h3>{productName(product)}</h3>
      <p className="sizes">{sizes.length ? sizes.join(' · ') : t.outOfStock}</p>
      <p className="price">
        <strong>{price(product.price)}</strong>
        {product.compareAt && <s>{price(product.compareAt)}</s>}
      </p>
    </Link>
  );
}
