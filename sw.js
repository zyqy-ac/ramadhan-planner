// Ramadhan Planner offline cache (app shell only; data stays in localStorage)
const CACHE = "ramadhan-v1";
const SHELL = ["/", "/index.html", "/manifest.json"];
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)));
});
self.addEventListener("fetch", (e) => {
  e.respondWith(
    caches.match(e.request).then((r) => r || fetch(e.request).catch(() => new Response("")))
  );
});
