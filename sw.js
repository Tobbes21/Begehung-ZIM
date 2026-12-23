/* Raise the version in CACHE and index.html (#app-version) whenever any app file changes. */
const CACHE = 'zim-begehung-v46';
const ROOT = new URL('./', self.location).href;
const CACHE_KEY = CACHE + ':' + ROOT;
const SHELL = ['index.html', 'sw.js', 'manifest.json', 'icon-192.png', 'icon-512.png', 'pdf.min.mjs', 'pdf.worker.min.mjs', 'pdfjs-LICENSE.txt', 'lucide-LICENSE.txt', 'stations.json', 'stations-LICENSE.txt', 'zim-word-template.docx',
  'fia-reference/lcd1.webp', 'fia-reference/lcd2.webp', 'fia-reference/lcd3.webp', 'fia-reference/lcd4.webp', 'fia-reference/lcd5.webp', 'fia-reference/lcd6.webp', 'fia-reference/lcd7.webp', 'fia-reference/tft24.webp', 'fia-reference/tft42.webp', 'fia-reference/tft65.webp','fia-reference/dsa.webp']
  .map(path => new URL(path, ROOT).href);

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_KEY);
    await cache.addAll(SHELL.map(url => new Request(url, {cache: 'reload'})));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith('zim-begehung-')
      && key.endsWith(':' + ROOT) && key !== CACHE_KEY).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  const target = url.origin + url.pathname;
  if (target !== ROOT && !SHELL.includes(target)) return;
  const key = target === ROOT ? SHELL[0] : target;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_KEY);
    return await cache.match(key) || fetch(request);
  })());
});
