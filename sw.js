const CACHE_NAME = 'word-quest-v2';
const ASSETS = [
    './',
    './index.html',
    './manifest.json',
    './js/data-animals.js',
    './js/data-countries.js',
    './js/data-objects.js',
    './pages/splash2.html',
    './pages/splash3.html',
    './pages/game-animals.html',
    './pages/game-countries.html',
    './pages/game-objects.html',
    './pages/settings.html',
    './pages/scoreboard.html',
    './pages/developer.html',
    './pages/answer-key.html',
    'https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css',
    'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css',
    'https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap'
];

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then((cache) => {
                return cache.addAll(ASSETS);
            })
    );
});

self.addEventListener('fetch', (event) => {
    event.respondWith(
        caches.match(event.request)
            .then((response) => {
                return response || fetch(event.request);
            })
    );
});

self.addEventListener('activate', (event) => {
    const cacheWhitelist = [CACHE_NAME];
    event.waitUntil(
        caches.keys().then((cacheNames) => {
            return Promise.all(
                cacheNames.map((cacheName) => {
                    if (cacheWhitelist.indexOf(cacheName) === -1) {
                        return caches.delete(cacheName);
                    }
                })
            );
        })
    );
});
