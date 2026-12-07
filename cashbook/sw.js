const CACHE = 'cashbook-v8';
const SHELL = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()).catch(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k.startsWith('cashbook-') && k !== CACHE && k !== 'cashbook-data-v1').map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req).then(res => {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put('./index.html', copy)).catch(() => {});
        return res;
      }).catch(() => caches.match('./index.html', { ignoreSearch: true }).then(hit => hit || caches.match('./', { ignoreSearch: true })))
    );
    return;
  }
  e.respondWith(caches.match(req, { ignoreSearch: true }).then(hit => hit || fetch(req)));
});

async function readSnapshot() {
  try {
    const c = await caches.open('cashbook-data-v1');
    const res = await c.match('./dues.json');
    if (!res) return [];
    const data = await res.json();
    return Array.isArray(data.items) ? data.items : [];
  } catch (e) { return []; }
}

async function fireReminders() {
  const items = await readSnapshot();
  for (const it of items) {
    if (it.days === null || it.days === undefined) continue;
    const remind = it.remind || 0;
    if (it.days > remind) continue;
    if (it.days < -30) continue;
    const label = it.days < 0 ? ('متأخر ' + Math.abs(it.days) + ' يوم') : (it.days === 0 ? 'اليوم' : ('فاضل ' + it.days + ' يوم'));
    await self.registration.showNotification('كاش بوك', {
      body: it.title + ' — ' + label + (it.amount ? (' · ' + it.amount) : ''),
      icon: './icon-192.png',
      badge: './icon-192.png',
      tag: 'cashbook-' + (it.key || it.title),
      renotify: false,
      data: { url: './' }
    });
  }
}

self.addEventListener('periodicsync', e => {
  if (e.tag === 'cashbook-reminders') e.waitUntil(fireReminders());
});

self.addEventListener('sync', e => {
  if (e.tag === 'cashbook-reminders') e.waitUntil(fireReminders());
});

self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil((async () => {
    const all = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const c of all) { if (c.url.includes('/cashbook/')) { c.focus(); return; } }
    await self.clients.openWindow('./');
  })());
});
