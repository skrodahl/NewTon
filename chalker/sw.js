/**
 * NewTon Chalker - Service Worker
 * Provides offline caching for PWA functionality
 */

const CACHE_NAME = 'chalker-v138';

// Files to cache for offline use
const CACHE_FILES = [
  './',
  './index.html',
  './lib/qrcode-generator.js',
  './js/db.js',
  './js/newton-integrity.js',
  './js/chalker.js',
  './js/jsQR.js',
  './js/qr-scanner.umd.min.js',
  './js/qr-scanner-worker.min.js',
  './qr-scanner-worker.min.js',
  './styles/chalker.css',
  './fonts/Inter-VariableFont_opsz,wght.ttf',
  './fonts/Insignia-Regular.otf',
  './images/icon-192.png',
  './images/icon-512.png',
  './manifest.json'
];

// Install event - cache all files
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('Caching app files');
        // Fetch every file fresh from the server ({cache: 'reload'}), never from the
        // browser's HTTP cache: a stale copy there would be stored as the new version
        // (v5.5.3 on a phone kept the old chalker.js and chalker.css this way)
        return cache.addAll(CACHE_FILES.map(url => new Request(url, { cache: 'reload' })))
          .catch((err) => {
            console.error('Failed to cache app files:', err);
          });
      })
      .then(() => {
        // Activate immediately without waiting
        return self.skipWaiting();
      })
  );
});

// Activate event - clean up old caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((cacheNames) => {
        return Promise.all(
          cacheNames
            // only the Chalker's own old caches: other apps on the same site keep theirs
            .filter((name) => name.startsWith('chalker-') && name !== CACHE_NAME)
            .map((name) => {
              console.log('Deleting old cache:', name);
              return caches.delete(name);
            })
        );
      })
      .then(() => {
        // Take control of all pages immediately
        return self.clients.claim();
      })
  );
});

// Fetch event - serve from cache, fall back to network
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request, { ignoreSearch: true })
      .then((cachedResponse) => {
        if (cachedResponse) {
          return cachedResponse;
        }
        return fetch(event.request);
      })
  );
});
