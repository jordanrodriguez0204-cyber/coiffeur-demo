import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Studio Nuance — Coiffure Genève',
  description: 'Salon de coiffure haut de gamme à Genève. Coupes, colorations, soins. Sur rendez-vous au +41 22 456 78 90.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body className="bg-[#0f0f0f] text-white">{children}</body>
    </html>
  );
}
