// Demo catalogue. In production this data would come from Supabase
// (see supabase/schema.sql). Images: free Unsplash stock photos.

export const WHATSAPP_NUMBER = '212600000000'; // replace with the client's number
export const FREE_SHIPPING_FROM = 500;

export const categories = [
  { id: 'tout', label: 'Tout' },
  { id: 'hiver', label: "Pyjamas d'hiver" },
  { id: 'ete', label: "Pyjamas d'été" },
  { id: 'peignoirs', label: 'Peignoirs & robes' },
  { id: 'ensembles', label: 'Ensembles' },
];

const img = (id) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=80`;

export const products = [
  {
    slug: 'pyjama-velours-sauge',
    name: 'Pyjama Velours Sauge',
    category: 'hiver',
    price: 179,
    compareAt: 249,
    isNew: true,
    image: img('photo-1521572163474-6864f9cf17ab'),
    description:
      'Velours doux et chaud, coupe droite, finitions soignées. Le pyjama cocooning des soirées fraîches.',
    sizes: { S: 4, M: 8, L: 6, XL: 2, XXL: 0 },
  },
  {
    slug: 'ensemble-robe-rose-poudre',
    name: 'Ensemble Robe Rose Poudré',
    category: 'ensembles',
    price: 199,
    compareAt: 289,
    isNew: true,
    image: img('photo-1594633312681-425c7b97ccd1'),
    description:
      'Chemise de nuit et peignoir assorti en rose poudré, dentelle délicate au col.',
    sizes: { S: 3, M: 5, L: 5, XL: 1, XXL: 0 },
  },
  {
    slug: 'peignoir-coton-creme',
    name: 'Peignoir Coton Crème',
    category: 'peignoirs',
    price: 229,
    compareAt: null,
    isNew: true,
    image: img('photo-1445205170230-053b83016050'),
    description:
      'Peignoir long en coton épais, ceinture à nouer, poches plaquées. Douceur hôtel à la maison.',
    sizes: { S: 2, M: 4, L: 4, XL: 3, XXL: 2 },
  },
  {
    slug: 'pyjama-coton-raye',
    name: 'Pyjama Coton Rayé Bleu',
    category: 'ete',
    price: 129,
    compareAt: 169,
    isNew: false,
    image: img('photo-1576566588028-4147f3842f27'),
    description:
      'Coton léger respirant, rayures intemporelles, pantalon élastiqué confortable.',
    sizes: { S: 6, M: 9, L: 7, XL: 4, XXL: 2 },
  },
  {
    slug: 'robe-interieur-fleurie',
    name: 'Robe d’intérieur Fleurie',
    category: 'peignoirs',
    price: 149,
    compareAt: 199,
    isNew: true,
    image: img('photo-1572804013309-59a88b7e92f1'),
    description:
      'Robe longue fluide à motifs fleuris, parfaite pour les matinées tranquilles.',
    sizes: { S: 0, M: 6, L: 3, XL: 2, XXL: 1 },
  },
  {
    slug: 'pyjama-polaire-beige',
    name: 'Pyjama Polaire Beige',
    category: 'hiver',
    price: 159,
    compareAt: 219,
    isNew: false,
    image: img('photo-1620799140408-edc6dcb6d633'),
    description:
      'Polaire ultra douce, col rond, manches longues. Chaleur garantie tout l’hiver.',
    sizes: { S: 5, M: 5, L: 0, XL: 3, XXL: 2 },
  },
  {
    slug: 'ensemble-short-lin',
    name: 'Ensemble Short Lin Naturel',
    category: 'ete',
    price: 139,
    compareAt: null,
    isNew: true,
    image: img('photo-1523381210434-271e8be1f52b'),
    description:
      'Haut et short en lin mélangé, léger et frais pour les nuits d’été.',
    sizes: { S: 7, M: 8, L: 6, XL: 2, XXL: 0 },
  },
  {
    slug: 'peignoir-satine-terracotta',
    name: 'Peignoir Satiné Terracotta',
    category: 'peignoirs',
    price: 259,
    compareAt: 329,
    isNew: true,
    image: img('photo-1490481651871-ab68de25d43d'),
    description:
      'Satin fluide couleur terracotta, manches kimono, tombé élégant.',
    sizes: { S: 2, M: 3, L: 3, XL: 1, XXL: 0 },
  },
  {
    slug: 'pyjama-chemise-blanche',
    name: 'Pyjama Chemise Blanche',
    category: 'ensembles',
    price: 189,
    compareAt: 249,
    isNew: false,
    image: img('photo-1489987707025-afc232f7ea0f'),
    description:
      'Chemise boutonnée et pantalon assorti, coton premium, esprit hôtel de luxe.',
    sizes: { S: 4, M: 6, L: 6, XL: 3, XXL: 1 },
  },
  {
    slug: 'robe-nuit-dentelle-noire',
    name: 'Robe de Nuit Dentelle Noire',
    category: 'ete',
    price: 169,
    compareAt: 229,
    isNew: true,
    image: img('photo-1509631179647-0177331693ae'),
    description:
      'Nuisette noire à finitions dentelle, bretelles réglables, coupe flatteuse.',
    sizes: { S: 3, M: 4, L: 2, XL: 0, XXL: 0 },
  },
  {
    slug: 'pyjama-ourson-creme',
    name: 'Pyjama Ourson Crème',
    category: 'hiver',
    price: 119,
    compareAt: 179,
    isNew: false,
    image: img('photo-1515886657613-9f3515b0c78f'),
    description:
      'Matière peluche toute douce, motif ourson brodé, le préféré des soirées cocooning.',
    sizes: { S: 8, M: 10, L: 5, XL: 4, XXL: 3 },
  },
  {
    slug: 'ensemble-peignoir-pantalon',
    name: 'Ensemble Peignoir & Pantalon',
    category: 'ensembles',
    price: 219,
    compareAt: 299,
    isNew: true,
    image: img('photo-1539109136881-3be0616acf4b'),
    description:
      'Trois pièces : débardeur, pantalon fluide et peignoir léger assorti.',
    sizes: { S: 1, M: 4, L: 4, XL: 2, XXL: 1 },
  },
];

export const cities = [
  { name: 'Casablanca', fee: 20 },
  { name: 'Rabat', fee: 25 },
  { name: 'Marrakech', fee: 30 },
  { name: 'Agadir', fee: 35 },
  { name: 'Tanger', fee: 35 },
  { name: 'Fès', fee: 30 },
  { name: 'Meknès', fee: 30 },
  { name: 'Oujda', fee: 40 },
  { name: 'Kénitra', fee: 25 },
  { name: 'Tétouan', fee: 35 },
  { name: 'Mohammedia', fee: 20 },
  { name: 'El Jadida', fee: 30 },
  { name: 'Safi', fee: 35 },
  { name: 'Béni Mellal', fee: 35 },
  { name: 'Laâyoune', fee: 50 },
  { name: 'Autre ville', fee: 40 },
];

export const categoryLabel = (id) =>
  categories.find((c) => c.id === id)?.label || id;

export const availableSizes = (product) =>
  Object.entries(product.sizes)
    .filter(([, stock]) => stock > 0)
    .map(([size]) => size);

export const formatPrice = (value) => `${value} DH`;
