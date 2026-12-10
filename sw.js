// Network first so updates arrive; cached copy lets the home-screen app open offline.
var C = 'ptlog-v2';
var FILES = ['./', 'index.html', 'manifest.json', 'icon-180.png', 'icon-512.png', 'icon-32.png'];
for (var i = 1; i <= 15; i++) FILES.push('img/' + String(i).padStart(2, '0') + '.jpg');
self.addEventListener('install', function (e) {
  self.skipWaiting();
  e.waitUntil(caches.open(C).then(function (c) { return c.addAll(FILES); }).catch(function () {}));
});
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(function (r) {
    if (r.ok) { var copy = r.clone(); caches.open(C).then(function (c) { c.put(e.request, copy); }); }
    return r;
  }).catch(function () {
    return caches.match(e.request, { ignoreSearch: true }).then(function (m) { return m || caches.match('index.html'); });
  }));
});
