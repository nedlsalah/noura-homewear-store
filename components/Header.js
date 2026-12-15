'use client';

import Link from 'next/link';
import { useCart } from './CartProvider';
import { FREE_SHIPPING_FROM, formatPrice } from '../lib/data';

export default function Header() {
  const { count, items, subtotal, drawerOpen, setDrawerOpen, updateQuantity, removeItem } =
    useCart();
  const missing = Math.max(0, FREE_SHIPPING_FROM - subtotal);
  const progress = Math.min(100, (subtotal / FREE_SHIPPING_FROM) * 100);

  return (
    <>
      <div className="announcement">
        Livraison partout au Maroc ✦ Paiement à la livraison ✦ Livraison
        gratuite dès {FREE_SHIPPING_FROM} DH
      </div>
      <header className="header">
        <Link href="/" className="brand">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${process.env.NEXT_PUBLIC_BASE_PATH || ''}/logo.svg`} alt="" width="38" height="38" />
          <span>
            NOURA
            <small>Maison de nuit</small>
          </span>
        </Link>
        <button className="cart-button" onClick={() => setDrawerOpen(true)}>
          Panier
          {count > 0 && <span className="cart-badge">{count}</span>}
        </button>
      </header>

      {drawerOpen && (
        <div className="drawer-overlay" onClick={() => setDrawerOpen(false)}>
          <aside className="drawer" onClick={(e) => e.stopPropagation()}>
            <div className="drawer-head">
              <h2>Votre panier ({count})</h2>
              <button onClick={() => setDrawerOpen(false)} aria-label="Fermer">
                ×
              </button>
            </div>

            {items.length === 0 ? (
              <p className="muted">Votre panier est vide.</p>
            ) : (
              <>
                <div className="free-shipping">
                  {missing > 0
                    ? `Plus que ${formatPrice(missing)} pour la livraison gratuite`
                    : 'Livraison gratuite débloquée'}
                  <div className="progress">
                    <span style={{ width: `${progress}%` }} />
                  </div>
                </div>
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
                        <button className="link-button" onClick={() => removeItem(item.key)}>
                          Retirer
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
                <div className="drawer-total">
                  <span>Sous-total</span>
                  <strong>{formatPrice(subtotal)}</strong>
                </div>
                <Link
                  href="/commande/"
                  className="button primary full"
                  onClick={() => setDrawerOpen(false)}
                >
                  Commander — paiement à la livraison
                </Link>
                <Link
                  href="/panier/"
                  className="button ghost full"
                  onClick={() => setDrawerOpen(false)}
                >
                  Voir le panier
                </Link>
              </>
            )}
          </aside>
        </div>
      )}
    </>
  );
}
