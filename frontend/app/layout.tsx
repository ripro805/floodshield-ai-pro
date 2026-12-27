import type { Metadata, Viewport } from 'next';
import { Providers } from '@/components/layout/Providers';
import SplashLoader from '@/components/layout/SplashLoader';
import './globals.css';
import 'leaflet/dist/leaflet.css';

export const metadata: Metadata = {
  title: 'FloodShieldAI Pro — Flood & Disease Early Warning Platform',
  description:
    'AI-powered flood and disease outbreak early warning platform for Bangladesh. Predicts floods and post-flood disease outbreaks 7–14 days in advance using 6 trained ML models and real Sentinel-1 satellite data.',
  icons: {
    icon: '/logo.png',
    apple: '/logo.png',
  },
  keywords: [
    'flood prediction',
    'disease outbreak',
    'early warning',
    'Bangladesh',
    'AI',
    'machine learning',
    'disaster management',
  ],
  authors: [{ name: 'FloodShieldAI Pro Team' }],
  openGraph: {
    title: 'FloodShieldAI Pro',
    description:
      'Life-saving AI for flood and disease early warning in Bangladesh',
    type: 'website',
    locale: 'en_US',
    images: ['/logo.png'],
  },
  robots: 'index, follow',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="theme-color" content="#060B14" />
        <meta name="description" content={metadata.description as string} />
        <link rel="icon" href="/logo.png" />
      </head>
      <body>
        <SplashLoader />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
