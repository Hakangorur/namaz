// Mezhebe göre nafile namaz ve oruçlar. Her listenin metni o mezhebin kendi kitabından yazıldı (KAYNAK.md, sayfa numaralarıyla).
// Sıra numarası kayıtlarda durur, değiştirilmez: yeni ad sona eklenir. Bir mezhepte olmayan namaz o listede çıkmaz.
const NFK=['kusluk','teheccud','evvabin','tahiyye','sukur','hacet','istihare','diger','abdest','tovbe','gunluk','gufeyle','cafer'],
 NFAD={kusluk:'Kuşluk',teheccud:'Teheccüd',evvabin:'Evvâbîn',tahiyye:'Tahiyyetü’l-mescid',sukur:'Şükür namazı',hacet:'Hâcet namazı',istihare:'İstihâre namazı',diger:'Diğer nafile',abdest:'Abdest namazı',tovbe:'Tövbe namazı',gunluk:'Günlük nafileler',gufeyle:'Gufeyle namazı',cafer:'Ca’fer-i Tayyâr namazı'},
 ORAD={pzt:'Pazartesi, perşembe',biyd:'Ayın 13, 14, 15’i',sevval:'Şevval’de altı gün',asure:'Âşûrâ orucu',arefe:'Arefe orucu',zilhicce:'Zilhicce’nin ilk günleri',davud:'Dâvûd orucu',muharrem:'Muharrem orucu',recsab:'Recep ve Şaban',ucgun:'Ayın üç günü',gadir:'Gadîr-i Hum günü',mebas:'Meb’as günü',mevlid:'Mevlid günü',diger:'Diğer nafile oruç'};
// [ad, nedir ve ne zaman, hükmü, dayanağı]
const NFN=[[
['kusluk','Güneş doğup biraz yükselince başlar, öğleden az öncesine kadar kılınır. İki rekât da olur, dört ve fazlası daha iyidir; en çok on iki.','Mendup','Merâkı’l-felâh; Buhârî 1178; TDV İslâm Ansiklopedisi'],
['teheccud','Yatsıdan sonra uyuyup kalkınca kılınan gece namazıdır, sabah vakti girene kadar sürer. En az iki rekâttır; sekiz rekât kılmak ve gecenin sonunu seçmek daha iyidir.','Mendup','Merâkı’l-felâh; Müslim; TDV İslâm Ansiklopedisi'],
['evvabin','Akşam namazından sonra, yatsıya kadar kılınan altı rekâttır. Bu altı rekâtı anlatan rivayet zayıf görülmüştür.','Mendup','Merâkı’l-felâh; Tirmizî 435'],
['tahiyye','Camiye girince, oturmadan önce kılınan iki rekâttır. Kerahat vakitlerinde kılınmaz; o sırada kılınan farz da bunun yerine geçer.','Sünnet','Merâkı’l-felâh; Buhârî 444'],
['abdest','Abdest alınca, uzuvlar kurumadan kılınan iki rekâttır. Kerahat vakitlerinde kılınmaz.','Mendup','Merâkı’l-felâh; Müslim'],
['istihare','Bir işe karar vermeden önce hayırlısını dilemek için kılınan iki rekâttır, ardından duası okunur. Rüya görmek şart değildir; kerahat vakitlerinde kılınmaz.','Mendup','Merâkı’l-felâh; Buhârî 1166; TDV İslâm Ansiklopedisi'],
['hacet','Bir ihtiyacı Allah’a arz etmek için kılınan iki rekâttır, ardından dua edilir. Kerahat vakitlerinde kılınmaz; duasını anlatan rivayet zayıftır.','Mendup','Merâkı’l-felâh; Tirmizî 479'],
['sukur','Bir nimete şükür için kılınan iki rekâttır; İmam Ebû Hanîfe’den gelen bir söze göre tam şükür budur. Peygamber Efendimiz (s.a.v.) Mekke’nin fethinde böyle yapmıştır; kerahat vakitlerinde kılınmaz.','Nafile','Merâkı’l-felâh, şükür secdesi bölümü'],
['diger','Adı burada olmayan nafileler içindir. Sabah vaktinde sabahın sünnetinden başka, ikindinin farzından sonra ve kerahat vakitlerinde nafile kılınmaz.','Nafile','Merâkı’l-felâh; Buhârî 586']
],[
['kusluk','Güneş doğup biraz yükselince başlar, öğleye kadar kılınır. En az iki, en çok sekiz rekâttır; iki rekâtta bir selâm verilir.','Müekked sünnet','Şirbînî, İknâ; Buhârî 1178'],
['teheccud','Yatsıdan sonra uyuyup kalkınca kılınan gece namazıdır, sabah vakti girene kadar sürer. İki rekâtta bir selâm verilir, üst sınırı yoktur.','Müekked sünnet','Şirbînî, İknâ; İsrâ 79; TDV İslâm Ansiklopedisi'],
['evvabin','Akşam ile yatsı arasında kılınır, gaflet vaktinde kılındığı için “gaflet namazı” da denir. En az iki, en çok yirmi rekâttır; altı rekâtı anlatan rivayet zayıftır.','Sünnet','Şirbînî, İknâ; Tirmizî 435'],
['tahiyye','Camiye her girişte, oturmadan önce kılınan iki rekâttır. Yalnız bunu kılmak için girilmediyse kerahat vaktinde de kılınır.','Sünnet','Şirbînî, İknâ; Buhârî 444'],
['abdest','Abdestten sonra kılınan iki rekâttır. Sebebi abdest olduğu için kerahat vaktinde de kılınır.','Sünnet','Şirbînî, İknâ'],
['istihare','Bir işe karar vermeden önce hayırlısını dilemek için kılınan iki rekâttır, ardından duası okunur. Kerahat vakitlerinde kılınmaz.','Sünnet','Şirbînî, İknâ; Buhârî 1166'],
['hacet','Bir ihtiyacı Allah’a arz etmek için kılınan iki rekâttır, ardından dua edilir. Duasını anlatan rivayet zayıftır.','Sünnet','Şirbînî, İknâ; Tirmizî 479'],
['tovbe','Bir günahtan dönerken kılınan iki rekâttır, ardından Allah’tan bağışlanma dilenir.','Sünnet','Şirbînî, İknâ; Ebû Dâvûd 1521'],
['diger','Adı burada olmayan nafileler içindir. Şâfiî mezhebinde şükür için namaz değil secde sünnettir.','Nafile','Şirbînî, İknâ; Ebû Dâvûd 2774']
],[
['teheccud','On bir rekâttır: sekizi gece nafilesi, ikisi şef’, biri vitir. Vakti meşhur görüşe göre gece yarısında başlar, sabah namazına yakın kılınması daha iyidir.','Müstehap','Sistânî, Tam İlmihal 753, 761'],
['gunluk','Farzlarla birlikte kılınır: öğleden önce sekiz, ikindiden önce sekiz, akşamdan sonra dört, sabahtan önce iki rekât, yatsıdan sonra oturarak iki rekât. Yolculukta öğle ve ikindininki kılınmaz.','Müstehap','Sistânî, Tam İlmihal 752-760'],
['gufeyle','Akşam ile yatsı arasında kılınan iki rekâttır. Fâtiha’dan sonra ilk rekâtta Enbiyâ 87-88, ikincide En’âm 59 okunur, ardından dua edilir.','Müstehap','Sistânî, Tam İlmihal 763; Minhâcü’s-sâlihîn 969'],
['cafer','İki selâmla kılınan dört rekâttır. Her rekâtta “Sübhânallâhi ve’l-hamdü lillâhi ve lâ ilâhe illallâhu vallâhu ekber” yetmiş beş kez söylenir.','Müstehap','Hillî, Şerâi‘u’l-İslâm; Sistânî’nin cevapları'],
['istihare','Bir işte hayırlısını Allah’tan dilemek için kılınır. İki rekâttır.','Müstehap','Hillî, Şerâi‘u’l-İslâm'],
['hacet','Bir ihtiyacı Allah’a arz etmek için kılınır. İki rekâttır; sebebi olduğu için kerahat vaktinde de sakıncası yoktur.','Müstehap','Hillî, Şerâi‘u’l-İslâm'],
['sukur','Bir nimete şükür için kılınır. İki rekâttır.','Müstehap','Hillî, Şerâi‘u’l-İslâm'],
['diger','Adı burada olmayan nafileler içindir. Sebepsiz nafile; güneş doğarken, tepedeyken, batarken, sabahın ve ikindinin farzından sonra mekruhtur.','Nafile','Hillî, Şerâi‘u’l-İslâm']
],[
['kusluk','Güneş doğup biraz yükselince başlar, öğleye kadar kılınır. En az iki, en çok sekiz rekâttır; daha fazlası mekruhtur.','Kuvvetli mendup','Derdîr, eş-Şerhu’l-kebîr'],
['teheccud','Gece ibadeti için en iyi zaman gecenin sonudur. İkişer ikişer kılınır, sonunda iki rekât şef’ ve bir rekât vitir kılınır.','Mendup','İbn Ebî Zeyd, er-Risâle'],
['gunluk','Öğleden önce ve sonra, ikindiden önce ve akşamdan sonra kılınır. Belli bir sınırı yoktur; dörder rekât, akşamdan sonra altı rekât en güzelidir.','Kuvvetli mendup','Derdîr, eş-Şerhu’l-kebîr; İbn Ebî Zeyd, er-Risâle'],
['tahiyye','Abdestli girilen camide, oturmadan önce kılınan iki rekâttır. Nafile kılınmayan vakitlerde kılınmaz; o sırada kılınan farz da bunun yerine geçer.','Mendup','Derdîr, eş-Şerhu’l-kebîr; Buhârî 444'],
['abdest','Abdest aldıktan sonra kılınan iki rekâttır.','Mendup','Derdîr, eş-Şerhu’l-kebîr'],
['istihare','Bir işe karar vermeden önce hayırlısını dilemek için kılınan iki rekâttır, ardından duası okunur.','Mendup','Derdîr, eş-Şerhu’l-kebîr; Buhârî 1166'],
['hacet','Bir ihtiyacı Allah’a arz etmek için kılınan iki rekâttır, ardından dua edilir. Duasını anlatan rivayet zayıftır.','Mendup','Derdîr, eş-Şerhu’l-kebîr; Tirmizî 479'],
['tovbe','Bir günahtan dönerken kılınan iki rekâttır, ardından Allah’tan bağışlanma dilenir.','Mendup','Derdîr, eş-Şerhu’l-kebîr; Ebû Dâvûd 1521'],
['diger','Adı burada olmayan nafileler içindir. Güneş doğarken ve batarken nafile haramdır; sabah vaktinde ve ikindinin farzından sonra mekruhtur.','Nafile','Halîl, el-Muhtasar']
],[
['kusluk','Güneş doğup biraz yükselince başlar, öğleden az öncesine kadar kılınır. En az iki, en çok sekiz rekâttır; her gün değil, bazı günler kılmak daha iyidir.','Sünnet','Buhûtî, er-Ravdu’l-murbi‘'],
['teheccud','Gece kılınan nafile, gündüz kılınandan daha faziletlidir. İkişer ikişer kılınır; en iyi vakti, gece yarısından sonraki üçte birdir.','Sünnet','Buhûtî, er-Ravdu’l-murbi‘; Müslim'],
['tahiyye','Camiye girince, oturmadan önce kılınan iki rekâttır. Kerahat vakitlerinde kılınmaz; yalnız cuma hutbesinde giren kılar.','Sünnet','Buhûtî, er-Ravdu’l-murbi‘; Buhârî 444'],
['abdest','Abdestten sonra kılınan iki rekâttır. Kerahat vakitlerinde kılınmaz.','Sünnet','Haccâvî, el-İknâ'],
['istihare','Bir işe kesin karar vermeden önce hayırlısını dilemek için kılınan iki rekâttır, ardından duası okunur. Sonra bilenlere danışılır.','Sünnet','Haccâvî, el-İknâ; Buhârî 1166'],
['hacet','Bir ihtiyacı Allah’a arz etmek için kılınan iki rekâttır, ardından dua edilir. Duasını anlatan rivayet zayıftır.','Sünnet','Haccâvî, el-İknâ; Tirmizî 479'],
['tovbe','Bir günahtan dönerken kılınan iki rekâttır, ardından Allah’tan bağışlanma dilenir.','Sünnet','Haccâvî, el-İknâ; Ebû Dâvûd 1521'],
['diger','Adı burada olmayan nafileler içindir. Sebebi olsa da kerahat vakitlerinde nafile kılınmaz; şükür için namaz değil secde müstehaptır.','Nafile','Buhûtî, er-Ravdu’l-murbi‘']
]],
NFO=[[
['pzt','Her pazartesi ve perşembe tutulabilir. Peygamber Efendimiz (s.a.v.), ameller bu iki gün arz edilirken oruçlu olmayı sevdiğini söylemiştir.','Mendup','Merâkı’l-felâh; Tirmizî 747'],
['biyd','Hicrî ayın 13, 14 ve 15. günleridir. Her ay üç gün oruç, bu günlere denk getirilirse daha iyidir.','Mendup','Merâkı’l-felâh; Tirmizî 761'],
['sevval','Ramazan Bayramı’nın ilk gününden sonra, şevval ayı içinde altı gündür. Arka arkaya da aralıklı da tutulur; kaza orucu bunun yerine geçmez.','Mendup','Merâkı’l-felâh; Müslim; Diyanet, Oruç Sıkça Sorulanlar'],
['asure','Muharrem’in onuncu günü, dokuzuncu ya da on birinci günle birlikte tutulur. Yalnız onuncu günü tutmak tenzihen mekruhtur.','Sünnet','Merâkı’l-felâh; Müslim'],
['arefe','Kurban Bayramı’ndan önceki gün, hacda olmayanlar için. Hacda olan, güçten düşecekse tutmaz.','Mendup','Merâkı’l-felâh; Müslim; Diyanet açıklaması'],
['davud','Bir gün tutup bir gün tutmamaktır. Nafile oruçların en faziletlisidir.','Mendup','Merâkı’l-felâh; Buhârî 1976'],
['diger','Başka günlerin orucu içindir. Yalnız cuma ya da yalnız cumartesi mekruhtur; Ramazan Bayramı’nın ilk günü ve Kurban Bayramı’nın dört günü oruç tutulmaz.','Nafile','Merâkı’l-felâh; Buhârî 1985, 1991']
],[
['pzt','Her pazartesi ve perşembe tutulabilir. Peygamber Efendimiz (s.a.v.), ameller bu iki gün arz edilirken oruçlu olmayı sevdiğini söylemiştir.','Müekked sünnet','Şirbînî, İknâ; Tirmizî 747'],
['biyd','Hicrî ayın 13, 14 ve 15. günleridir. Her ay tutulabilir.','Sünnet','Nevevî, Ravzatü’t-tâlibîn; Tirmizî 761'],
['sevval','Ramazan Bayramı’nın ilk gününden sonra altı gündür. Bayramın hemen ardından, arka arkaya tutmak daha iyidir.','Sünnet','Şirbînî, İknâ; Müslim'],
['asure','Muharrem’in onuncu günü, dokuzuncu günle birlikte tutulur. Dokuzuncuyu tutamayan, on birinciyi ekler.','Sünnet','Şirbînî, İknâ; Nevevî, Ravzatü’t-tâlibîn'],
['arefe','Kurban Bayramı’ndan önceki gün, hacda olmayanlar için.','Sünnet','Şirbînî, İknâ; Müslim'],
['muharrem','Ramazandan sonra oruç için en faziletli aydır. Ayın istenen günlerinde tutulabilir.','Sünnet','Şirbînî, İknâ'],
['diger','Başka günlerin orucu içindir. Yalnız cuma, yalnız cumartesi ya da yalnız pazar mekruhtur; iki bayramda ve Kurban Bayramı’nın öteki üç gününde oruç tutulmaz.','Nafile','Şirbînî, İknâ; Buhârî 1985, 1991']
],[
['ucgun','Her hicrî ayın ilk perşembesi, son perşembesi ve onuncu günden sonraki ilk çarşambadır. Tutulamazsa kazası da müstehaptır.','Müstehap','Sistânî, Tam İlmihal 1718'],
['biyd','Hicrî ayın 13, 14 ve 15. günleridir. Her ay tutulabilir.','Müstehap','Sistânî, Tam İlmihal 1718'],
['recsab','Recep ve Şaban aylarının tamamı ya da birkaç günüdür.','Müstehap','Sistânî, Tam İlmihal 1718'],
['zilhicce','Zilhicce’nin birinden dokuzuna kadardır. Arefe günü oruç, duaya güç bırakmayacaksa mekruhtur.','Müstehap','Sistânî, Tam İlmihal 1718'],
['gadir','Zilhicce’nin on sekizinci günüdür.','Müstehap','Sistânî, Tam İlmihal 1718'],
['mebas','Recep’in yirmi yedinci günüdür.','Müstehap','Sistânî, Tam İlmihal 1718'],
['mevlid','Rebîülevvel’in on yedinci günüdür.','Müstehap','Sistânî, Tam İlmihal 1718'],
['diger','Başka günlerin orucu içindir. Âşûrâ günü oruç mekruhtur; Ramazan ve Kurban bayramı günlerinde haramdır.','Nafile','Sistânî, Tam İlmihal 1709, 1717, 1718']
],[
['ucgun','Her aydan üç gündür. İmam Mâlik ayın 1, 11 ve 21. günlerini tutardı; 13, 14 ve 15’i özellikle seçmek mekruhtur.','Mendup','Derdîr, eş-Şerhu’l-kebîr'],
['arefe','Kurban Bayramı’ndan önceki gün, hacda olmayanlar için. Hacda olana mekruhtur.','Mendup','Derdîr, eş-Şerhu’l-kebîr'],
['zilhicce','Zilhicce’nin birinden dokuzuna kadardır.','Mendup','Derdîr, eş-Şerhu’l-kebîr'],
['asure','Muharrem’in dokuzuncu ve onuncu günüdür. Onuncu gün daha faziletlidir.','Mendup','Derdîr, eş-Şerhu’l-kebîr'],
['muharrem','Muharrem ayının günleridir. Haram ayların en faziletlisi sayılır.','Mendup','Derdîr, eş-Şerhu’l-kebîr'],
['recsab','Recep ve Şaban aylarının günleridir.','Mendup','Derdîr, eş-Şerhu’l-kebîr'],
['diger','Başka günlerin orucu içindir. Ramazan Bayramı’nın ilk günü ile Kurban Bayramı’nın dört günü nafile oruç tutulmaz.','Nafile','İbn Ebî Zeyd, er-Risâle']
],[
['pzt','Her pazartesi ve perşembe tutulabilir. Peygamber Efendimiz (s.a.v.), ameller bu iki gün arz edilirken oruçlu olmayı sevdiğini söylemiştir.','Sünnet','Buhûtî, er-Ravdu’l-murbi‘; Tirmizî 747'],
['biyd','Hicrî ayın 13, 14 ve 15. günleridir. Her ay üç gün oruç, bu günlere denk getirilirse daha iyidir.','Sünnet','Buhûtî, er-Ravdu’l-murbi‘; Tirmizî 761'],
['sevval','Ramazan Bayramı’nın ilk gününden sonra altı gündür. Bayramın hemen ardından, arka arkaya tutmak daha iyidir.','Sünnet','Buhûtî, er-Ravdu’l-murbi‘; Müslim'],
['muharrem','Ramazandan sonra oruç için en faziletli aydır. Ayın istenen günlerinde tutulabilir.','Sünnet','Buhûtî, er-Ravdu’l-murbi‘; Müslim'],
['asure','Muharrem’in onuncu günüdür, dokuzuncu günle birlikte tutulur. Muharrem orucunun en kuvvetlisi budur.','Sünnet','Buhûtî, er-Ravdu’l-murbi‘; Müslim'],
['zilhicce','Zilhicce’nin birinden dokuzuna kadardır.','Sünnet','Buhûtî, er-Ravdu’l-murbi‘; Buhârî 969'],
['arefe','Kurban Bayramı’ndan önceki gün, hacda olmayanlar için.','Sünnet','Buhûtî, er-Ravdu’l-murbi‘; Müslim'],
['davud','Bir gün tutup bir gün tutmamaktır. Nafile oruçların en faziletlisidir.','Sünnet','Buhûtî, er-Ravdu’l-murbi‘; Buhârî 1976'],
['diger','Başka günlerin orucu içindir; Ramazan kazası varken nafile oruç tutulmaz. Yalnız recep, cuma ya da cumartesi orucu mekruh, iki bayram ile teşrik günlerinin orucu haramdır.','Nafile','Buhûtî, er-Ravdu’l-murbi‘']
]];
// Defterim ve "Kaza ve nafile" buradan okur. NFL.namaz.kusluk = {ad, mezhep:[0,1,2], nedir:{0:…}, hukum:{0:…}, kaynak:{0:…}}
// Metin mezhebe göre ayrıdır: NFL.namaz.kusluk.nedir[yolu()]. NFL.sira[mezhep] ve NFL.orucSira[mezhep] gösterilecek sıradır.
const NFL={namaz:{},oruc:{},sira:NFN.map(L=>L.map(x=>x[0])),orucSira:NFO.map(L=>L.map(x=>x[0]))};
for(const[T,L,A]of[['namaz',NFN,NFAD],['oruc',NFO,ORAD]]){for(const k in A)NFL[T][k]={ad:A[k],mezhep:[],nedir:{},hukum:{},kaynak:{}};
 L.forEach((l,m)=>l.forEach(([k,n,h,d])=>{const o=NFL[T][k];o.mezhep.push(m);o.nedir[m]=n;o.hukum[m]=h;o.kaynak[m]=d}))}
// Ad: eski kaydın sıra numarası da sabit ad da verilebilir. Caferîde teheccüde gece namazı denir
const nfAd=i=>{const k=NFK[i]||i;return k=='teheccud'&&yolu()==2?'Gece namazı':NFAD[k]};
// Küçük "i" düğmesi: kutunun altında tek açıklama açar, aynı anda yalnız biri açık kalır
function nedir(kutu,ad,x){// x: NFL.namaz.kusluk gibi bir kayıt
 const z=yolu(),b=document.createElement('button');b.className='nd';b.textContent='i';b.setAttribute('aria-label',`${ad}: nedir?`);b.setAttribute('aria-expanded','false');
 b.onclick=()=>{const g=kutu.parentNode,ac=b.getAttribute('aria-expanded')!='true';g.querySelectorAll('.np').forEach(e=>e.remove());g.querySelectorAll('.nd').forEach(e=>e.setAttribute('aria-expanded','false'));if(!ac)return;
  b.setAttribute('aria-expanded','true');const p=document.createElement('div');p.className='np';p.setAttribute('role','note');for(const[c,m]of[['b',ad],['p',x.nedir[z]],['p',`Hükmü: ${x.hukum[z]}.`],['small',`Kaynak: ${x.kaynak[z]}`]]){const e=document.createElement(c);e.textContent=m;p.append(e)}
  // Açıklama satırın sonuna konur, yanındaki kutu yerinden oynamaz
  const K=[...g.children],y=kutu.offsetTop,son=K.filter(e=>e.offsetTop==y).pop()||kutu;son.after(p);p.scrollIntoView({block:'nearest'})};
 kutu.append(b);return kutu}
