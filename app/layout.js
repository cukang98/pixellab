import './globals.css';
import { Inter, JetBrains_Mono, Instrument_Serif } from 'next/font/google';
import { ThemeProvider } from '@/components/theme-provider';
import { ToastHost } from '@/components/ui/toast';

const sans = Inter({ subsets: ['latin'], variable: '--font-geist', display: 'swap' });
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-geist-mono', display: 'swap' });
const serif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-serif',
  display: 'swap',
});

const SITE = 'https://pixellab.app';

export const metadata = {
  metadataBase: new URL(SITE),
  title: { default: 'PixelLab — A darkroom in your browser', template: '%s · PixelLab' },
  description:
    'Compress, convert, crop, filter, remove backgrounds and batch-process images entirely in your browser. No uploads. No tracking.',
  keywords: ['image compression', 'webp', 'avif', 'background removal', 'image converter', 'batch image'],
  openGraph: {
    title: 'PixelLab — A darkroom in your browser',
    description: 'Compress, convert, crop and batch-process images locally.',
    url: SITE,
    siteName: 'PixelLab',
    images: [{ url: '/api/og', width: 1200, height: 630 }],
    type: 'website',
  },
  twitter: { card: 'summary_large_image', title: 'PixelLab', images: ['/api/og'] },
  icons: { icon: '/favicon.svg' },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'PixelLab',
  applicationCategory: 'MultimediaApplication',
  operatingSystem: 'Web',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${sans.variable} ${mono.variable} ${serif.variable}`}
    >
      <body className="min-h-screen font-sans antialiased">
        <ThemeProvider>
          {children}
          <ToastHost />
        </ThemeProvider>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
