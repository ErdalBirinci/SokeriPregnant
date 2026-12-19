/* SokeriPregnant service worker: cache-first app shell, versioned cache. */
'use strict';

const VERSION = 'v1.1.0';
const CACHE_NAME = `sokeripregnant-${VERSION}`;
const APP_SHELL = [
  './',
  './index.html',
  './styles.css',
  './manifest.json',
  './js/i18n-es.js',
  './js/i18n-fr.js',
  './js/i18n-de.js',
  './js/i18n-ar.js',
  './js/i18n.js',
  './js/core.js',
  './js/csv-core.js',
  './js/storage.js',
  './js/csv.js',
  './js/charts.js',
  './js/app.js',
  './tests.html',
  './js/csv-fixtures.js',
  './js/tests.js',
  './icons/icon.svg',
  './icons/icon-maskable.svg',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-192.png',
  './icons/icon-maskable-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys
          .filter((key) => key.startsWith('sokeripregnant-') && key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    caches.match(request, { ignoreSearch: true }).then((cached) => {
      if (cached) return cached;

      if (request.mode === 'navigate') {
        return caches.match('./index.html').then((index) => index || caches.match('./'));
      }

      // Only a cache miss reaches the network. The app itself makes no network requests.
      return fetch(request).then((response) => {
        if (response && response.ok && response.type === 'basic') {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, copy)).catch(() => {});
        }
        return response;
      }).catch(() => new Response('Offline', { status: 503, statusText: 'Offline' }));
    })
  );
});
