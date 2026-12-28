/* Check-In service worker — installable app + fast repeat visits.
   Strategy: network-first for pages (falls back to the cached shell / offline page),
   stale-while-revalidate for same-origin assets, passthrough for tiles & fonts. */
const VERSION = 'checkin-v1'
const SHELL = `${VERSION}-shell`
const ASSETS = `${VERSION}-assets`
const SHELL_URLS = ['./', './offline.html', './manifest.webmanifest', './images/icon-192.png', './images/icon-512.png']

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(SHELL).then((c) => c.addAll(SHELL_URLS)).then(() => self.skipWaiting()).catch(() => self.skipWaiting()),
  )
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => !k.startsWith(VERSION)).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  )
})

self.addEventListener('fetch', (event) => {
  const req = event.request
  if (req.method !== 'GET') return
  const url = new URL(req.url)

  // pages
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone()
          caches.open(SHELL).then((c) => c.put(req, copy)).catch(() => {})
          return res
        })
        .catch(async () => (await caches.match(req)) || (await caches.match('./')) || (await caches.match('./offline.html'))),
    )
    return
  }

  // same-origin assets: serve fast, refresh in background
  if (url.origin === self.location.origin) {
    event.respondWith(
      caches.open(ASSETS).then(async (cache) => {
        const cached = await cache.match(req)
        const network = fetch(req)
          .then((res) => {
            if (res && res.status === 200) cache.put(req, res.clone()).catch(() => {})
            return res
          })
          .catch(() => cached)
        return cached || network
      }),
    )
  }
})

// background push from the order server (works with the app closed)
self.addEventListener('push', (event) => {
  let data = {}
  try { data = event.data ? event.data.json() : {} } catch { data = { body: event.data ? event.data.text() : '' } }
  event.waitUntil(
    self.registration.showNotification(data.title || 'تشك-إن', {
      body: data.body || 'في جديد على طلبك',
      icon: './images/icon-192.png',
      badge: './images/icon-192.png',
      dir: 'rtl',
      lang: 'ar',
      tag: data.tag || 'checkin-order',
      data: { url: data.url || '/track' },
    }),
  )
})

// order-status notifications, sent from the page while it is open
self.addEventListener('notificationclick', (event) => {
  event.notification.close()
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => {
      const url = (event.notification.data && event.notification.data.url) || '/track'
      const open = list.find((c) => c.url.includes(url))
      if (open) return open.focus()
      return self.clients.openWindow(url)
    }),
  )
})
