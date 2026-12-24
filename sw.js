// Önce ağdan alır ki güncelleme hemen gelsin, ağ yoksa son kopyayı açar. Ses dosyaları saklanmaz.
const AD = 'namaz-4', SABIT = ['./', 'adhan.js', 'anlatim.js', 'kible.js', 'hoca.js', 'tesbih.js', 'manifest.webmanifest', 'simge-192.png'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(AD).then(c => c.addAll(SABIT))); });
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(k => Promise.all(k.filter(x => x !== AD).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url), yazi = /(^|\.)(gstatic|googleapis)\.com$/.test(u.hostname);
  if (e.request.method !== 'GET' || u.pathname.endsWith('.mp3') || (u.origin !== location.origin && !yazi)) return;
  const agdan = () => fetch(e.request).then(r => {
    if (r.ok) { const k = r.clone(); caches.open(AD).then(c => c.put(e.request, k)); }
    return r;
  });
  e.respondWith(yazi ? caches.match(e.request).then(r => r || agdan())
    : agdan().catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('./'))));
});
// vakit hatırlatması: yenisi eskisinin yerine geçer, dokununca uygulama açılır
self.addEventListener('push', e => {
  let v = {}; try { v = e.data.json(); } catch {}
  e.waitUntil(self.registration.showNotification(v.b || 'Vakit girdi', { body: v.y || '', tag: 'vakit', renotify: true, lang: 'tr', icon: 'simge-192.png' }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(l => l[0] ? l[0].focus() : self.clients.openWindow('./')));
});
