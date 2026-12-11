/* Misión Tercero — service worker sencillo para jugar offline (PWA). */
const CACHE = 'mision-tercero-v1';
const FILES = [
  'index.html', 'css/styles.css',
  'js/app.js', 'js/data.js',
  'js/games/meteoritos.js', 'js/games/memory-english.js', 'js/games/clasifica.js',
  'js/games/cofre.js', 'js/games/sumas-restas.js', 'js/games/quiz.js',
  'js/games/valencia.js', 'js/games/english-words.js',
  'manifest.json'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).catch(()=>{}));
});
self.addEventListener('fetch', e => {
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).catch(()=>caches.match('index.html'))));
});
