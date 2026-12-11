// EduVerse LMS Service Worker
const CACHE_NAME = 'eduverse-v1';
const urlsToCache = [
  './',
  './index.html',
  './classroom.html',
  './assessment.html',
  './library.html',
  './support.html',
  './style.css',
  './app.js',
  './manifest.json',
  './app_icon_512.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(urlsToCache))
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => response || fetch(event.request))
  );
});
