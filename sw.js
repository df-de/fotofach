const version='fotofach-1'
self.oninstall=e=>e.waitUntil(caches.open(version).then(c=>c.addAll(['./','index.html','icons.js','zip.js','192.png','512.png','manifest.webmanifest'])))
self.onfetch=e=>e.respondWith(caches.open(version).then(async c=>await c.match(e.request)||fetch(e.request)))
