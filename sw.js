// MedCheck NG offline support
const SHELL = 'medcheck-shell-v1';
const RUNTIME = 'medcheck-runtime-v1';
const SHELL_FILES = ['./', 'index.html', 'manifest.webmanifest', 'data/greenbook.json', 'icons/icon.svg', 'icons/icon-192.png', 'icons/icon-512.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(SHELL).then((c) => c.addAll(SHELL_FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => ![SHELL, RUNTIME].includes(k)).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  // The text-reading tool is large and never changes: cache it on first use, then serve from cache.
  if (url.origin === location.origin && url.pathname.includes('/vendor/')) {
    e.respondWith(caches.open(RUNTIME).then((c) => c.match(e.request).then((hit) => hit || fetch(e.request).then((res) => { if (res.ok) c.put(e.request, res.clone()); return res; }))));
    return;
  }
  if (url.origin === location.origin) {
    // Network first for the page and data (so updates arrive), cache as fallback offline.
    e.respondWith(fetch(e.request).then((res) => { const copy = res.clone(); caches.open(SHELL).then((c) => c.put(e.request, copy)); return res; }).catch(() => caches.match(e.request, { ignoreSearch: true })));
  }
});
