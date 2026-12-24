// Guarda la app para usarla sin internet. Los datos de pacientes y la biblioteca NUNCA pasan por acá: quedan en el celular (IndexedDB).
const CACHE = "mtc-v14";
const ARCHIVOS = ["./", "index.html", "manifest.json", "puntos.json", "guia.json", "puntos_ref.json", "icon-192.png", "icon-512.png", "apple-touch-icon.png", "3d/three.module.min.js", "3d/OrbitControls.js", "3d/piel.glb", "3d/puntos3d.json", "patrones.json", "protocolos.json", "auriculo.json", "craneo.json", "tecnica.json"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARCHIVOS.map(a => new Request(a, { cache: "reload" }))))); self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request, { cache: "no-cache" }).then(r => { const c = r.clone(); caches.open(CACHE).then(k => k.put(e.request, c)); return r; }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
