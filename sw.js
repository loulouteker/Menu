// Copie de l'app sur le téléphone pour l'ouverture sans réseau.
// Toujours la version en ligne d'abord ; ne touche jamais aux échanges avec Microsoft.
const VERSION = "menu-v1";
const FICHIERS = ["./", "index.html", "config.js", "manifest.webmanifest", "icon.png", "data/initial.json",
  "https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => Promise.allSettled(FICHIERS.map((f) => c.add(f)))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== VERSION).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  const autorise = url.origin === location.origin || url.hostname === "cdnjs.cloudflare.com";
  if (!autorise) return; // Microsoft, OneDrive, Graph : jamais interceptés
  if (url.origin === location.origin && url.search.includes("code=")) return; // retour de connexion
  e.respondWith(
    fetch(req).then((res) => {
      if (res.ok) { const copie = res.clone(); caches.open(VERSION).then((c) => c.put(req, copie)); }
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: true }).then((r) => r || caches.match("index.html")))
  );
});
