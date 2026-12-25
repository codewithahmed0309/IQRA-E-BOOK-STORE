/**
 * IQRA Free E-Library — Lightweight Offline Service Worker
 */
const CACHE_NAME = 'iqra-free-v9';
const CORE_ASSETS = [
  './',
  './index.html',
  './library.html',
  './book.html',
  './saved.html',
  './about.html',
  './css/tokens.css',
  './css/base.css',
  './css/pages.css',
  './css/love.css',
  './js/data/catalog.js',
  './js/utils/storage.js',
  './js/utils/ui.js',
  './js/utils/downloadGate.js',
  './js/utils/sheets.js',
  './js/config.js',
  './js/pages/home.js',
  './js/pages/library.js',
  './js/pages/book.js',
  './js/pages/saved.js',
  './js/pages/about.js',
  './images/icon.svg',
  './images/hero-library.jpg',
  './images/covers/khwaab.jpg',
  './images/covers/adhura-ishq.jpg',
  './images/covers/pichla-darwaza.jpg',
  './images/covers/cousin-love.png',
  './manifest.webmanifest'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => Promise.allSettled(CORE_ASSETS.map((a) => cache.add(a)))).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== location.origin) return;
  if (/\.pdf$/i.test(url.pathname)) return;

  // Network first, so site changes show at once; the saved copy is only for offline use
  event.respondWith(
    fetch(event.request, { cache: 'no-cache' }).then((res) => {
      if (res && res.status === 200) {
        const copy = res.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
      }
      return res;
    }).catch(() =>
      caches.match(event.request, { ignoreSearch: event.request.mode === 'navigate' })
        .then((cached) => cached || caches.match('./index.html'))
    )
  );
});