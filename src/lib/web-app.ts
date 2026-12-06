import type { MetadataRoute } from 'next';
import type { Content } from '@/content';

/** The site's navy: the app's splash screen and the phone's status bar. */
export const appColor = '#0a1f47';

/** Where each language's app manifest is served. */
export const manifestPath = (t: Content) => `${t.home === '/' ? '' : t.home}/app.webmanifest`;

/**
 * What a phone or computer needs to install the site as an app. Both languages are the same app (same id), so it is
 * installed once; each opens on its own home page.
 */
export function webManifest(t: Content): MetadataRoute.Manifest {
  const home = t.home;
  const at = (id: string) => `${home === '/' ? '' : home}/#${id}`;
  const label = (id: string) => t.nav.find((item) => item.id === id)?.label ?? id;
  const shortcut = [{ src: '/icons/shortcut-96.png', sizes: '96x96', type: 'image/png' }];

  return {
    id: '/',
    name: t.app.name,
    short_name: t.app.shortName,
    description: t.meta.description,
    lang: t.lang,
    dir: t.dir as 'ltr' | 'rtl',
    start_url: home,
    scope: '/',
    display: 'standalone',
    orientation: 'any',
    background_color: appColor,
    theme_color: appColor,
    categories: ['business', 'utilities'],
    icons: [
      { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: '/icons/maskable-192.png', sizes: '192x192', type: 'image/png', purpose: 'maskable' },
      { src: '/icons/maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
    shortcuts: [
      { name: label('services'), url: at('services'), icons: shortcut },
      { name: label('contact'), url: at('contact'), icons: shortcut },
    ],
    screenshots: [
      { src: `/screenshots/${t.lang}-phone.webp`, sizes: '1080x1920', type: 'image/webp', form_factor: 'narrow', label: t.app.name },
      { src: `/screenshots/${t.lang}-wide.webp`, sizes: '1920x1080', type: 'image/webp', form_factor: 'wide', label: t.app.name },
    ],
  };
}

/** Serves a manifest as a static file, built once. */
export function manifestResponse(t: Content) {
  return new Response(JSON.stringify(webManifest(t)), {
    headers: { 'Content-Type': 'application/manifest+json; charset=utf-8' },
  });
}
