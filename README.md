# NOURA — Maison de nuit (reference store)

A fictional-client reference project: a Moroccan cash-on-delivery homewear
store built with **React / Next.js**, inspired by the structure of local
catalogue shops (homepage = catalogue, cart drawer, one-page COD checkout,
per-city delivery fees, WhatsApp ordering). See `BRIEF.md` for the client brief.

**Live demo:** https://nedlsalah.github.io/noura-homewear-store/

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Free hosting (GitHub Pages)

The site is a static export (`output: 'export'` in `next.config.mjs`).
Every push to `main` runs `.github/workflows/deploy.yml`, which builds the
site with the correct `basePath` and publishes it to GitHub Pages — free.

One-time setup if Pages is not enabled yet:
repo **Settings → Pages → Source: GitHub Actions**.

## Project map

| Path | What it is |
| --- | --- |
| `app/page.js` | Catalogue homepage: search + category pills + product grid |
| `app/produit/[slug]/page.js` | Product page (static-generated per product) |
| `app/panier/page.js` | Cart page |
| `app/commande/page.js` | One-page COD checkout, delivery fee per city |
| `app/merci/page.js` | Order confirmation |
| `app/admin/page.js` | Demo admin (orders from localStorage) |
| `components/CartProvider.js` | Cart state + localStorage persistence |
| `components/Header.js` | Header + slide-in cart drawer |
| `lib/data.js` | Demo products, categories, cities, WhatsApp number |
| `supabase/schema.sql` | Planned database for the real-client version |

## Demo limitations

GitHub Pages is static hosting, so there is no server/database yet:
products live in `lib/data.js`, and orders are saved in the visitor's
browser (`localStorage`) and shown in `/admin/` on the same device.

## Going real with Supabase

1. Create a free Supabase project and run `supabase/schema.sql`.
2. Move products/cities into tables; fetch them at build time (still static)
   or client-side.
3. Insert checkout orders into the `orders` table instead of localStorage.
4. Protect `/admin` with Supabase Auth.
5. Replace `WHATSAPP_NUMBER` in `lib/data.js` with the client's number.

Product photos are free Unsplash stock images — replace with the client's
own photography before launch.
