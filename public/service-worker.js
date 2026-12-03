/*
 * Removes the old service worker.
 *
 * From 2019 the site installed a service worker that saved a copy of the
 * site in visitors' browsers. Later builds stopped producing this file, so
 * the address returned the homepage HTML instead, browsers could not update
 * the old worker, and returning visitors kept seeing the saved 2019 site.
 *
 * Browsers that still run the old worker check this address for updates.
 * When they find this file they install it, and it deletes every saved copy,
 * removes itself and reloads open tabs, which then load the live site.
 *
 * Keep this file for as long as old visitors may come back.
 */

self.addEventListener('install', () => {
  self.skipWaiting()
})

self.addEventListener('activate', event => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys()
      await Promise.all(keys.map(key => caches.delete(key)))
      await self.registration.unregister()
      const tabs = await self.clients.matchAll({ type: 'window' })
      tabs.forEach(tab => tab.navigate(tab.url))
    })()
  )
})
