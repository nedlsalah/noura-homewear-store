'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useCart } from '../../components/CartProvider';
import { FREE_SHIPPING_FROM, cities } from '../../lib/data';
import { useLanguage } from '../../lib/i18n';

export default function CheckoutPage() {
  const router = useRouter();
  const { items, subtotal, clearCart } = useCart();
  const { t, cityName, price } = useLanguage();
  const [form, setForm] = useState({
    name: '',
    phone: '',
    city: '',
    address: '',
    note: '',
  });

  const selectedCity = cities.find((c) => c.name === form.city);
  const delivery =
    subtotal >= FREE_SHIPPING_FROM ? 0 : selectedCity?.fee ?? null;
  const total = subtotal + (delivery ?? 0);

  const update = (field) => (e) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    const order = {
      id: `NOURA-${Date.now().toString().slice(-6)}`,
      createdAt: new Date().toISOString(),
      customer: form,
      items,
      subtotal,
      delivery,
      total,
      status: 'Nouvelle',
      payment: 'Paiement à la livraison',
    };
    const previous = JSON.parse(localStorage.getItem('noura-orders') || '[]');
    localStorage.setItem('noura-orders', JSON.stringify([order, ...previous]));
    localStorage.setItem('noura-last-order', JSON.stringify(order));
    clearCart();
    router.push('/merci/');
  };

  if (items.length === 0) {
    return (
      <main className="container">
        <h1 className="page-title">{t.finalize}</h1>
        <p className="muted">{t.emptyCart}</p>
        <Link href="/" className="button primary">{t.seeShop}</Link>
      </main>
    );
  }

  return (
    <main className="container">
      <h1 className="page-title">{t.finalize}</h1>
      <p className="muted">{t.payOnReceipt}</p>

      <div className="checkout-layout">
        <form className="card" onSubmit={submit}>
          <label className="field">
            {t.fullName}
            <input required value={form.name} onChange={update('name')} />
          </label>
          <label className="field">
            {t.phone}
            <input
              required
              inputMode="tel"
              placeholder="06XXXXXXXX"
              pattern="[0-9+ ]{9,15}"
              value={form.phone}
              onChange={update('phone')}
            />
          </label>
          <label className="field">
            {t.city}
            <select required value={form.city} onChange={update('city')}>
              <option value="">{t.chooseCity}</option>
              {cities.map((city) => (
                <option key={city.name} value={city.name}>
                  {cityName(city.name)} — {t.deliveryFee(city.fee)}
                </option>
              ))}
            </select>
          </label>
          <label className="field">
            {t.address}
            <input required value={form.address} onChange={update('address')} />
          </label>
          <label className="field">
            {t.note}
            <textarea rows="3" value={form.note} onChange={update('note')} />
          </label>
          <button className="button primary full" type="submit">
            {t.confirmOrder}
          </button>
        </form>

        <aside className="card">
          <h2>{t.summary}</h2>
          {items.map((item) => (
            <div className="summary-line" key={item.key}>
              <span>
                {item.name} · {item.size} × {item.quantity}
              </span>
              <strong>{price(item.price * item.quantity)}</strong>
            </div>
          ))}
          <div className="summary-line">
            <span>{t.subtotal}</span>
            <span>{price(subtotal)}</span>
          </div>
          <div className="summary-line">
            <span>{t.delivery}</span>
            <span>
              {delivery === null
                ? t.chooseCity
                : delivery === 0
                  ? t.free
                  : price(delivery)}
            </span>
          </div>
          <div className="summary-line summary-total">
            <span>{t.totalCod}</span>
            <span>{price(total)}</span>
          </div>
          <p className="muted">
            {t.deliveryNote}
          </p>
        </aside>
      </div>
    </main>
  );
}
