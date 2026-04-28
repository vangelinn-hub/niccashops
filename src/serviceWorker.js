/* Service Worker for NICCA ecommerce PWA */

const CACHE_NAME = 'nicca-v1';
const urlsToCache = [
    '/',
    '/index.html',
    '/manifest.json',
    '/App.css',
    '/sofa.svg',
    '/table.svg',
    '/cabinet.svg',
    '/lamp.svg',
    '/mirror.svg',
    '/bookshelf.svg',
    '/pillow.svg',
    '/curtains.svg'
];

// Installation event - cache resources
self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
        .then(cache => {
            console.log('Opened cache');
            return cache.addAll(urlsToCache);
        })
        .catch(error => {
            console.log('Cache addAll failed:', error);
        })
    );
    self.skipWaiting();
});

// Activation event - clean old caches
self.addEventListener('activate', event => {
    event.waitUntil(
        caches.keys().then(cacheNames => {
            return Promise.all(
                cacheNames.map(cacheName => {
                    if (cacheName !== CACHE_NAME) {
                        console.log('Deleting old cache:', cacheName);
                        return caches.delete(cacheName);
                    }
                })
            );
        })
    );
    self.clients.claim();
});

// Fetch event - serve from cache, fallback to network
self.addEventListener('fetch', event => {
    // Skip non-GET requests
    if (event.request.method !== 'GET') {
        return;
    }

    event.respondWith(
        caches.match(event.request)
        .then(response => {
            // Cache hit - return response
            if (response) {
                return response;
            }

            return fetch(event.request).then(response => {
                // Check if we received a valid response
                if (!response || response.status !== 200 || response.type !== 'basic') {
                    return response;
                }

                // Clone the response
                const responseToCache = response.clone();

                caches.open(CACHE_NAME)
                    .then(cache => {
                        cache.put(event.request, responseToCache);
                    });

                return response;
            });
        })
        .catch(() => {
            // Return a fallback page if available
            return caches.match('/index.html');
        })
    );
});

// Background sync event for offline support
self.addEventListener('sync', event => {
    if (event.tag === 'sync-orders') {
        event.waitUntil(
            // Handle offline order sync
            Promise.resolve()
        );
    }
});

// Push notification event
self.addEventListener('push', event => {
    const options = {
        body: event.data ? event.data.text() : 'New update from NICCA',
        icon: '/logo192.png',
        badge: '/logo192.png',
        tag: 'nicca-notification',
        requireInteraction: false
    };

    event.waitUntil(
        self.registration.showNotification('NICCA Store', options)
    );
});

// Notification click event
self.addEventListener('notificationclick', event => {
    event.notification.close();
    event.waitUntil(
        clients.matchAll({ type: 'window' }).then(clientList => {
            for (const client of clientList) {
                if (client.url === '/' && 'focus' in client) {
                    return client.focus();
                }
            }
            if (clients.openWindow) {
                return clients.openWindow('/');
            }
        })
    );
});