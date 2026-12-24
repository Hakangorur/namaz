// Vakit hatırlatması. Telefon, gelecek günlerin bildirim saatlerini gönderir; sunucu saati gelince iletir.
// Tutulan tek şey telefonun bildirim adresi ve bu saatlerdir. İsim, e-posta, şehir ve namaz kaydı buraya gelmez.
import { DurableObject } from 'cloudflare:workers';
import { anahtarUret, b64, gonder } from './itme.js';

const YER = /^(web\.push\.apple\.com|[a-z0-9-]+\.push\.apple\.com|fcm\.googleapis\.com|[a-z0-9-]+\.push\.services\.mozilla\.com|[a-z0-9.-]+\.notify\.windows\.com)$/;
const EN_COK = 400, GEC = 20 * 60e3; // saati 20 dakikadan fazla geçmiş hatırlatma artık gönderilmez

export class Abone extends DurableObject {
  // yalnız "anahtar" adlı nesnede: gönderen anahtarı ilk istekte üretilir ve bir daha değişmez
  async anahtar() {
    return this.ctx.blockConcurrencyWhile(async () => {
      let a = await this.ctx.storage.get('anahtar');
      if (!a) await this.ctx.storage.put('anahtar', a = await anahtarUret());
      return a;
    });
  }
  async kur(abone, liste) {
    await this.ctx.storage.put({ abone, liste });
    if (liste.length) await this.ctx.storage.setAlarm(liste[0][0]); else await this.ctx.storage.deleteAlarm();
  }
  async sil() { await this.ctx.storage.deleteAlarm(); await this.ctx.storage.deleteAll(); }
  async alarm() {
    const abone = await this.ctx.storage.get('abone'), liste = await this.ctx.storage.get('liste'), x = Date.now() + 1000;
    if (!abone || !liste) return;
    const simdi = liste.filter(l => l[0] <= x).pop(), kalan = liste.filter(l => l[0] > x);
    if (simdi && x - simdi[0] < GEC) {
      const a = await this.env.ABONE.get(this.env.ABONE.idFromName('anahtar')).anahtar();
      const r = await gonder(abone, { b: simdi[1], y: simdi[2] }, a, this.env.KAYNAK, 1200);
      if (r.status == 404 || r.status == 410) return this.sil(); // uygulama silinmiş ya da izin kapatılmış
      if (r.status == 429 || r.status >= 500) throw new Error('bildirim servisi ' + r.status); // yeniden denenir
      if (!r.ok) console.error('bildirim reddedildi', r.status, await r.text());
    }
    // gönderim sürerken telefon yeni liste yollamış olabilir, o zaman yenisi geçerlidir
    const son = await this.ctx.storage.get('liste');
    if (JSON.stringify(son) !== JSON.stringify(liste)) return;
    if (kalan.length) { await this.ctx.storage.put('liste', kalan); await this.ctx.storage.setAlarm(kalan[0][0]); }
    else await this.sil();
  }
}

const ucMu = (u, env) => { try { const x = new URL(u); return u.length < 1000 && (x.protocol == 'https:' && YER.test(x.hostname) || !!env.DENEME && x.hostname == '127.0.0.1'); } catch { return false; } };
const yaziMi = (s, n) => typeof s == 'string' && s.length <= n;
const listeMi = l => Array.isArray(l) && l.length <= EN_COK && l.every(x => Array.isArray(x) && Number.isFinite(x[0]) && yaziMi(x[1], 80) && yaziMi(x[2], 120));

export default {
  async fetch(istek, env) {
    const bas = { 'Access-Control-Allow-Origin': env.KAYNAK, 'Access-Control-Allow-Headers': 'content-type', Vary: 'Origin' };
    const cevap = (v, status = 200) => Response.json(v, { status, headers: bas }), yol = new URL(istek.url).pathname;
    if (istek.method == 'OPTIONS') return new Response(null, { status: 204, headers: bas });
    if (yol == '/') return new Response('Namaz bildirim sunucusu çalışıyor.', { headers: { 'content-type': 'text/plain; charset=utf-8' } });
    if (yol == '/anahtar' && istek.method == 'GET') return cevap({ anahtar: (await env.ABONE.get(env.ABONE.idFromName('anahtar')).anahtar()).acik });
    if (yol != '/abone' || istek.method != 'POST') return cevap({ hata: 'yok' }, 404);
    if (istek.headers.get('Origin') != env.KAYNAK) return cevap({ hata: 'kaynak' }, 403);
    const metin = await istek.text();
    if (metin.length > 80000) return cevap({ hata: 'uzun' }, 413);
    let v; try { v = JSON.parse(metin); } catch { return cevap({ hata: 'biçim' }, 400); }
    const a = v?.abone;
    if (!ucMu(a?.endpoint, env) || !yaziMi(a?.keys?.p256dh, 120) || !yaziMi(a?.keys?.auth, 60) || !listeMi(v.liste)) return cevap({ hata: 'biçim' }, 400);
    const ad = b64(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(a.endpoint))), k = env.ABONE.get(env.ABONE.idFromName(ad));
    if (v.liste.length) await k.kur({ endpoint: a.endpoint, keys: { p256dh: a.keys.p256dh, auth: a.keys.auth } }, v.liste.sort((x, y) => x[0] - y[0]));
    else await k.sil();
    return cevap({ tamam: v.liste.length });
  },
};
