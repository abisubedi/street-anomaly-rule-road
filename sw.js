// Rule Road offline support. Bump VERSION when cached files other than index.html change.
const VERSION = "rule-road-v70";
const CORE = ["/", "/manifest.webmanifest", "/favicon.ico", "/favicon.svg", "/icons/favicon-32.png", "/icons/favicon-48.png", "/icons/icon-192.png", "/icons/icon-512.png", "/icons/apple-touch-icon.png", "/img/hero.webp", "/fonts/fredoka.ttf",
  ...["cat", "dog", "panda", "fox", "frog", "robot", "monkey", "rabbit"].map(n => `/img/travelers/${n}.webp`),
  ...Array.from({ length: 15 }, (_, i) => [`/img/towns/${i + 1}.webp`, `/img/stamps/${i + 1}.webp`]).flat(),
  ...["win", "try-again", "not-quite", "new-rule"].map(n => `/img/moments/${n}.webp`),
  ...["hat", "glasses", "mustache", "crown", "food", "balloon", "phone", "bone", "watch", "scarf", "umbrella", "flower", "guitar", "book", "ball", "teddy", "badge", "bag", "coat",
    "cactus", "dog-toy", "mug", "unicorn", "stamp-plain", "stamp-neon", "stamp-gold", "stamp-rainbow"].map(n => `/img/icons/${n}.webp`)];

self.addEventListener("install", e => e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys()
  .then(keys => Promise.all(keys.filter(k => k.startsWith("rule-road-") && k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())));

self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return;
  // Network first, so players get updates. Use the saved copy when offline.
  e.respondWith(fetch(e.request).then(res => {
    if (res.ok && !res.redirected) {
      const copy = res.clone();
      e.waitUntil(caches.open(VERSION).then(c => c.put(url.pathname === "/" ? "/" : e.request, copy)));
    }
    return res;
  }).catch(async () => (await caches.match(e.request, { ignoreSearch: true })) || (e.request.mode === "navigate" ? caches.match("/") : Response.error())));
});
