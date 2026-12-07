/* Service worker mínimo para que la versión web sea instalable (Android/Chrome).
   No cachea NADA: todas las peticiones van directas a la red, así nunca se
   muestran datos antiguos. La PWA de GitHub Pages es la que funciona sin conexión;
   esta web es solo para poder "Añadir a la pantalla de inicio" desde el navegador. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => { /* red directa, sin interceptar */ });
