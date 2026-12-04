import type { MetadataRoute } from 'next';
import { ar, en, servicePath, type Content } from '@/content';
import { siteConfig } from '@/lib/config';

export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string) => new URL(path, siteConfig.url).href;
  const pages: ((t: Content) => string)[] = [
    (t) => t.home,
    ...en.services.items.map(({ id }) => (t: Content) => servicePath(t, id)),
  ];

  return pages.flatMap((path) =>
    [en, ar].map((t) => ({
      url: url(path(t)),
      alternates: { languages: { en: url(path(en)), ar: url(path(ar)), 'x-default': url(path(en)) } },
    })),
  );
}
