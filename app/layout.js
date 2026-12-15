import './globals.css';
import { CartProvider } from '../components/CartProvider';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { LanguageProvider } from '../lib/i18n';

export const metadata = {
  title: 'NOURA — Pyjamas & homewear au Maroc',
  description:
    'Pyjamas, peignoirs et ensembles pour femme. Paiement à la livraison partout au Maroc.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>
        <LanguageProvider>
          <CartProvider>
            <Header />
            {children}
            <Footer />
          </CartProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
