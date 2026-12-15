'use client';

// Demo admin: orders live in this browser's localStorage because GitHub Pages
// is static hosting. For a real client, connect Supabase (supabase/schema.sql)
// and protect this page with Supabase Auth.

import { useEffect, useState } from 'react';
import { formatPrice, products } from '../../lib/data';

export default function AdminPage() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    try {
      setOrders(JSON.parse(localStorage.getItem('noura-orders') || '[]'));
    } catch {
      setOrders([]);
    }
  }, []);

  return (
    <main className="container">
      <h1 className="page-title">Admin (démo)</h1>
      <p className="muted">
        {products.length} produits · {orders.length} commande(s) sur cet appareil
      </p>

      <h2 className="section-title">Commandes</h2>
      {orders.length === 0 ? (
        <p className="muted">Aucune commande pour le moment. Passez une commande test depuis la boutique.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Référence</th>
              <th>Client</th>
              <th>Ville</th>
              <th>Articles</th>
              <th>Total</th>
              <th>Statut</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id}>
                <td>{order.id}</td>
                <td>
                  {order.customer.name}
                  <br />
                  <span className="muted">{order.customer.phone}</span>
                </td>
                <td>{order.customer.city}</td>
                <td>
                  {order.items
                    .map((i) => `${i.name} (${i.size}) × ${i.quantity}`)
                    .join(', ')}
                </td>
                <td>{formatPrice(order.total)}</td>
                <td>{order.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </main>
  );
}
