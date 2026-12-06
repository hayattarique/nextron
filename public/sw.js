/**
 * Nextron service worker: keeps the site usable on a weak or missing connection.
 * - Pages: always fresh from the network; the last copy of each visited page is kept for when the network is gone,
 *   and /offline is shown for pages never visited.
 * - Built files (/_next/static): named by content, so a kept copy is always right.
 * - Images: shown from the kept copy at once, refreshed in the background.
 * Change VERSION to drop everything kept by an older version.
 */
const VERSION = 'v1';
const PAGES = `nextron-pages-${VERSION}`;
const FILES = `nextron-files-${VERSION}`;
const IMAGES = `nextron-images-${VERSION}`;
const OFFLINE = '/offline';
const KEEP = [OFFLINE, '/icons/icon-192.png'];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(PAGES).then((cache) => cache.addAll(KEEP)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const current = [PAGES, FILES, IMAGES];
      for (const name of await caches.keys()) if (name.startsWith('nextron-') && !current.includes(name)) await caches.delete(name);
      if (self.registration.navigationPreload) await self.registration.navigationPreload.enable();
      await self.clients.claim();
    })(),
  );
});

/** Keeps a cache to its newest `max` entries. */
async function trim(name, max) {
  const cache = await caches.open(name);
  const keys = await cache.keys();
  for (const key of keys.slice(0, Math.max(0, keys.length - max))) await cache.delete(key);
}

async function page(event) {
  const cache = await caches.open(PAGES);
  try {
    const response = (await event.preloadResponse) || (await fetch(event.request));
    if (response.ok && response.type === 'basic') {
      event.waitUntil(cache.put(event.request, response.clone()).then(() => trim(PAGES, 30)));
    }
    return response;
  } catch {
    return (await cache.match(event.request, { ignoreSearch: true })) || (await cache.match(OFFLINE)) || Response.error();
  }
}

async function file(request) {
  const cache = await caches.open(FILES);
  const kept = await cache.match(request);
  if (kept) return kept;
  const response = await fetch(request);
  if (response.ok) cache.put(request, response.clone()).then(() => trim(FILES, 120));
  return response;
}

async function image(event) {
  const cache = await caches.open(IMAGES);
  const kept = await cache.match(event.request);
  const fresh = fetch(event.request)
    .then((response) => {
      if (response.ok) cache.put(event.request, response.clone()).then(() => trim(IMAGES, 60));
      return response;
    })
    .catch(() => kept);
  if (kept) {
    event.waitUntil(fresh);
    return kept;
  }
  return fresh;
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || request.headers.has('range')) return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === 'navigate') return event.respondWith(page(event));
  // Data for moving between pages inside the site: always live.
  if (request.headers.has('RSC') || url.searchParams.has('_rsc')) return;
  if (url.pathname.startsWith('/_next/static/')) return event.respondWith(file(request));
  if (request.destination === 'image') return event.respondWith(image(event));
});
