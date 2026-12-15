'use client';

import { useMemo, useState } from 'react';
import ProductCard from '../components/ProductCard';
import { categories, products } from '../lib/data';
import { useLanguage, productTextAr } from '../lib/i18n';

export default function HomePage() {
  const [category, setCategory] = useState('tout');
  const [query, setQuery] = useState('');
  const { t, categoryName } = useLanguage();

  const visible = useMemo(
    () =>
      products.filter((p) => {
        const inCategory = category === 'tout' || p.category === category;
        const q = query.toLowerCase();
        const inSearch =
          p.name.toLowerCase().includes(q) ||
          (productTextAr[p.slug]?.[0] || '').includes(query);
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
        <h1>{t.shopTitle}</h1>
        <p>{t.piecesCod(products.length)}</p>
      </section>

      <input
        className="search"
        placeholder={t.searchPlaceholder}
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
            {categoryName(c)} <span>{countFor(c.id)}</span>
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <p className="muted" style={{ textAlign: 'center' }}>
          {t.noProducts}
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
