import './globals.css';
import { CartProvider } from '../components/CartProvider';
import Header from '../components/Header';
import { WHATSAPP_NUMBER } from '../lib/data';

export const metadata = {
  title: 'NOURA — Pyjamas & homewear au Maroc',
  description:
    'Pyjamas, peignoirs et ensembles pour femme. Paiement à la livraison partout au Maroc.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>
        <CartProvider>
          <Header />
          {children}
          <section className="trust">
            <div>
              <strong>Livraison partout au Maroc</strong>
              <span>Offerte dès 500 DH</span>
            </div>
            <div>
              <strong>Paiement à la livraison</strong>
              <span>Vous payez à la réception</span>
            </div>
            <div>
              <strong>Échange facile</strong>
              <span>En boutique ou par livraison</span>
            </div>
          </section>
          <footer className="footer">
            <div>
              <strong className="footer-brand">NOURA</strong>
              <p>Rêver · Porter · Se sentir belle</p>
              <p className="muted-light">
                Pyjamas et homewear pour femme, pensés à Casablanca.
              </p>
            </div>
            <div>
              <h3>Collections</h3>
              <a href={`${process.env.NEXT_PUBLIC_BASE_PATH || ''}/`}>Toute la boutique</a>
            </div>
            <div>
              <h3>Nous contacter</h3>
              <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noreferrer">
                Écrivez-nous sur WhatsApp
              </a>
            </div>
            <p className="copyright">
              © 2026 NOURA · Paiement à la livraison · Espèces ou carte en boutique
            </p>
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
        </CartProvider>
      </body>
    </html>
  );
}
