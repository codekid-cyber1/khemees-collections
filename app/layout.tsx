import type { Metadata } from 'next';
import { Cormorant_Garamond, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['500', '600'],
  variable: '--font-cormorant',
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-plus-jakarta',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Khemees Collections | Modest Fashion for All — Ilorin, Nigeria',
  description:
    'Shop Abayas, Jalabs, Hijabs, Khimars, and Scarfs at Khemees Collections. Visit Shop 34, Hassanat Hospital Shopping Complex, Taiwo Oke, Ilorin or order directly via WhatsApp.',
  openGraph: {
    title: 'Khemees Collections | Modest Fashion for All',
    description:
      'Modest fashion storefront based in Ilorin, Nigeria. Trusted by 10k+ satisfied clients. Order Abayas, Jalabs, Hijabs & Khimars via WhatsApp.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Khemees Collections | Modest Fashion for All',
    description:
      'Modest fashion storefront based in Ilorin, Nigeria. Order Abayas, Jalabs, Hijabs, Khimars & Islamic items via WhatsApp.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${plusJakarta.variable}`}
    >
      <body
        className="min-h-screen bg-white text-[#1E1E1E] antialiased selection:bg-[#F5E6E4] selection:text-[#1E1E1E]"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
