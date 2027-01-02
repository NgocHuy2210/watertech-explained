/**
 * WaterTech Explained — Lightweight Network-First PWA Service Worker
 * - Ensures zero stale-cache issues: always fetches fresh network HTML/JS/CSS when online.
 * - Caches visited same-origin static assets as offline fallback so installed Android/iOS
 *   PWAs launch fast and reliably in field/plant environments.
 */
const CACHE_NAME = "watertech-pwa-v137";
const PRESERVED_CACHES = new Set([CACHE_NAME, "watertech-tinyasr-v1", "watertech-vision-v1"]);
const PRECACHE = [
  "/",
  "/manifest.webmanifest",
  "/assets/favicon.svg",
  "/assets/icon-192.png",
  "/assets/icon-512.png",
  "/assets/site_shell.css?v=5",
  "/assets/site_shell.js?v=6",
  "/assets/public_kb.json",
  "/assets/kb_semantic_router.js?v=7",
  "/assets/models/wt_kb_router.json?v=6",
  "/assets/tinyasr_web_stt.js?v=3",
  "/assets/tinyasr_web_worker.js?v=3",
  "/assets/vision_web_offline.js?v=3",
  "/assets/vision_web_worker.js?v=3"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE).catch(() => {}))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter(
            (k) =>
              !PRESERVED_CACHES.has(k) &&
              !k.startsWith("watertech-tinyasr-") &&
              !k.startsWith("watertech-vision-")
          )
          .map((k) => caches.delete(k))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  // Only handle same-origin static files; never intercept Worker API or analytics
  if (url.origin !== self.location.origin) return;

  // CacheFirst for versioned (?v=...) static JS/MJS/CSS/font/WASM assets for instant repeat loads
  const isVersionedAsset = url.searchParams.has("v") && /\.(js|mjs|css|json|svg|png|webp|woff2|wasm)$/i.test(url.pathname);
  if (isVersionedAsset) {
    event.respondWith(
      caches.match(req).then((hit) => {
        if (hit) return hit;
        return fetch(req).then((res) => {
          if (res && res.ok && res.type === "basic") {
            const clone = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(req, clone)).catch(() => {});
          }
          return res;
        });
      })
    );
    return;
  }

  // NetworkFirst for HTML navigations & unversioned files so updates arrive immediately.
  // Revalidate HTML navigations via cache:"no-cache" (spec-safe URL fetch, since
  // new Request(navigateReq, init) throws in Fetch spec) so GitHub Pages' 10-min
  // max-age=600 header cannot serve stale cached HTML on previously visited URLs.
  const fetchPromise = req.mode === "navigate"
    ? fetch(req.url, { cache: "no-cache", credentials: "same-origin" })
    : fetch(req);
  event.respondWith(
    fetchPromise
      .then((res) => {
        if (res && res.ok && res.type === "basic") {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(req, clone)).catch(() => {});
        }
        return res;
      })
      .catch(() => caches.match(req).then((hit) => hit || caches.match("/")))
  );
});
