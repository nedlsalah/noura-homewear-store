# Client brief (fictional reference project)

## Client X
**NOURA — Maison de nuit**, a fictional Moroccan women's homewear label selling
pyjamas, robes and lounge sets online and from a small boutique in Casablanca.

## Goal
A fast, mobile-first catalogue store inspired by the structure of Moroccan
cash-on-delivery shops: the homepage IS the catalogue, no heavy marketing pages.

## Brand
- Colours: sage `#5F7161`, cream `#FAF6EF`, clay `#C17C5B`, ink `#26302A`
- Logo: crescent moon in a sage circle (`public/logo.svg`)
- Tone: soft, feminine, French-first with Arabic touches

## Requirements
- Product grid with search + category pills and counts
- Product page: gallery, sizes with per-size stock, low-stock warning
- Add to cart drawer with free-shipping progress (free from 500 DH)
- Buy now + order on WhatsApp (prefilled message)
- One-page guest checkout, cash on delivery only
- Delivery fee per city, live total
- Order confirmation page + demo admin (orders saved in localStorage)
- Free hosting on GitHub Pages (static export + GitHub Actions)

## Out of scope (later, with Supabase)
- Real database, shared admin, accounts, card payment, promo codes
- See `supabase/schema.sql` for the planned tables
