/* Service worker del portafolio.
   - Páginas: red primero (siempre ves lo último) y copia local si no hay internet.
   - Archivos propios (css, js, imágenes, PDFs): caché primero y se actualizan en segundo plano.
   Al cambiar css o js: sube V aquí y el ?v= de index.html con el mismo número.
   Así una página nueva nunca se mezcla con un diseño viejo guardado. */
var V = '5';
var VERSION = 'v' + V;
var CACHE = 'oscarpab-' + VERSION;
var SHELL = [
  './',
  'index.html',
  'css/styles.css?v=' + V,
  'js/app.js?v=' + V,
  'js/space.js?v=' + V,
  'js/qr.js?v=' + V,
  'manifest.webmanifest',
  'favicon.ico',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/apple-touch-icon.png'
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (c) { return c.addAll(SHELL.map(function (u) { return new Request(u, { cache: 'reload' }); })); }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k.indexOf('oscarpab-') === 0 && k !== CACHE; })
        .map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (event) {
  var req = event.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // imágenes y enlaces externos van directo a la red

  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req, { cache: 'no-cache' }).then(function (res) {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put(req, copy); });
        return res;
      }).catch(function () {
        return caches.match(req).then(function (hit) { return hit || caches.match('index.html'); });
      })
    );
    return;
  }

  event.respondWith(
    caches.match(req).then(function (hit) {
      var net = fetch(req).then(function (res) {
        if (res && res.ok) {
          var copy = res.clone();
          caches.open(CACHE).then(function (c) { c.put(req, copy); });
        }
        return res;
      }).catch(function () { return hit; });
      return hit || net;
    })
  );
});
