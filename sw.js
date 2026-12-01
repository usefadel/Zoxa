const CACHE_NAME = "zoxa-v4.3";

const ASSETS = [
    "./",
    "./index.html",
    "./styles.css",
    "./resizable.js",

    "./dist/app.js",
    "./dist/editor.js",
    "./dist/footer.js",
    "./dist/nav.js",
    "./dist/preview.js",
    "./dist/quick.js",
    "./dist/screen.js",
    "./dist/search.js",
    "./dist/setlist.js",
    "./dist/slides.js",
    "./dist/styles.js",
    "./dist/types.js",

    "./lib/fuse.mjs",

    "./icons/search.svg",
    "./icons/zoxaset/favicon.svg",
    "./icons/zoxaset/favicon.ico",
    "./icons/zoxaset/favicon-16x16.png",
    "./icons/zoxaset/favicon-32x32.png",
    "./icons/zoxaset/apple-touch-icon.png",
    "./icons/zoxaset/android-chrome-192x192.png",
    "./icons/zoxaset/android-chrome-512x512.png",

    "./screens/moniter.html",
    "./screens/view.html",

    "./data/bible.json",
    "./data/songs.json",
];

self.addEventListener("install", (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log("Caching assets individually...");
      return Promise.all(
        ASSETS.map((url) => {
          return cache.add(url).catch((err) => {
            console.error(`Failed to cache: ${url}`, err);
          });
        })
      );
    })
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});

self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      if (response) return response;
      
      return fetch(event.request).catch((err) => {
        if (event.request.mode === 'navigate') {
          return caches.match('./index.html');
        }
        return new Responsself.addEventListener("install", (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log("Caching assets individually...");
      return Promise.all(
        ASSETS.map((url) => {
          return cache.add(url).catch((err) => {
            console.error(`Failed to cache: ${url}`, err);
          });
        })
      );
    })
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});

self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      if (response) return response;
      
      return fetch(event.request).catch((err) => {
        if (event.request.mode === 'navigate') {
          return caches.match('./index.html');
        }
        return new Response("", { status: 404, statusText: "Offline and not in cache" });
      });
    })
  );
});e("", { status: 404, statusText: "Offline and not in cache" });
      });
    })
  );
}); 