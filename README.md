# Namaz (deneme)

Tek sayfalık web uygulaması. Derleme adımı yok, dosyalar olduğu gibi sunulur.

- `index.html`: ekran, sahne ve bütün mantık
- `adhan.js`: vakit hesabı, [adhan-js](https://github.com/batoulapps/adhan-js) 4.4.6, MIT
- `sw.js`: internet yokken son kopyayı açar
- `kible.js`: kıble penceresi, `hoca.js`: Namaz Hocası (üç boyutlu figür ve adımlar), `anlatim.js`: hocanın cümleleri ve saniyeleri
- `h-*.mp3`: hocanın sesi, [Chatterbox](https://github.com/resemble-ai/chatterbox) (MIT) ile üretilmiş yapay ses
- `s-*.mp3`: sureler, okuyan Atcovi, Wikimedia Commons, CC BY-SA 4.0 (küçültüldü).
- `m-*`, `e-*`, `nefes.mp3`: Freesound kayıtları. Müzikler Xavier Serra, CC BY 4.0. Tam liste uygulamada Ayarlar, "Kayıtlar ve lisans" altında.

- `sunucu/`: vakit hatırlatmasını gönderen Cloudflare Worker

Kayıtlar yalnız kullanıcının telefonunda durur. Hatırlatma açılırsa sunucuya yalnız bildirim adresi ve bildirim saatleri gider. İl koordinatları GeoNames verisinden alındı (CC BY 4.0).

## Kıble manzarası
`manzara/` klasöründeki görseller Blender (Cycles) ile bu uygulama için modellenip çizildi: `g-` dört yan, `o-` kıble yönü, beş vakit. Örtüdeki ayet metni quran-json, yazı tipi Amiri (OFL).
