'use client';

import Link from 'next/link';
import { useLanguage } from '../lib/i18n';
import { WHATSAPP_NUMBER } from '../lib/data';

export default function Footer() {
  const { t } = useLanguage();
  return (
    <>
      <section className="trust">
        {t.trust.map(([title, subtitle]) => (
          <div key={title}>
            <strong>{title}</strong>
            <span>{subtitle}</span>
          </div>
        ))}
      </section>
      <footer className="footer">
        <div>
          <strong className="footer-brand">NOURA</strong>
          <p>{t.tagline}</p>
          <p className="muted-light">{t.footerBlurb}</p>
        </div>
        <div>
          <h3>{t.collections}</h3>
          <Link href="/">{t.allShop}</Link>
        </div>
        <div>
          <h3>{t.contactUs}</h3>
          <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noreferrer">
            {t.whatsappUs}
          </a>
        </div>
        <p className="copyright">{t.copyright}</p>
      </footer>
      <a
        className="whatsapp-float"
        href={`https://wa.me/${WHATSAPP_NUMBER}`}
        target="_blank"
        rel="noreferrer"
        aria-label="WhatsApp"
      >
        WA
      </a>
    </>
  );
}
