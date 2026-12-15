'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useCart } from './CartProvider';
import ProductCard from './ProductCard';
import { WHATSAPP_NUMBER, categories, products } from '../lib/data';
import { useLanguage } from '../lib/i18n';

export default function ProductDetail({ product }) {
  const router = useRouter();
  const { addItem, setDrawerOpen } = useCart();
  const { t, productName, productDescription, categoryName, price } = useLanguage();
  const category = categories.find((c) => c.id === product.category);
  const firstAvailable =
    Object.entries(product.sizes).find(([, stock]) => stock > 0)?.[0] || '';
  const [size, setSize] = useState(firstAvailable);
  const [quantity, setQuantity] = useState(1);
  const stock = size ? product.sizes[size] : 0;
  const related = products
    .filter((p) => p.category === product.category && p.slug !== product.slug)
    .slice(0, 4);

  const buyNow = () => {
    addItem(product, size, quantity);
    setDrawerOpen(false);
    router.push('/commande/');
  };

  const whatsappText = encodeURIComponent(
    t.whatsappMessage(productName(product), size, price(product.price))
  );

  return (
    <main className="container">
      <p className="breadcrumb">
        <Link href="/">{t.home}</Link> / {categoryName(category)} / {productName(product)}
      </p>
      <div className="product-layout">
        <div className="product-gallery">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={product.image} alt={productName(product)} />
          {product.isNew && <span className="badge">{t.isNew}</span>}
        </div>
        <div>
          <p className="eyebrow">{categoryName(category)}</p>
          <h1>{productName(product)}</h1>
          <p className="price big">
            <strong>{price(product.price)}</strong>
            {product.compareAt && (
              <>
                <s>{price(product.compareAt)}</s>
                <span className="save">
                  {t.save(price(product.compareAt - product.price))}
                </span>
              </>
            )}
          </p>
          <span className="pill">{t.codPill}</span>
          <p className="description">{productDescription(product)}</p>

          <h2 className="option-title">{t.size}</h2>
          <div className="size-grid">
            {Object.entries(product.sizes).map(([label, available]) => (
              <button
                key={label}
                disabled={available === 0}
                className={size === label ? 'size selected' : 'size'}
                onClick={() => setSize(label)}
              >
                {label}
              </button>
            ))}
          </div>
          {stock > 0 && stock <= 2 && (
            <p className="low-stock">
              {t.lowStock(stock)}
            </p>
          )}

          <div className="buy-row">
            <div className="qty large">
              <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>−</button>
              <span>{quantity}</span>
              <button onClick={() => setQuantity(Math.min(stock || 1, quantity + 1))}>+</button>
            </div>
            <button
              className="button primary grow"
              disabled={!size}
              onClick={() => addItem(product, size, quantity)}
            >
              {t.addToCart}
            </button>
          </div>
          <button className="button outline full" disabled={!size} onClick={buyNow}>
            {t.buyNow}
          </button>
          <a
            className="button whatsapp full"
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappText}`}
            target="_blank"
            rel="noreferrer"
          >
            {t.orderWhatsapp}
          </a>

          <ul className="benefits">
            {t.benefits.map((benefit) => (
              <li key={benefit}>{benefit}</li>
            ))}
          </ul>

          <details open>
            <summary>{t.description}</summary>
            <p>{productDescription(product)}</p>
          </details>
          <details>
            <summary>{t.deliveryExchanges}</summary>
            <p>{t.deliveryText}</p>
          </details>
        </div>
      </div>

      {related.length > 0 && (
        <>
          <h2 className="section-title">{t.youMayLike}</h2>
          <div className="grid">
            {related.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </>
      )}
    </main>
  );
}
