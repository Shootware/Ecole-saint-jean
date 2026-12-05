import type { Metadata, Viewport } from 'next';
import PageFx from '@/components/PageFx';
import './globals.css';

export const metadata: Metadata = {
  title: 'Collège Saint-Jean — Établissement scolaire',
  description: 'Collège Saint-Jean : excellence éducative, valeurs humaines, équipe passionnée. Inscrivez votre enfant dès maintenant.',
  metadataBase: new URL('https://college-saint-jean.fr'),
  openGraph: {
    title: 'Collège Saint-Jean',
    description: 'Excellence éducative, valeurs humaines, équipe passionnée.',
    type: 'website',
    locale: 'fr_FR',
    siteName: 'Collège Saint-Jean',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0f2a4a',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Syne:wght@500;600;700;800&family=DM+Sans:wght@400;500;600&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased">
        {children}
        <PageFx />
      </body>
    </html>
  );
}