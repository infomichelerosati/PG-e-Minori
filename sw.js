// Service Worker di base per la cache (funzionalità offline)
const CACHE_NAME = 'pg-minori-wizard-v1';
const urlsToCache = [
    'index.html', // Assicurati che questo nome corrisponda al file HTML
    'data.js', // --- AGGIUNTO: file dei dati ---
    'https://cdn.tailwindcss.com',
    'https://unpkg.com/ionicons@5.5.2/dist/ionicons/ionicons.esm.js',
    'https://unpkg.com/ionicons@5.5.2/dist/ionicons/ionicons.js',
    'icon-192.png', // Aggiunta icona per PWA
    'icon-512.png'  // Aggiunta icona per PWA
];

// Installazione del Service Worker e caching delle risorse
self.addEventListener('install', event => {
    // Forza l'attivazione immediata del nuovo service worker
    self.skipWaiting();
    
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => {
                console.log('Cache aperta');
                // Usiamo addAll per le risorse fondamentali
                return cache.addAll(urlsToCache).catch(err => {
                    // Se addAll fallisce per una risorsa (es. CDN), continuiamo
                    console.warn('addAll fallito, cache parziale:', err);
                });
            })
    );
});

// Intercettazione delle richieste e servizio dalla cache
self.addEventListener('fetch', event => {
    const requestUrl = new URL(event.request.url);

    // --- AGGIUNTO: Strategia Network-First per data.js ---
    // Vogliamo che i dati (leggi, verbali) siano i più aggiornati possibile,
    // ma se siamo offline, usiamo la cache.
    if (requestUrl.pathname.endsWith('data.js')) {
        event.respondWith(
            fetch(event.request).then(networkResponse => {
                // Risposta OK, la metto in cache e la ritorno
                return caches.open(CACHE_NAME).then(cache => {
                    console.log('Caching new version of data.js');
                    cache.put(event.request, networkResponse.clone());
                    return networkResponse;
                });
            }).catch(() => {
                // Fetch fallita (offline), prendo dalla cache
                console.log('Fetch failed for data.js, serving from cache');
                return caches.match(event.request);
            })
        );
        return; // Esci dal listener
    }
    // --- FINE STRATEGIA data.js ---


    // --- Strategia Cache-First (come prima) per tutto il resto ---
    event.respondWith(
        caches.match(event.request)
            .then(response => {
                // Se la risorsa è in cache, la restituisce
                if (response) {
                    return response;
                }
                
                // Altrimenti, prova a fetcharla dalla rete
                return fetch(event.request).then(
                    networkResponse => {
                        // Se la richiesta è valida, la clona e la mette in cache
                        // Controllo aggiunto per richieste non-http (es. chrome-extension://)
                        if (!networkResponse || networkResponse.status !== 200 || !['http', 'https:'].includes(new URL(event.request.url).protocol)) {
                            return networkResponse;
                        }

                        // Cloniamo la risposta perché può essere letta una sola volta
                        const responseToCache = networkResponse.clone();

                        caches.open(CACHE_NAME)
                            .then(cache => {
                                cache.put(event.request, responseToCache);
                            });

                        return networkResponse;
                    }
                ).catch(() => {
                    // Gestione errore fetch (es. offline)
                    console.log('Fetch fallito, utente offline o risorsa non trovata');
                    // Potresti voler restituire una risorsa offline di fallback qui
                });
            })
    );
});

// Pulizia delle vecchie cache all'attivazione
self.addEventListener('activate', event => {
    const cacheWhitelist = [CACHE_NAME];
    event.waitUntil(
        caches.keys().then(cacheNames => {
            return Promise.all(
                cacheNames.map(cacheName => {
                    if (cacheWhitelist.indexOf(cacheName) === -1) {
                        // Rimuove le cache vecchie
                        return caches.delete(cacheName);
                    }
                })
            );
        }).then(() => {
            // --- AGGIUNTO: Notifica ai client che un nuovo SW è attivo ---
            console.log('New Service Worker activated, notifying clients.');
            self.clients.matchAll({ type: 'window' }).then(clients => {
                clients.forEach(client => {
                    client.postMessage({ type: 'SW_UPDATED' });
                });
            });
            // Prende il controllo immediato della pagina
            return self.clients.claim();
        })
    );
});

