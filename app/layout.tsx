import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import JsonLd, { orgJsonLd, websiteJsonLd } from '@/components/JsonLd';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://catchon-tv-iptv.com'),
  title: {
    default: 'CatchON TV IPTV | 57,000+ Channels in 4K',
    template: '%s | CatchON TV IPTV',
  },
  description:
    'Premium IPTV in the USA: 57,000+ live channels, 185,000+ movies, 49,000+ series in 4K and 8K. NFL, NBA, UFC PPV, Champions League, HBO, Showtime, Starz. Free 24-hour trial.',
  keywords: ['catchon tv iptv', 'catchon tv', 'catchon tv review', 'iptv usa', 'iptv 4k 8k usa', 'iptv free trial', 'catchon tv price'],
  alternates: {
    canonical: 'https://catchon-tv-iptv.com/',
    languages: { en: 'https://catchon-tv-iptv.com/' },
  },
  openGraph: {
    type: 'website',
    url: 'https://catchon-tv-iptv.com/',
    siteName: 'CatchON TV IPTV',
    title: 'CatchON TV IPTV | 57,000+ Channels in 4K',
    description: '57,000+ channels, 185,000+ movies, 49,000+ series in 4K and 8K. NFL, NBA, UFC PPV, Champions League. Free 24-hour trial.',
    images: [{ url: '/hero-catchon.jpg', width: 1600, height: 900, alt: 'Watch premium IPTV in 4K at home in the USA' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CatchON TV IPTV | 57,000+ Channels in 4K',
    description: '57,000+ channels, 185,000+ movies, 49,000+ series in 4K and 8K. Free 24-hour trial.',
    images: ['/hero-catchon.jpg'],
  },
  icons: { icon: [{ url: '/favicon.ico' }, { url: '/logo-catchon.svg', type: 'image/svg+xml' }], apple: '/logo-catchon.svg' },
  verification: {
    other: {
      'msvalidate.01': 'E37583D7AAC066138F23618DBD2D9E87',
      'google-site-verification': '_uErGAY1DAGA_vT9FhPULCVVH4ggBU5SaEtUuM18dnI',
    },
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <JsonLd data={[orgJsonLd(), websiteJsonLd()]} />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
