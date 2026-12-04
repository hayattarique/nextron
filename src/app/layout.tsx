import type { Metadata, Viewport } from 'next';
import { Archivo } from 'next/font/google';
import './globals.css';
import { siteConfig } from '@/lib/config';

const archivo = Archivo({
  subsets: ['latin'],
  axes: ['wdth'],
  variable: '--font-archivo',
  display: 'swap',
});

const title = 'Nextron | Electrical & Instrumentation Services in Yanbu, Saudi Arabia';
const description =
  'Skilled E&I technicians, calibration, loop checking and maintenance for oil and gas, petrochemical and power plants. Based in Yanbu, with 24/7 emergency support.';

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title,
  description,
  alternates: { canonical: '/' },
  manifest: '/manifest.json',
  formatDetection: { email: false, address: false, telephone: false },
  openGraph: { title, description, url: '/', siteName: siteConfig.name, type: 'website', locale: 'en_US' },
  twitter: { card: 'summary_large_image', title, description },
};

export const viewport: Viewport = {
  themeColor: '#081121',
};

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: siteConfig.name,
  description,
  url: siteConfig.url,
  image: `${siteConfig.url}/opengraph-image`,
  email: siteConfig.contact.email,
  telephone: [siteConfig.contact.phone, siteConfig.contact.phone2].filter(Boolean),
  address: {
    '@type': 'PostalAddress',
    streetAddress: '7646 Ibn Nasr Street, Al Hawra District',
    addressLocality: 'Yanbu',
    addressCountry: 'SA',
  },
  openingHours: 'Su-Th 08:00-20:00',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={archivo.variable} data-scroll-behavior="smooth">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
        {children}
      </body>
    </html>
  );
}
