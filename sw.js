// SPDX-License-Identifier: GPL-3.0-or-later
// Copyright (C) 2026 Francisco Ruiz

// Bump this whenever any file changes, so installed copies pick up the update.
const CACHE_NAME = 'simple-dice-v1.16';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icons/icon.svg',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png'
];

// Pre-cache the app shell on install. cache: 'reload' bypasses the browser's
// HTTP cache, so a new version never gets stored with stale files.
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(ASSETS.map((url) => new Request(url, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

// Clean up old caches on activation
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key.startsWith('simple-dice-') && key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    ).then(() => self.clients.claim())
  );
});

// Cache first, refreshed from the network in the background
// (stale-while-revalidate). Offline page loads fall back to index.html.
self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  if (new URL(req.url).origin !== self.location.origin) return;

  const isPage = req.mode === 'navigate';

  event.respondWith(
    caches.match(req, { ignoreSearch: isPage }).then((cached) => {
      const network = fetch(req)
        .then((response) => {
          if (response && response.status === 200 && response.type === 'basic') {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
          }
          return response;
        });

      if (cached) {
        // Keep the worker alive until the background refresh finishes
        event.waitUntil(network.catch(() => {}));
        return cached;
      }
      return network.catch(() =>
        isPage ? caches.match('./index.html') : Response.error()
      );
    })
  );
});
