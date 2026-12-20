/* Minha Lista de Compras — service worker.
   Sempre busca a versão nova na rede; usa o cache só quando está sem internet.
   Limpa apenas caches do próprio app (prefixo compras-), nunca os dos outros apps do domínio. */
const VERSION = 'V27';
const CACHE = 'compras-' + VERSION.toLowerCase();
const SHELL = ['./', './index.html', './manifest.webmanifest', './css/app.css?v=V27', './compras-supabase.js',
  './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png',
  '../core/css/tokens.css?v=1.3.1', '../core/css/components.css?v=1.3.1', '../core/js/icons.js?v=1.3.1', '../core/js/dialogs.js?v=1.3.1'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.allSettled(SHELL.map(u => c.add(new Request(u, { cache: 'reload' }))))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('compras-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith(fetch(r).then(res => {
    if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(r, copy)); }
    return res;
  }).catch(() => caches.match(r).then(m => m || (r.mode === 'navigate' ? caches.match('./index.html') : Response.error()))));
});
