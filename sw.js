// Önce ağdan alır ki güncelleme hemen gelsin, ağ yoksa son kopyayı açar. Müzik ve manzara ise önce saklanan kopyadan açılır, beklemesin diye.
// sw.js?d=id: Endonezya'daki telefon. Âyet taşıyan dosyalar oraya önceden indirilmez
const ENDO = self.location.search === '?d=id', AD = 'namaz-140' + (ENDO ? '-id' : ''), SABIT = ['./', 'duzen.js', 'adhan.js', 'anlatim.js', 'hoca-ses.js', 'kible.js', 'gecis.js','ilce.js', 'dunya.js', 'nafile.js', 'bayram.js', 'tutulma.js', 'dil.js', 'ayet.js', 'ayet-id.js', 'gunes.js', 'yer.js', 'usul.js', 'hoca.js', 'kolaylik.js', 'istisna.js', 'yol.js', 'mana.js', 'esma.js', 'tesbih.js', 'nur.js','defter.js', 'gungun.js', 'dua-hoca.js', 'dua.js', 'hisse.js', 'ezan.js', 'kuran-ses.js', 'durum.js', 'yakinim.js', 'miras.js', 'gece.js', 'kime.js','kime-ulke.js', 'karar.js', 'ilahi.js', 'kabir.js', 'mevlit.js', 'sehadet.js', 'yasin.js', 'gunulke.js', 'gunler.js', 'rehber.js', 'rehmez.js', 'hac.js', 'kabe.js', 'cami.js', 'isim.js', 'gezinti.js', 'telafi.js', 'yedek.js', 'ek.js', 'ayar.js', 'manzara/gecme.svg', 'yazi/yazi.css', 'yazi/amiri-arabic-400.woff2', 'yazi/amiri-latin-400.woff2', 'yazi/amiri-latin-ext-400.woff2', 'yazi/amiri-quran-arabic-400.woff2', 'yazi/amiri-quran-latin-400.woff2', 'yazi/hanken-grotesk-latin-400.woff2', 'yazi/hanken-grotesk-latin-500.woff2', 'yazi/hanken-grotesk-latin-600.woff2', 'yazi/hanken-grotesk-latin-ext-400.woff2', 'yazi/hanken-grotesk-latin-ext-500.woff2', 'yazi/hanken-grotesk-latin-ext-600.woff2', 'yazi/marcellus-latin-400.woff2', 'yazi/marcellus-latin-ext-400.woff2', 'manifest.webmanifest', 'simge-192.png'].filter(x => !ENDO || !/^(ayet|ayet-en|ayet-ar|ayet-ur|ayet-fa|ayet-de|ayet-az|ayet-bn|ayet-fr|ayet-hi|ayet-sw|ayet-ha|ayet-ru|yasin)\.js$/.test(x));
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(AD).then(async c => {
  // Dil dosyalarından yalnız seçili dilinki saklanır. Adlarını sayfa yazar (dil.js, dilNot)
  const n = await caches.open('namaz-dil').then(d => d.match('dil-listesi')).then(r => r ? r.json() : []).catch(() => []);
  return c.addAll([...SABIT, ...n.filter(x => /^(dil|ayet)-\w+\.js$/.test(x) && !(ENDO && x.startsWith('ayet-')))]);
})); });
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(k => Promise.all(k.filter(x => x !== AD && x !== 'namaz-ses' && x !== 'namaz-dil' && x !== 'namaz-cami').map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url), yazi = /(^|\.)(gstatic|googleapis)\.com$/.test(u.hostname);
  const hazir = u.origin === location.origin && /\/([me]2-\w+|nefes|z-\w+)\.mp3$|\/manzara\/|\/yazi\/[\w-]+\.woff2$|\/hoca\/|\/tesbih-[\w-]+\.webp$/.test(u.pathname) && !e.request.headers.has('range');
  if (e.request.method !== 'GET' || /\/cami\/[^/]+$/.test(u.pathname) || (u.pathname.endsWith('.mp3') && !hazir) || (u.origin !== location.origin && !yazi)) return;
  const agdan = () => fetch(e.request).then(r => {
    if (r.ok) { const k = r.clone(); caches.open(AD).then(c => c.put(e.request, k)); }
    return r;
  });
  if (hazir) { const yeni = agdan(); e.waitUntil(yeni.catch(() => {})); e.respondWith(caches.match(e.request).then(r => r || yeni)); return; }
  e.respondWith(yazi ? caches.match(e.request).then(r => r || agdan())
    : agdan().catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || (e.request.mode === 'navigate' ? caches.match('./') : Response.error()))));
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
