const CACHE_NAME = 'sportzone-v1';
const URLS = [
  '/sportlszone/',
  '/sportlszone/index.html',
  '/sportlszone/site.css',
  '/sportlszone/app.js',
  '/sportlszone/firebase-config.js',
  '/sportlszone/login.html',
  '/sportlszone/calculator.html',
  '/sportlszone/about.html',
  '/sportlszone/admin.html'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(URLS)));
});

self.addEventListener('fetch', e => {
  e.respondWith(
    fetch(e.request).catch(() => caches.match(e.request))
  );
});
