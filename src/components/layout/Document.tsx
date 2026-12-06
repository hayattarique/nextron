import type { Metadata, Viewport } from 'next';
import { Intro } from '@/components/layout/Intro';
import { MotionEffects } from '@/components/shared/MotionEffects';
import { servicePath, type Content } from '@/content';
import { InstallApp } from '@/components/layout/InstallApp';
import { businessId, mapsHref, siteConfig } from '@/lib/config';
import { appColor, manifestPath } from '@/lib/web-app';

/** What every page shares, per language: the app manifest and the iPhone home screen settings follow the language. */
export const documentMetadata = (t: Content): Metadata => ({
  metadataBase: new URL(siteConfig.url),
  manifest: manifestPath(t),
  // Opens full screen from the iPhone home screen, named like the app.
  appleWebApp: { capable: true, title: t.app.shortName, statusBarStyle: 'default' },
  // Lets Google show large image previews and full descriptions.
  robots: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  formatDetection: { email: false, address: false, telephone: false },
  // Proves ownership in Google Search Console and Bing Webmaster Tools. Set in .env; nothing is added until then.
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
    other: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION ? { 'msvalidate.01': process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION } : undefined,
  },
  // Where the business is: Yanbu, Al Madinah Province, Saudi Arabia. Read by Bing and some regional directories.
  other: { 'geo.region': 'SA-03', 'geo.placename': 'Yanbu' },
});

export const viewport: Viewport = {
  themeColor: appColor,
};

/** The page shell shared by both languages. */
export function Document({ t, fontClass, children }: { t: Content; fontClass: string; children: React.ReactNode }) {
  const { careers, email, emergency, phone, phone2 } = siteConfig.contact;
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        name: 'Nextron',
        alternateName: [siteConfig.name, 'نكسترون'],
        url: `${siteConfig.url}/`,
        inLanguage: ['en', 'ar'],
        publisher: { '@id': businessId },
      },
      {
        '@type': 'LocalBusiness',
        '@id': businessId,
        name: siteConfig.name,
        alternateName: ['Nextron', 'Nextron E&I', 'نكسترون للكهرباء والأجهزة الدقيقة'],
        description: t.meta.description,
        url: `${siteConfig.url}/`,
        logo: `${siteConfig.url}/icon-512.png`,
        image: `${siteConfig.url}/opengraph-image`,
        email,
        telephone: [phone, phone2].filter(Boolean),
        address: {
          '@type': 'PostalAddress',
          streetAddress: '7646 Ibn Nasr Street, Al Hawra District',
          addressLocality: 'Yanbu',
          addressRegion: 'Al Madinah Province',
          addressCountry: 'SA',
        },
        areaServed: [
          { '@type': 'City', name: 'Yanbu' },
          { '@type': 'Country', name: 'Saudi Arabia' },
        ],
        knowsLanguage: ['en', 'ar'],
        currenciesAccepted: 'SAR',
        hasMap: mapsHref,
        openingHours: 'Su-Th 08:00-20:00',
        contactPoint: [
          { '@type': 'ContactPoint', contactType: 'emergency', telephone: emergency || phone, hoursAvailable: 'Mo-Su 00:00-23:59' },
          ...(careers ? [{ '@type': 'ContactPoint', contactType: 'careers', email: careers }] : []),
        ],
        sameAs: Object.values(siteConfig.social).filter(Boolean),
        makesOffer: t.services.items.map((service) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: service.search.title, url: new URL(servicePath(t, service.id), siteConfig.url).href },
        })),
      },
    ],
  };

  return (
    <html lang={t.lang} dir={t.dir} className={fontClass} data-scroll-behavior="smooth" suppressHydrationWarning>
      <body>
        <Intro field={t.ui.field} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
        {children}
        <MotionEffects />
        <InstallApp t={t.app} />
      </body>
    </html>
  );
}
