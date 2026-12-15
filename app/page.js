'use client';

import { useMemo, useState } from 'react';
import ProductCard from '../components/ProductCard';
import { categories, products } from '../lib/data';

export default function HomePage() {
  const [category, setCategory] = useState('tout');
  const [query, setQuery] = useState('');

  const visible = useMemo(
    () =>
      products.filter((p) => {
        const inCategory = category === 'tout' || p.category === category;
        const inSearch = p.name.toLowerCase().includes(query.toLowerCase());
        return inCategory && inSearch;
      }),
    [category, query]
  );

  const countFor = (id) =>
    id === 'tout'
      ? products.length
      : products.filter((p) => p.category === id).length;

  return (
    <main className="container">
      <section className="hero">
        <h1>Notre boutique</h1>
        <p>{products.length} pièces · paiement à la livraison</p>
      </section>

      <input
        className="search"
        placeholder="Rechercher un produit…"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <div className="pills">
        {categories.map((c) => (
          <button
            key={c.id}
            className={category === c.id ? 'pill-button active' : 'pill-button'}
            onClick={() => setCategory(c.id)}
          >
            {c.label} <span>{countFor(c.id)}</span>
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <p className="muted" style={{ textAlign: 'center' }}>
          Aucun produit trouvé.
        </p>
      ) : (
        <div className="grid">
          {visible.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      )}
    </main>
  );
}
