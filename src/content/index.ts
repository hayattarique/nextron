import type { Metadata } from 'next';
import { siteConfig } from '@/lib/config';
import { ar } from './ar';
import { en, type Content } from './en';

export type { Content, Service } from './en';
export { ar, en };

export const servicePath = (t: Content, id: string) => `${t.home === '/' ? '' : t.home}/services/${id}`;

/** Title, description and language links for one page. `path` maps a language to this page's address. */
export function pageMetadata(t: Content, path: (t: Content) => string, title: string, description: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path(t), languages: { en: path(en), ar: path(ar), 'x-default': path(en) } },
    openGraph: {
      title,
      description,
      url: path(t),
      siteName: siteConfig.name,
      images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: siteConfig.name }],
      type: 'website',
      locale: t.lang === 'ar' ? 'ar_SA' : 'en_US',
    },
    twitter: { card: 'summary_large_image', title, description },
  };
}
