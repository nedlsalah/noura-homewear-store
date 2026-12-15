'use client';

import { createContext, useContext, useEffect, useState } from 'react';

const LanguageContext = createContext(null);

export const translations = {
  fr: {
    announcement: 'Livraison partout au Maroc ✦ Paiement à la livraison ✦ Livraison gratuite dès 500 DH',
    cart: 'Panier',
    yourCart: 'Votre panier',
    emptyCart: 'Votre panier est vide.',
    size: 'Taille',
    remove: 'Retirer',
    subtotal: 'Sous-total',
    orderCod: 'Commander — paiement à la livraison',
    viewCart: 'Voir le panier',
    freeShippingMissing: (amount) => `Plus que ${amount} pour la livraison gratuite`,
    freeShippingUnlocked: 'Livraison gratuite débloquée',
    shopTitle: 'Notre boutique',
    piecesCod: (n) => `${n} pièces · paiement à la livraison`,
    searchPlaceholder: 'Rechercher un produit…',
    noProducts: 'Aucun produit trouvé.',
    isNew: 'Nouveau',
    outOfStock: 'Rupture de stock',
    home: 'Accueil',
    save: (amount) => `Économisez ${amount}`,
    codPill: 'Paiement à la livraison · aucun paiement en ligne',
    lowStock: (n) => `Plus que ${n} pièce(s) dans cette taille`,
    addToCart: 'Ajouter au panier',
    buyNow: 'Commander maintenant',
    orderWhatsapp: 'Commander sur WhatsApp',
    benefits: [
      'Livraison partout au Maroc en 24 à 72 h',
      'Emballage cadeau offert',
      'Échange facile en boutique ou par livraison',
      'Retrait et essayage en boutique (Casablanca)',
    ],
    description: 'Description',
    deliveryExchanges: 'Livraison et échanges',
    deliveryText:
      'Frais de livraison dès 15 DH selon la ville, offerte dès 500 DH d’achat. Vous payez à la réception de votre colis.',
    youMayLike: 'Vous aimerez aussi',
    seeShop: 'Voir la boutique',
    checkout: 'Passer la commande',
    finalize: 'Finaliser la commande',
    payOnReceipt: 'Vous payez à la réception de votre colis.',
    fullName: 'Nom complet *',
    phone: 'Téléphone *',
    city: 'Ville *',
    chooseCity: 'Choisissez votre ville',
    deliveryFee: (fee) => `livraison ${fee} DH`,
    address: 'Adresse *',
    note: 'Remarque (facultatif)',
    confirmOrder: 'Confirmer la commande',
    summary: 'Résumé',
    delivery: 'Livraison',
    free: 'Offerte',
    totalCod: 'Total à payer à la livraison',
    deliveryNote: 'Livraison à partir de 15 DH · offerte dès 500 DH.',
    thanks: 'Merci !',
    orderReceived: 'Votre commande est bien reçue. Nous vous appellerons pour la confirmer.',
    reference: 'Référence',
    continueShopping: 'Continuer mes achats',
    trust: [
      ['Livraison partout au Maroc', 'Offerte dès 500 DH'],
      ['Paiement à la livraison', 'Vous payez à la réception'],
      ['Échange facile', 'En boutique ou par livraison'],
    ],
    tagline: 'Rêver · Porter · Se sentir belle',
    footerBlurb: 'Pyjamas et homewear pour femme, pensés à Casablanca.',
    collections: 'Collections',
    allShop: 'Toute la boutique',
    contactUs: 'Nous contacter',
    whatsappUs: 'Écrivez-nous sur WhatsApp',
    copyright: '© 2026 NOURA · Paiement à la livraison · Espèces ou carte en boutique',
    whatsappMessage: (name, size, price) =>
      `Bonjour NOURA, je veux commander : ${name} — taille ${size} — ${price}`,
  },
  ar: {
    announcement: 'التوصيل لجميع مدن المغرب ✦ الدفع عند الاستلام ✦ التوصيل مجاني ابتداءً من 500 درهم',
    cart: 'السلة',
    yourCart: 'سلة التسوق',
    emptyCart: 'سلة التسوق فارغة.',
    size: 'المقاس',
    remove: 'حذف',
    subtotal: 'المجموع الفرعي',
    orderCod: 'اطلب الآن — الدفع عند الاستلام',
    viewCart: 'عرض السلة',
    freeShippingMissing: (amount) => `باقي ${amount} للتوصيل المجاني`,
    freeShippingUnlocked: 'التوصيل المجاني مفعّل',
    shopTitle: 'متجرنا',
    piecesCod: (n) => `${n} قطعة · الدفع عند الاستلام`,
    searchPlaceholder: 'ابحثي عن منتج…',
    noProducts: 'لا توجد منتجات مطابقة.',
    isNew: 'جديد',
    outOfStock: 'نفد المخزون',
    home: 'الرئيسية',
    save: (amount) => `وفّري ${amount}`,
    codPill: 'الدفع عند الاستلام · بدون دفع إلكتروني',
    lowStock: (n) => `بقيت ${n} قطعة فقط في هذا المقاس`,
    addToCart: 'أضيفي إلى السلة',
    buyNow: 'اطلبي الآن',
    orderWhatsapp: 'اطلبي عبر واتساب',
    benefits: [
      'التوصيل لجميع مدن المغرب خلال 24 إلى 72 ساعة',
      'تغليف هدايا مجاني',
      'تبديل سهل في المتجر أو عبر التوصيل',
      'الاستلام والتجربة في المتجر (الدار البيضاء)',
    ],
    description: 'الوصف',
    deliveryExchanges: 'التوصيل والتبديل',
    deliveryText:
      'رسوم التوصيل ابتداءً من 15 درهم حسب المدينة، ومجانية ابتداءً من 500 درهم. تدفعين عند استلام الطلب.',
    youMayLike: 'قد يعجبك أيضاً',
    seeShop: 'تصفحي المتجر',
    checkout: 'إتمام الطلب',
    finalize: 'إتمام الطلب',
    payOnReceipt: 'تدفعين عند استلام الطلب.',
    fullName: 'الاسم الكامل *',
    phone: 'رقم الهاتف *',
    city: 'المدينة *',
    chooseCity: 'اختاري مدينتك',
    deliveryFee: (fee) => `التوصيل ${fee} درهم`,
    address: 'العنوان *',
    note: 'ملاحظة (اختيارية)',
    confirmOrder: 'تأكيد الطلب',
    summary: 'ملخص الطلب',
    delivery: 'التوصيل',
    free: 'مجاني',
    totalCod: 'المجموع عند الاستلام',
    deliveryNote: 'التوصيل ابتداءً من 15 درهم · مجاني ابتداءً من 500 درهم.',
    thanks: 'شكراً لك!',
    orderReceived: 'توصلنا بطلبك. سنتصل بك لتأكيده.',
    reference: 'رقم الطلب',
    continueShopping: 'متابعة التسوق',
    trust: [
      ['التوصيل لجميع مدن المغرب', 'مجاني ابتداءً من 500 درهم'],
      ['الدفع عند الاستلام', 'تدفعين عند التوصل بالطلب'],
      ['تبديل سهل', 'في المتجر أو عبر التوصيل'],
    ],
    tagline: 'احلمي · البسي · اشعري بجمالك',
    footerBlurb: 'بيجامات وملابس منزلية نسائية، مصممة في الدار البيضاء.',
    collections: 'المجموعات',
    allShop: 'كل المتجر',
    contactUs: 'تواصلي معنا',
    whatsappUs: 'راسلينا عبر واتساب',
    copyright: '© 2026 NOURA · الدفع عند الاستلام · نقداً أو بالبطاقة في المتجر',
    whatsappMessage: (name, size, price) =>
      `مرحباً NOURA، أريد طلب: ${name} — المقاس ${size} — ${price}`,
  },
};

export const categoryLabelsAr = {
  tout: 'الكل',
  hiver: 'بيجامات الشتاء',
  ete: 'بيجامات الصيف',
  peignoirs: 'أرواب وفساتين منزلية',
  ensembles: 'أطقم',
};

export const cityNamesAr = {
  Casablanca: 'الدار البيضاء',
  Rabat: 'الرباط',
  Marrakech: 'مراكش',
  Agadir: 'أكادير',
  Tanger: 'طنجة',
  'Fès': 'فاس',
  'Meknès': 'مكناس',
  Oujda: 'وجدة',
  'Kénitra': 'القنيطرة',
  'Tétouan': 'تطوان',
  Mohammedia: 'المحمدية',
  'El Jadida': 'الجديدة',
  Safi: 'آسفي',
  'Béni Mellal': 'بني ملال',
  'Laâyoune': 'العيون',
  'Autre ville': 'مدينة أخرى',
};

export const productTextAr = {
  'pyjama-velours-sauge': ['بيجاما مخملية خضراء', 'مخمل ناعم ودافئ بقصّة مستقيمة وتشطيبات أنيقة، مثالية للأمسيات الباردة.'],
  'ensemble-robe-rose-poudre': ['طقم روب وردي فاتح', 'قميص نوم وروب متناسق بالوردي الفاتح مع دانتيل رقيق عند الياقة.'],
  'peignoir-coton-creme': ['روب قطني كريمي', 'روب طويل من قطن سميك مع حزام وجيوب، نعومة الفنادق في المنزل.'],
  'pyjama-coton-raye': ['بيجاما قطنية مخططة زرقاء', 'قطن خفيف يسمح بالتنفس، خطوط كلاسيكية وبنطلون مريح بحزام مطاطي.'],
  'robe-interieur-fleurie': ['فستان منزلي مزهر', 'فستان طويل انسيابي بنقوش زهرية، مثالي لصباحات هادئة.'],
  'pyjama-polaire-beige': ['بيجاما صوفية بيج', 'خامة دافئة فائقة النعومة، ياقة دائرية وأكمام طويلة لشتاء دافئ.'],
  'ensemble-short-lin': ['طقم شورت كتان طبيعي', 'بلوزة وشورت من الكتان المخلوط، خفيف ومنعش لليالي الصيف.'],
  'peignoir-satine-terracotta': ['روب ساتان طيني', 'ساتان انسيابي بلون طيني وأكمام كيمونو بقصّة أنيقة.'],
  'pyjama-chemise-blanche': ['بيجاما قميص أبيض', 'قميص بأزرار وبنطلون متناسق من قطن فاخر بروح الفنادق الراقية.'],
  'robe-nuit-dentelle-noire': ['قميص نوم دانتيل أسود', 'قميص نوم أسود بتشطيبات دانتيل وحمالات قابلة للتعديل.'],
  'pyjama-ourson-creme': ['بيجاما الدب الكريمية', 'خامة ناعمة كالدمى مع تطريز دب، المفضلة لأمسيات الاسترخاء.'],
  'ensemble-peignoir-pantalon': ['طقم روب وبنطلون', 'ثلاث قطع: بلوزة وبنطلون انسيابي وروب خفيف متناسق.'],
};

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState('fr');

  useEffect(() => {
    const saved = localStorage.getItem('noura-lang');
    if (saved === 'ar' || saved === 'fr') setLang(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem('noura-lang', lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  const t = translations[lang];
  const productName = (product) =>
    lang === 'ar' ? productTextAr[product.slug]?.[0] || product.name : product.name;
  const productDescription = (product) =>
    lang === 'ar' ? productTextAr[product.slug]?.[1] || product.description : product.description;
  const categoryName = (category) =>
    lang === 'ar' ? categoryLabelsAr[category.id] || category.label : category.label;
  const cityName = (name) => (lang === 'ar' ? cityNamesAr[name] || name : name);
  const price = (value) => (lang === 'ar' ? `${value} درهم` : `${value} DH`);

  return (
    <LanguageContext.Provider
      value={{ lang, setLang, t, productName, productDescription, categoryName, cityName, price }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export const useLanguage = () => useContext(LanguageContext);
