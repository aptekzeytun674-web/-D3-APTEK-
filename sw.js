const CACHE_NAME = "d3-aptek-v3";
const ASSETS = ["./", "./index.html", "./style.css", "./app.js", "./manifest.json", "./icon.svg", "./medicines.json"];

function normalizedRequest(request) {
  const url = new URL(request.url);
  url.search = "";
  return new Request(url.href, { method: "GET" });
}

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await Promise.allSettled(ASSETS.map(asset => cache.add(asset)));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter(name => name.startsWith("d3-aptek-") && name !== CACHE_NAME).map(name => caches.delete(name)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin) return;

  const key = normalizedRequest(request);
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    try {
      // Network-first prevents stale catalog and frontend files after a deployment.
      const response = await fetch(request);
      if (response.ok && response.type !== "opaque") await cache.put(key, response.clone());
      return response;
    } catch (error) {
      const cached = await cache.match(key);
      if (cached) return cached;
      if (url.pathname.endsWith("/medicines.json")) {
        return new Response("[]", { status: 200, headers: { "Content-Type": "application/json; charset=utf-8" } });
      }
      if (request.mode === "navigate") return (await cache.match("./index.html")) || Response.error();
      return Response.error();
    }
  })());
});
