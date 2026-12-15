-- Planned database for the real-client version (Supabase / Postgres).
-- Run this in the Supabase SQL editor when moving beyond the static demo.

create table categories (
  id text primary key,
  label text not null,
  sort_order int default 0
);

create table products (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  category_id text references categories(id),
  price int not null,               -- MAD
  compare_at int,
  description text,
  image_url text,
  is_new boolean default false,
  active boolean default true,
  created_at timestamptz default now()
);

create table product_variants (
  id uuid primary key default gen_random_uuid(),
  product_id uuid references products(id) on delete cascade,
  size text not null,               -- S, M, L, XL, XXL
  stock int not null default 0,
  unique (product_id, size)
);

create table cities (
  id uuid primary key default gen_random_uuid(),
  name text unique not null,
  delivery_fee int not null         -- MAD
);

create table orders (
  id uuid primary key default gen_random_uuid(),
  reference text unique not null,
  customer_name text not null,
  phone text not null,
  city text not null,
  address text not null,
  note text,
  subtotal int not null,
  delivery_fee int not null,
  total int not null,
  status text not null default 'Nouvelle',  -- Nouvelle, Confirmée, Expédiée, Livrée, Annulée
  created_at timestamptz default now()
);

create table order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid references orders(id) on delete cascade,
  product_name text not null,
  size text not null,
  unit_price int not null,
  quantity int not null
);

-- Row Level Security sketch:
-- * public: read active products/variants/categories/cities, insert orders
-- * authenticated admin: full access
alter table products enable row level security;
alter table product_variants enable row level security;
alter table categories enable row level security;
alter table cities enable row level security;
alter table orders enable row level security;
alter table order_items enable row level security;

create policy "public read products" on products for select using (active);
create policy "public read variants" on product_variants for select using (true);
create policy "public read categories" on categories for select using (true);
create policy "public read cities" on cities for select using (true);
create policy "public create orders" on orders for insert with check (true);
create policy "public create order items" on order_items for insert with check (true);
