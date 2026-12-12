const CACHE = 'cashbook-1-0-113';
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

async function readData() {
  try {
    const c = await caches.open('cashbook-data-v1');
    const res = await c.match('./dues.json');
    if (!res) return { items: [], fired: {} };
    const data = await res.json();
    const items = Array.isArray(data.items) ? data.items : [];
    let fired = {};
    try { const f = await c.match('./fired.json'); if (f) fired = await f.json(); } catch (e) { fired = {}; }
    return { items: items, fired: fired || {} };
  } catch (e) { return { items: [], fired: {} }; }
}

async function saveData(items, fired) {
  try {
    const c = await caches.open('cashbook-data-v1');
    await c.put('./dues.json', new Response(JSON.stringify({ v: 2, items: items }), { headers: { 'Content-Type': 'application/json' } }));
    await c.put('./fired.json', new Response(JSON.stringify(fired), { headers: { 'Content-Type': 'application/json' } }));
  } catch (e) {}
}

async function fireReminders() {
  const data = await readData();
  const now = Date.now();
  if (!data.items.length) return;
  let changed = false;
  const items = data.items;
  for (let i = 0; i < items.length; i++) {
    const it = items[i];
    const when = Number(it.when) || 0;
    if (!when || when > now) continue;
    if (now - when > 3 * 86400000) continue;
    const prev = Number(data.fired[it.key] || 0);
    if (prev >= when) continue;
    data.fired[it.key] = when;
    changed = true;
    if (it.daily) items[i] = Object.assign({}, it, { when: when + 86400000 });
    try {
      await self.registration.showNotification(it.title || 'كاش بوك', {
        body: it.body || '',
        icon: './icon-192.png',
        badge: './icon-192.png',
        tag: 'cashbook-' + it.key,
        renotify: false,
        data: { url: './' }
      });
    } catch (e) {}
  }
  if (changed) await saveData(items, data.fired);
}

self.addEventListener('periodicsync', e => {
  if (e.tag === 'cashbook-reminders') e.waitUntil(fireReminders());
});

self.addEventListener('sync', e => {
  if (e.tag === 'cashbook-reminders') e.waitUntil(fireReminders());
});

self.addEventListener('message', e => {
  const d = e.data || {};
  if (d.type === 'cb-test') {
    e.waitUntil(self.registration.showNotification('كاش بوك', {
      body: d.body || 'التنبيهات شغالة.',
      icon: './icon-192.png', badge: './icon-192.png', tag: 'cashbook-test', data: { url: './' }
    }).catch(() => {}));
  }
  if (d.type === 'cb-fire') e.waitUntil(fireReminders());
});

self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil((async () => {
    const all = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const c of all) { if (c.url.includes('/cashbook/')) { c.focus(); return; } }
    await self.clients.openWindow('./');
  })());
});
