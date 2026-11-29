/* MY WARDROBE V3.1 | offline-first installation and reliable fallback. */
'use strict';
const CACHE_NAME = 'my-wardrobe-v3-20261129-r2';
const APP_FILES = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/apple-touch-icon.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    // All the HTML, JavaScript, CSS and 103 pictures are inside index.html.
    // Install must fail rather than activate with an incomplete offline shell.
    await cache.addAll(APP_FILES.map(path => new Request(new URL(path, self.registration.scope), {cache: "reload"})));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key.startsWith('my-wardrobe-v3-') && key !== CACHE_NAME) {
        await caches.delete(key);
      }
    }
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // Other origins (e.g. external product links) must never be cached.
  if (url.origin !== self.location.origin) return;
  const scope = new URL(self.registration.scope);
  if (!url.pathname.startsWith(scope.pathname)) return;

  if (req.mode === 'navigate') {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);
      try {
        // Online users get current HTML; cache always provides the offline fallback.
        const fresh = await fetch(req);
        if (fresh.ok) {
          await cache.put('./index.html', fresh.clone());
          return fresh;
        }
        return (await cache.match('./index.html')) || fresh;
      } catch (_) {
        return (await cache.match('./index.html')) || Response.error();
      }
    })());
    return;
  }

  // Manifest and icons are cached; all other app resources are inline in HTML.
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const saved = await cache.match(req);
    if (saved) return saved;
    return fetch(req);
  })());
});
