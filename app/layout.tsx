import type { Metadata } from 'next';
import { Fraunces, Inter } from 'next/font/google';
import './globals.css';

const display = Fraunces({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

const body = Inter({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'MANG ECI CAJON | Cajon Handmade Berkualitas',
  description: 'MANG ECI CAJON — cajon handmade dengan karakter suara kaya dan craftsmanship kayu premium. Pesan cajon berkualitas via WhatsApp.',
  keywords: ['mang eci cajon', 'cajon', 'cajon handmade', 'cajon indonesia', 'alat musik perkusi', 'cajon custom'],
  openGraph: {
    title: 'MANG ECI CAJON | Cajon Handmade Berkualitas',
    description: 'Cajon handmade dengan karakter suara kaya dan craftsmanship kayu premium.',
    siteName: 'MANG ECI CAJON',
    locale: 'id_ID',
    type: 'website',
  },
  robots: { index: true, follow: true },
  icons: {
    icon: '/favicon.svg',
    apple: '/favicon.svg',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}