// Aprieto: funciona sin conexión. Cambia VERSION al publicar cambios.
const VERSION = "aprieto-v1";
const ARCHIVOS = [
  "./", "index.html", "imprimir.html", "css/app.css", "css/imprimir.css", "js/app.js", "js/imprimir.js",
  "data/cards.json", "manifest.webmanifest",
  "assets/logo.svg", "assets/favicon.svg", "assets/icon-192.png", "assets/icon-512.png",
  "assets/fonts/gloock-400.woff2", "assets/fonts/familjen-400.woff2", "assets/fonts/familjen-500.woff2", "assets/fonts/familjen-700.woff2",
];
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(ARCHIVOS)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== VERSION).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  // Primero la red para las cartas (por si hay nuevas), luego la caché. El resto, caché primero.
  const red = e.request.url.endsWith("cards.json");
  e.respondWith(
    red
      ? fetch(e.request).then((r) => { const copia = r.clone(); caches.open(VERSION).then((c) => c.put(e.request, copia)); return r; }).catch(() => caches.match(e.request))
      : caches.match(e.request, { ignoreSearch: true }).then((hit) => hit || fetch(e.request).then((r) => {
          if (r.ok) { const copia = r.clone(); caches.open(VERSION).then((c) => c.put(e.request, copia)); }
          return r;
        }))
  );
});
