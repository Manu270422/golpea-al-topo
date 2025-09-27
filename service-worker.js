const CACHE_NAME = "whack-a-mole-v2"; // cambia la versión al actualizar
const urlsToCache = [
  "./",
  "./index.html",
  "./style.css",
  "./script.js",
  "./manifest.json",
  "./img/mole.png",
  "./img/icon-192.png",
  "./img/icon-512.png",
  "./sounds/hit.mp3",
  "./sounds/pop.mp3",
  "./sounds/gameover.mp3"
];

// ✅ Instalar y guardar en caché
self.addEventListener("install", (event) => {
  console.log("📥 Service Worker: Instalando...");

  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log("📦 Archivos cacheados");
      return cache.addAll(urlsToCache);
    })
  );

  self.skipWaiting(); // fuerza a activar la nueva versión sin esperar
});

// ✅ Activar y limpiar cachés viejos
self.addEventListener("activate", (event) => {
  console.log("⚡ Service Worker: Activado");

  event.waitUntil(
    caches.keys().then((cacheNames) =>
      Promise.all(
        cacheNames
          .filter((name) => name !== CACHE_NAME)
          .map((name) => {
            console.log("🗑 Borrando caché viejo:", name);
            return caches.delete(name);
          })
      )
    )
  );

  self.clients.claim(); // asegura control inmediato
});

// ✅ Interceptar peticiones
self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      // Si está en caché, úsalo; si no, busca en la red
      if (cachedResponse) {
        return cachedResponse;
      }

      return fetch(event.request)
        .then((networkResponse) => {
          // Guardar en caché nuevas respuestas GET (no POST/PUT)
          if (
            networkResponse &&
            networkResponse.status === 200 &&
            event.request.method === "GET"
          ) {
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(event.request, networkResponse.clone());
            });
          }
          return networkResponse;
        })
        .catch(() => {
          // fallback si no hay red ni caché
          if (event.request.destination === "image") {
            return caches.match("./img/mole.png"); // imagen por defecto
          }
        });
    })
  );
});
