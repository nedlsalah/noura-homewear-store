'use client';

import Link from 'next/link';
import { useCart } from './CartProvider';
import { FREE_SHIPPING_FROM } from '../lib/data';
import { useLanguage } from '../lib/i18n';

export default function Header() {
  const { count, items, subtotal, drawerOpen, setDrawerOpen, updateQuantity, removeItem } =
    useCart();
  const { lang, setLang, t, price } = useLanguage();
  const missing = Math.max(0, FREE_SHIPPING_FROM - subtotal);
  const progress = Math.min(100, (subtotal / FREE_SHIPPING_FROM) * 100);

  return (
    <>
      <div className="announcement">{t.announcement}</div>
      <header className="header">
        <Link href="/" className="brand">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${process.env.NEXT_PUBLIC_BASE_PATH || ''}/logo.svg`} alt="" width="38" height="38" />
          <span>
            NOURA
            <small>Maison de nuit</small>
          </span>
        </Link>
        <div className="header-actions">
          <button
            className="lang-button"
            onClick={() => setLang(lang === 'ar' ? 'fr' : 'ar')}
          >
            {lang === 'ar' ? 'Français' : 'العربية'}
          </button>
          <button className="cart-button" onClick={() => setDrawerOpen(true)}>
            {t.cart}
            {count > 0 && <span className="cart-badge">{count}</span>}
          </button>
        </div>
      </header>

      {drawerOpen && (
        <div className="drawer-overlay" onClick={() => setDrawerOpen(false)}>
          <aside className="drawer" onClick={(e) => e.stopPropagation()}>
            <div className="drawer-head">
              <h2>{t.yourCart} ({count})</h2>
              <button onClick={() => setDrawerOpen(false)} aria-label="Fermer">
                ×
              </button>
            </div>

            {items.length === 0 ? (
              <p className="muted">{t.emptyCart}</p>
            ) : (
              <>
                <div className="free-shipping">
                  {missing > 0
                    ? t.freeShippingMissing(price(missing))
                    : t.freeShippingUnlocked}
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
                        <span className="muted">{t.size} {item.size}</span>
                        <div className="qty">
                          <button onClick={() => updateQuantity(item.key, item.quantity - 1)}>−</button>
                          <span>{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.key, item.quantity + 1)}>+</button>
                        </div>
                      </div>
                      <div className="cart-line-end">
                        <strong>{price(item.price * item.quantity)}</strong>
                        <button className="link-button" onClick={() => removeItem(item.key)}>
                          {t.remove}
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
                <div className="drawer-total">
                  <span>{t.subtotal}</span>
                  <strong>{price(subtotal)}</strong>
                </div>
                <Link
                  href="/commande/"
                  className="button primary full"
                  onClick={() => setDrawerOpen(false)}
                >
                  {t.orderCod}
                </Link>
                <Link
                  href="/panier/"
                  className="button ghost full"
                  onClick={() => setDrawerOpen(false)}
                >
                  {t.viewCart}
                </Link>
              </>
            )}
          </aside>
        </div>
      )}
    </>
  );
}
