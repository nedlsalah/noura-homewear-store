'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useCart } from '../../components/CartProvider';
import { FREE_SHIPPING_FROM, cities, formatPrice } from '../../lib/data';

export default function CheckoutPage() {
  const router = useRouter();
  const { items, subtotal, clearCart } = useCart();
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
        <h1 className="page-title">Finaliser la commande</h1>
        <p className="muted">Votre panier est vide.</p>
        <Link href="/" className="button primary">Voir la boutique</Link>
      </main>
    );
  }

  return (
    <main className="container">
      <h1 className="page-title">Finaliser la commande</h1>
      <p className="muted">Vous payez à la réception de votre colis.</p>

      <div className="checkout-layout">
        <form className="card" onSubmit={submit}>
          <label className="field">
            Nom complet *
            <input required value={form.name} onChange={update('name')} />
          </label>
          <label className="field">
            Téléphone *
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
            Ville *
            <select required value={form.city} onChange={update('city')}>
              <option value="">Choisissez votre ville</option>
              {cities.map((city) => (
                <option key={city.name} value={city.name}>
                  {city.name} — livraison {city.fee} DH
                </option>
              ))}
            </select>
          </label>
          <label className="field">
            Adresse *
            <input required value={form.address} onChange={update('address')} />
          </label>
          <label className="field">
            Remarque (facultatif)
            <textarea rows="3" value={form.note} onChange={update('note')} />
          </label>
          <button className="button primary full" type="submit">
            Confirmer la commande
          </button>
        </form>

        <aside className="card">
          <h2>Résumé</h2>
          {items.map((item) => (
            <div className="summary-line" key={item.key}>
              <span>
                {item.name} · {item.size} × {item.quantity}
              </span>
              <strong>{formatPrice(item.price * item.quantity)}</strong>
            </div>
          ))}
          <div className="summary-line">
            <span>Sous-total</span>
            <span>{formatPrice(subtotal)}</span>
          </div>
          <div className="summary-line">
            <span>Livraison</span>
            <span>
              {delivery === null
                ? 'Choisissez votre ville'
                : delivery === 0
                  ? 'Offerte'
                  : formatPrice(delivery)}
            </span>
          </div>
          <div className="summary-line summary-total">
            <span>Total à payer à la livraison</span>
            <span>{formatPrice(total)}</span>
          </div>
          <p className="muted">
            Livraison à partir de 15 DH · offerte dès {FREE_SHIPPING_FROM} DH.
          </p>
        </aside>
      </div>
    </main>
  );
}
