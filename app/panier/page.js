'use client';

import Link from 'next/link';
import { useCart } from '../../components/CartProvider';
import { formatPrice } from '../../lib/data';

export default function CartPage() {
  const { items, subtotal, updateQuantity, removeItem } = useCart();

  return (
    <main className="container">
      <h1 className="page-title">Votre panier</h1>
      {items.length === 0 ? (
        <>
          <p className="muted">Votre panier est vide.</p>
          <Link href="/" className="button primary">Voir la boutique</Link>
        </>
      ) : (
        <div className="card">
          <ul className="cart-items">
            {items.map((item) => (
              <li key={item.key}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={item.image} alt={item.name} />
                <div>
                  <strong>{item.name}</strong>
                  <span className="muted">Taille {item.size}</span>
                  <div className="qty">
                    <button onClick={() => updateQuantity(item.key, item.quantity - 1)}>−</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.key, item.quantity + 1)}>+</button>
                  </div>
                </div>
                <div className="cart-line-end">
                  <strong>{formatPrice(item.price * item.quantity)}</strong>
                  <button className="link-button" onClick={() => removeItem(item.key)}>Retirer</button>
                </div>
              </li>
            ))}
          </ul>
          <div className="summary-line summary-total">
            <span>Sous-total</span>
            <span>{formatPrice(subtotal)}</span>
          </div>
          <Link href="/commande/" className="button primary full">
            Passer la commande
          </Link>
        </div>
      )}
    </main>
  );
}
