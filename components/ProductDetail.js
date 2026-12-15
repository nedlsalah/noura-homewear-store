'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useCart } from './CartProvider';
import ProductCard from './ProductCard';
import {
  WHATSAPP_NUMBER,
  categoryLabel,
  formatPrice,
  products,
} from '../lib/data';

export default function ProductDetail({ product }) {
  const router = useRouter();
  const { addItem, setDrawerOpen } = useCart();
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
    `Bonjour NOURA, je veux commander : ${product.name} — taille ${size} — ${formatPrice(product.price)}`
  );

  return (
    <main className="container">
      <p className="breadcrumb">
        <Link href="/">Accueil</Link> / {categoryLabel(product.category)} /{' '}
        {product.name}
      </p>
      <div className="product-layout">
        <div className="product-gallery">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={product.image} alt={product.name} />
          {product.isNew && <span className="badge">Nouveau</span>}
        </div>
        <div>
          <p className="eyebrow">{categoryLabel(product.category)}</p>
          <h1>{product.name}</h1>
          <p className="price big">
            <strong>{formatPrice(product.price)}</strong>
            {product.compareAt && (
              <>
                <s>{formatPrice(product.compareAt)}</s>
                <span className="save">
                  Économisez {formatPrice(product.compareAt - product.price)}
                </span>
              </>
            )}
          </p>
          <span className="pill">Paiement à la livraison · aucun paiement en ligne</span>
          <p className="description">{product.description}</p>

          <h2 className="option-title">Taille</h2>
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
              Plus que {stock} pièce(s) dans cette taille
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
              Ajouter au panier
            </button>
          </div>
          <button className="button outline full" disabled={!size} onClick={buyNow}>
            Commander maintenant
          </button>
          <a
            className="button whatsapp full"
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappText}`}
            target="_blank"
            rel="noreferrer"
          >
            Commander sur WhatsApp
          </a>

          <ul className="benefits">
            <li>Livraison partout au Maroc en 24 à 72 h</li>
            <li>Emballage cadeau offert</li>
            <li>Échange facile en boutique ou par livraison</li>
            <li>Retrait et essayage en boutique (Casablanca)</li>
          </ul>

          <details open>
            <summary>Description</summary>
            <p>{product.description}</p>
          </details>
          <details>
            <summary>Livraison et échanges</summary>
            <p>
              Frais de livraison dès 15 DH selon la ville, offerte dès 500 DH
              d’achat. Vous payez à la réception de votre colis.
            </p>
          </details>
        </div>
      </div>

      {related.length > 0 && (
        <>
          <h2 className="section-title">Vous aimerez aussi</h2>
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
