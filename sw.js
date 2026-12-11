/* Misión Tercero — service worker sencillo para jugar offline (PWA). */
const CACHE = 'mision-tercero-v2';
const FILES = [
  'index.html', 'css/styles.css',
  'js/app.js', 'js/games/zorro.js', 'js/games/zorro-draw.js',
  'manifest.json'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).catch(()=>{}));
});
self.addEventListener('fetch', e => {
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).catch(()=>caches.match('index.html'))));
});
