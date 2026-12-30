/* Nexus – Smart Blind Stick Service Worker
 * Strict safety policy:
 * - Only caches same-origin static shell assets.
 * - NEVER caches API requests, Supabase data, sensor readings, GPS, SOS alerts,
 *   camera frames, authentication tokens, or cross-origin requests.
 * - Navigation falls back to /offline.html when offline so cached data is never
 *   mistaken for live telemetry.
 */

const CACHE_PREFIX = 'nexus-pwa-';
const LEGACY_CACHE_PREFIXES = ['nexus-pwa-', 'nexus-'];
const CACHE_VERSION = '__NEXUS_CACHE_VERSION__';
const CACHE_NAME = `${CACHE_PREFIX}${CACHE_VERSION}`;

const APP_SHELL_ASSETS = [
  '/offline.html',
  '/manifest.webmanifest?v=3',
  '/favicon.ico?v=3',
  '/icons/nexus-logo.png?v=3',
  '/icons/icon-192x192.png?v=3',
  '/icons/icon-512x512.png?v=3',
  '/icons/apple-touch-icon.png?v=3',
];

const NEVER_CACHE_PATH_PATTERNS = [
  /^\/api(\/|$)/i,
  /^\/rest(\/|$)/i,
  /^\/auth(\/|$)/i,
  /^\/storage(\/|$)/i,
  /^\/realtime(\/|$)/i,
  /^\/functions(\/|$)/i,
  /^\/sw\.js$/i,
];

const STATIC_EXT_PATTERN = /\.(?:js|css|png|jpg|jpeg|webp|gif|svg|ico|woff2?|ttf)$/i;

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) =>
        Promise.allSettled(
          APP_SHELL_ASSETS.map((url) =>
            cache.add(new Request(url, { cache: 'reload' })).catch(() => undefined)
          )
        )
      )
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter(
              (key) =>
                LEGACY_CACHE_PREFIXES.some((prefix) => key.startsWith(prefix)) &&
                key !== CACHE_NAME
            )
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

function shouldBypassRequest(request, url) {
  // Never cache non-GET requests (POST/PUT/DELETE/PATCH telemetry & SOS alerts)
  if (request.method !== 'GET') return true;

  // Never cache cross-origin requests (Supabase, Roboflow, external APIs, etc.)
  if (url.origin !== self.location.origin) return true;

  // Never cache authenticated requests
  if (request.headers.has('authorization') || request.headers.has('apikey')) return true;

  // Never cache API, realtime, auth, storage, or the service worker itself
  if (NEVER_CACHE_PATH_PATTERNS.some((pattern) => pattern.test(url.pathname))) return true;

  // Never cache range requests (e.g. MP4 streaming)
  if (request.headers.has('range')) return true;

  // Skip large video files
  if (/\.mp4$/i.test(url.pathname)) return true;

  return false;
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  let url;
  try {
    url = new URL(request.url);
  } catch {
    return;
  }

  if (url.protocol !== 'http:' && url.protocol !== 'https:') return;
  if (shouldBypassRequest(request, url)) return;

  // 1. Navigation requests: network-first, falling back to offline.html
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request).catch(async () => {
        const cache = await caches.open(CACHE_NAME);
        const offlinePage = await cache.match('/offline.html');
        if (offlinePage) return offlinePage;
        return new Response('Offline — please reconnect to view live telemetry.', {
          status: 503,
          headers: { 'Content-Type': 'text/plain; charset=utf-8' },
        });
      })
    );
    return;
  }

  // 2. Manifest, offline page, favicon & brand icons: network-first with cache fallback
  // Ensures updated logos and manifests are always served immediately after deployment.
  if (
    url.pathname === '/manifest.webmanifest' ||
    url.pathname === '/offline.html' ||
    url.pathname === '/favicon.ico' ||
    url.pathname.startsWith('/icons/')
  ) {
    event.respondWith(
      fetch(request, { cache: 'no-cache' })
        .then((response) => {
          if (response && response.ok && response.status === 200 && response.type === 'basic') {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => caches.match(request))
    );
    return;
  }

  // 3. Same-origin static assets (JS, CSS, icons, images, fonts): stale-while-revalidate
  if (STATIC_EXT_PATTERN.test(url.pathname)) {
    event.respondWith(
      caches.match(request).then((cachedResponse) => {
        const networkFetch = fetch(request)
          .then((response) => {
            if (response && response.ok && response.status === 200 && response.type === 'basic') {
              const copy = response.clone();
              caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
            }
            return response;
          })
          .catch(() => cachedResponse);

        return cachedResponse || networkFetch;
      })
    );
  }
});
