// Rule Road offline support. Bump VERSION when cached files other than index.html change.
const VERSION = "rule-road-v72";
// Number of towns. New town pictures are saved for offline play up to this number; any not made yet are skipped.
const TOWN_COUNT = 20;
const CORE = ["/", "/manifest.webmanifest", "/favicon.ico", "/favicon.svg", "/icons/favicon-32.png", "/icons/favicon-48.png", "/icons/icon-192.png", "/icons/icon-512.png", "/icons/apple-touch-icon.png", "/img/hero.webp", "/fonts/fredoka.ttf",
  ...["cat", "dog", "panda", "fox", "frog", "robot", "monkey", "rabbit"].map(n => `/img/travelers/${n}.webp`),
  ...Array.from({ length: TOWN_COUNT }, (_, i) => [`/img/towns/${i + 1}.webp`, `/img/stamps/${i + 1}.webp`]).flat(),
  ...["win", "try-again", "not-quite", "new-rule"].map(n => `/img/moments/${n}.webp`),
  ...["hat", "glasses", "mustache", "crown", "food", "balloon", "phone", "bone", "watch", "scarf", "umbrella", "flower", "guitar", "book", "ball", "teddy", "badge", "bag", "coat",
    "cactus", "dog-toy", "mug", "unicorn", "stamp-plain", "stamp-neon", "stamp-gold", "stamp-rainbow"].map(n => `/img/icons/${n}.webp`)];

// Save each file on its own, and only real pictures for picture names: a missing picture comes back as the home page.
const keep = (u,res) => res.ok && (!/\.(webp|png)$/.test(u) || (res.headers.get("content-type") || "").startsWith("image/"));
self.addEventListener("install", e => e.waitUntil(caches.open(VERSION).then(c => Promise.all(CORE.map(u => fetch(u).then(res => keep(u,res) && c.put(u,res)).catch(() => {}))))
  .then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys()
  .then(keys => Promise.all(keys.filter(k => k.startsWith("rule-road-") && k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())));

self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return;
  // Network first, so players get updates. Use the saved copy when offline.
  e.respondWith(fetch(e.request).then(res => {
    if (keep(url.pathname,res) && !res.redirected) {
      const copy = res.clone();
      e.waitUntil(caches.open(VERSION).then(c => c.put(url.pathname === "/" ? "/" : e.request, copy)));
    }
    return res;
  }).catch(async () => (await caches.match(e.request, { ignoreSearch: true })) || (e.request.mode === "navigate" ? caches.match("/") : Response.error())));
});
