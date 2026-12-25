self.addEventListener('install', event => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    await caches.delete('little-date-v1');
    await self.registration.unregister();

    const clients = await self.clients.matchAll({
      type: 'window'
    });

    for (const client of clients) {
      client.navigate(client.url);
    }
  })());
});
