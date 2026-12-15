'use client';

import Link from 'next/link';
import { useCart } from '../../components/CartProvider';
import { useLanguage } from '../../lib/i18n';

export default function CartPage() {
  const { items, subtotal, updateQuantity, removeItem } = useCart();
  const { t, price } = useLanguage();

  return (
    <main className="container">
      <h1 className="page-title">{t.yourCart}</h1>
      {items.length === 0 ? (
        <>
          <p className="muted">{t.emptyCart}</p>
          <Link href="/" className="button primary">{t.seeShop}</Link>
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
                  <span className="muted">{t.size} {item.size}</span>
                  <div className="qty">
                    <button onClick={() => updateQuantity(item.key, item.quantity - 1)}>−</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.key, item.quantity + 1)}>+</button>
                  </div>
                </div>
                <div className="cart-line-end">
                  <strong>{price(item.price * item.quantity)}</strong>
                  <button className="link-button" onClick={() => removeItem(item.key)}>{t.remove}</button>
                </div>
              </li>
            ))}
          </ul>
          <div className="summary-line summary-total">
            <span>{t.subtotal}</span>
            <span>{price(subtotal)}</span>
          </div>
          <Link href="/commande/" className="button primary full">
            {t.checkout}
          </Link>
        </div>
      )}
    </main>
  );
}
