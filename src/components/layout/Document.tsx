import type { Metadata, Viewport } from 'next';
import { Intro } from '@/components/layout/Intro';
import { MotionEffects } from '@/components/shared/MotionEffects';
import { servicePath, type Content } from '@/content';
import { businessId, mapsHref, siteConfig } from '@/lib/config';

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  manifest: '/manifest.json',
  // Lets Google show large image previews and full descriptions.
  robots: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  formatDetection: { email: false, address: false, telephone: false },
};

export const viewport: Viewport = {
  themeColor: '#0a1f47',
};

/** The page shell shared by both languages. */
export function Document({ t, fontClass, children }: { t: Content; fontClass: string; children: React.ReactNode }) {
  const { careers, email, emergency, phone, phone2 } = siteConfig.contact;
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebSite', name: 'Nextron', alternateName: siteConfig.name, url: `${siteConfig.url}/`, publisher: { '@id': businessId } },
      {
        '@type': 'LocalBusiness',
        '@id': businessId,
        name: siteConfig.name,
        alternateName: 'Nextron',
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
          addressCountry: 'SA',
        },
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
      </body>
    </html>
  );
}
