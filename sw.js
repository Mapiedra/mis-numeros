// Service worker de despedida: borra las cachés de la versión vieja, se da de baja y lleva
// a las ventanas abiertas a la dirección nueva (dentro de Mi Mundo).
const DESTINO = 'https://mapiedra.github.io/mi-mundo/mis-numeros/';

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    // Solo las versiones viejas: las nuevas (dentro de Mi Mundo) usan el mismo dominio y no se tocan.
    const VIEJAS = ['mis-numeros-v1','mis-numeros-v2','mis-numeros-v3'];
    await Promise.all(keys.filter((k) => VIEJAS.includes(k)).map((k) => caches.delete(k)));
    await self.registration.unregister();
    const ventanas = await self.clients.matchAll({ type: 'window' });
    for (const v of ventanas) {
      const hash = new URL(v.url).hash;
      v.navigate(DESTINO + hash).catch(() => {});
    }
  })());
});
