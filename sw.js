const VERSION = "adviento-v5";
const ARCHIVOS = ["./", "index.html", "escenas.js", "manifest.webmanifest", "icono.svg", "icono-192.png", "icono-512.png", "apple-touch-icon.png", "fuentes/fraunces-latin-wght-normal.woff2", "fuentes/fraunces-latin-wght-italic.woff2", "fuentes/nunito-latin-400-normal.woff2", "fuentes/nunito-latin-600-normal.woff2", "fuentes/nunito-latin-800-normal.woff2"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(ARCHIVOS)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

// Red primero (para que los cambios lleguen), caché si no hay conexión.
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request).then(r => {
      const url = new URL(e.request.url);
      if (r.ok && (url.origin === location.origin || url.hostname.endsWith("cloudfront.net"))) {
        const copia = r.clone();
        caches.open(VERSION).then(c => c.put(e.request, copia));
      }
      return r;
    }).catch(() => caches.match(e.request).then(r => r || caches.match("index.html")))
  );
});
