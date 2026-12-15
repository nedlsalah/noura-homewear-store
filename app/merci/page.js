'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '../../lib/i18n';

export default function ThankYouPage() {
  const [order, setOrder] = useState(null);
  const { t, price } = useLanguage();

  useEffect(() => {
    try {
      setOrder(JSON.parse(localStorage.getItem('noura-last-order') || 'null'));
    } catch {
      setOrder(null);
    }
  }, []);

  return (
    <main className="container" style={{ textAlign: 'center' }}>
      <h1 className="page-title">{t.thanks}</h1>
      <p>{t.orderReceived}</p>
      {order && (
        <p className="muted">
          {t.reference} {order.id} · {t.totalCod} :{' '}
          <strong>{price(order.total)}</strong>
        </p>
      )}
      <Link href="/" className="button primary">
        {t.continueShopping}
      </Link>
    </main>
  );
}
