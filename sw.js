/* Misión Tercero — service worker sencillo para jugar offline (PWA). */
const CACHE = 'mision-tercero-v5';
const FILES = [
  'index.html', 'css/styles.css',
  'js/app.js', 'js/games/zorro.js', 'js/games/zorro-draw.js',
  'manifest.json'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).catch(()=>{}));
});
self.addEventListener('activate', e => {
  /* Borrar cachés viejas para que la nueva versión llegue a todos */
  e.waitUntil(caches.keys().then(keys => Promise.all(
    keys.filter(k => k !== CACHE).map(k => caches.delete(k))
  )));
});
self.addEventListener('fetch', e => {
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).catch(()=>caches.match('index.html'))));
});
