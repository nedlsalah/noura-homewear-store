'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { formatPrice } from '../../lib/data';

export default function ThankYouPage() {
  const [order, setOrder] = useState(null);

  useEffect(() => {
    try {
      setOrder(JSON.parse(localStorage.getItem('noura-last-order') || 'null'));
    } catch {
      setOrder(null);
    }
  }, []);

  return (
    <main className="container" style={{ textAlign: 'center' }}>
      <h1 className="page-title">Merci !</h1>
      <p>Votre commande est bien reçue. Nous vous appellerons pour la confirmer.</p>
      {order && (
        <p className="muted">
          Référence {order.id} · Total à payer à la livraison :{' '}
          <strong>{formatPrice(order.total)}</strong>
        </p>
      )}
      <Link href="/" className="button primary">
        Continuer mes achats
      </Link>
    </main>
  );
}
