# Bildirim sunucusu

Cloudflare Workers üzerinde çalışır, ücretsiz katman yeterlidir. Kurmak için:

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/Hakangorur/namaz/tree/main/sunucu)

Kurulum bitince çıkan `https://namaz-bildirim.….workers.dev` adresi `index.html` içindeki `SU` değerine yazılır. Gizli anahtar girmek gerekmez, sunucu kendi anahtarını ilk açılışta üretir.

Sunucuda yalnız telefonun bildirim adresi ile gönderilecek saatler ve metinler durur.
