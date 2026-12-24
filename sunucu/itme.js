// Web Push: gövde şifreleme (RFC 8291, aes128gcm) ve gönderen imzası (RFC 8292, VAPID).
const yaz = s => new TextEncoder().encode(s);
export const b64 = b => btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
export const coz = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
const bir = (...p) => { const r = new Uint8Array(p.reduce((n, x) => n + x.length, 0)); let i = 0; for (const x of p) { r.set(x, i); i += x.length; } return r; };
const EC = { name: 'ECDH', namedCurve: 'P-256' }, IMZA = { name: 'ECDSA', namedCurve: 'P-256' };

export async function anahtarUret() {
  const k = await crypto.subtle.generateKey(IMZA, true, ['sign', 'verify']);
  return { acik: b64(await crypto.subtle.exportKey('raw', k.publicKey)), gizli: await crypto.subtle.exportKey('jwk', k.privateKey) };
}

const hkdf = async (ikm, salt, info, boy) => new Uint8Array(await crypto.subtle.deriveBits(
  { name: 'HKDF', hash: 'SHA-256', salt, info }, await crypto.subtle.importKey('raw', ikm, 'HKDF', false, ['deriveBits']), boy * 8));

export async function sifrele(metin, { p256dh, auth }) {
  const alici = coz(p256dh), k = await crypto.subtle.generateKey(EC, true, ['deriveBits']);
  const ben = new Uint8Array(await crypto.subtle.exportKey('raw', k.publicKey));
  const ortak = new Uint8Array(await crypto.subtle.deriveBits({ name: 'ECDH', public: await crypto.subtle.importKey('raw', alici, EC, false, []) }, k.privateKey, 256));
  const ikm = await hkdf(ortak, coz(auth), bir(yaz('WebPush: info\0'), alici, ben), 32), tuz = crypto.getRandomValues(new Uint8Array(16));
  const cek = await crypto.subtle.importKey('raw', await hkdf(ikm, tuz, yaz('Content-Encoding: aes128gcm\0'), 16), 'AES-GCM', false, ['encrypt']);
  const iv = await hkdf(ikm, tuz, yaz('Content-Encoding: nonce\0'), 12);
  const govde = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, cek, bir(yaz(metin), Uint8Array.of(2))));
  return bir(tuz, Uint8Array.of(0, 0, 16, 0, ben.length), ben, govde);
}

export async function imzala(uc, anahtar, kim) {
  const bas = b64(yaz('{"typ":"JWT","alg":"ES256"}')) + '.' + b64(yaz(JSON.stringify({ aud: new URL(uc).origin, exp: Math.floor(Date.now() / 1000) + 43200, sub: kim })));
  const k = await crypto.subtle.importKey('jwk', anahtar.gizli, IMZA, false, ['sign']);
  return `vapid t=${bas}.${b64(await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, k, yaz(bas)))}, k=${anahtar.acik}`;
}

export async function gonder(abone, veri, anahtar, kim, omur) {
  return fetch(abone.endpoint, {
    method: 'POST', body: await sifrele(JSON.stringify(veri), abone.keys),
    headers: { TTL: String(omur), Urgency: 'high', 'Content-Encoding': 'aes128gcm', 'Content-Type': 'application/octet-stream', Authorization: await imzala(abone.endpoint, anahtar, kim) },
  });
}
