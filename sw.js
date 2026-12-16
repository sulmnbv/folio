/* Folio service worker: offline app shell, generated at build. Tweet lookups always go to the network. */
const CACHE = 'folio-024b156ea7';
const ASSETS = ["./","./assets/amiri-400-MWlQJRpp.woff","./assets/amiri-700-CXxM1Goa.woff","./assets/fraunces-CQ-UAK8F.woff2","./assets/fraunces-italic-C1Xr_s8E.woff2","./assets/index-BxpUU3dI.js","./assets/lexend-BUr6tp1s.woff2","./assets/style-DD3YpmYV.css","./assets/tajawal-400-D7jqLi2K.woff","./assets/tajawal-500-CLa3X2kE.woff","./assets/tajawal-700-BgS9yxen.woff","./icons/apple-touch-icon.png","./icons/icon-192.png","./icons/icon-512.png","./icons/mark.svg","./icons/maskable-192.png","./icons/maskable-512.png","./index.html","./manifest.webmanifest"];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('folio-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  const req = e.request; if (req.method !== 'GET') return;
  const url = new URL(req.url); if (url.origin !== location.origin) return;
  if (req.mode === 'navigate') {
    e.respondWith(caches.match('./index.html', { ignoreSearch: true }).then((hit) => {
      const net = fetch(req).then((res) => { if (res.ok) caches.open(CACHE).then((c) => c.put('./index.html', res.clone())); return res; }).catch(() => hit);
      return hit || net;
    }));
    return;
  }
  e.respondWith(caches.match(req, { ignoreSearch: true }).then((hit) => hit || fetch(req).then((res) => { if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); } return res; })));
});
