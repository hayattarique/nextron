import type { Metadata } from 'next';
import { siteConfig } from '@/lib/config';
import { ar } from './ar';
import { en, type Content } from './en';

export type { Content, Service } from './en';
export { ar, en };

export const servicePath = (t: Content, id: string) => `${t.home === '/' ? '' : t.home}/services/${id}`;

/**
 * The same page in each language, for search engines. The site serves Saudi Arabia, so each language is also
 * listed for Saudi Arabia (en-SA, ar-SA). English is the default for everyone else.
 */
export const languageLinks = (path: (t: Content) => string, absolute = (p: string) => p) => ({
  en: absolute(path(en)),
  'en-SA': absolute(path(en)),
  ar: absolute(path(ar)),
  'ar-SA': absolute(path(ar)),
  'x-default': absolute(path(en)),
});

/** Title, description and language links for one page. `path` maps a language to this page's address. */
export function pageMetadata(t: Content, path: (t: Content) => string, title: string, description: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path(t), languages: languageLinks(path) },
    openGraph: {
      title,
      description,
      url: path(t),
      siteName: siteConfig.name,
      images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: siteConfig.name }],
      type: 'website',
      locale: t.lang === 'ar' ? 'ar_SA' : 'en_US',
      alternateLocale: t.lang === 'ar' ? ['en_US'] : ['ar_SA'],
    },
    twitter: { card: 'summary_large_image', title, description },
  };
}
