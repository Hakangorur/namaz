// Özel durumlar: abdesti ve namazı bozanlar, sehiv secdesi, yolculuk. kolaylik.js'ten sonra yüklenir, bütün dillerde görünür.
// Dizi verilen yerde sıra yolu() ile aynıdır: Hanefî, Şâfiî, Caferî, Mâlikî, Hanbelî. Her hükmün iki kaynağı: istisna-konulari/KAYNAK.md
const isK=a=>'Kaynak: '+a[yolu()]+'.';
KLK[0].g='Hastalıkta ve yolculukta';
KLK.splice(KLK.length-1,1,{ad:'Yolculukta namaz',k:'ayakta',a:()=>[
 {h:'Yolcu sayılır mısın?',r:'ayakta',m:klSec(0,[
  [klD('Yaklaşık 90 kilometre uzağa gidiyorsan yolcu sayılırsın.','Yaklaşık 80 ile 90 kilometre uzağa gidiyorsan yolcu sayılırsın. Kesin ölçüyü bulunduğun yerdeki bir hocadan öğren.'),'Bir yerde on beş gün ya da daha çok kalmaya niyet edersen orada yolcu sayılmazsın.'],
  [klD('Yaklaşık 90 kilometre uzağa gidiyorsan yolcu sayılırsın.','Yaklaşık 80 ile 90 kilometre uzağa gidiyorsan yolcu sayılırsın. Kesin ölçüyü bulunduğun yerdeki bir hocadan öğren.'),'Bir yerde dört gün ya da daha çok kalmaya niyet edersen orada yolcu sayılmazsın. Giriş ve çıkış günlerin bu hesaba katılmaz.'],
  ['Gidiş dönüş yolun toplam en az 44 kilometreyse yolcu sayılırsın.','Bir yerde on gün kalmaya niyet edersen orada yolcu sayılmazsın.','Şoför ve kaptan gibi işi yolculuk olan, işi için çıktığı yolda namazını tam kılar.'],
  [klD('Yaklaşık 90 kilometre uzağa gidiyorsan yolcu sayılırsın.','Yaklaşık 80 ile 90 kilometre uzağa gidiyorsan yolcu sayılırsın. Kesin ölçüyü bulunduğun yerdeki bir hocadan öğren.'),'Bir yerde geceleriyle birlikte dört tam gün kalmaya niyet edersen orada yolcu sayılmazsın.'],
  [klD('Yaklaşık 90 kilometre uzağa gidiyorsan yolcu sayılırsın.','Yaklaşık 80 ile 90 kilometre uzağa gidiyorsan yolcu sayılırsın. Kesin ölçüyü bulunduğun yerdeki bir hocadan öğren.'),'Bir yerde dört günden çok kalmaya niyet edersen orada yolcu sayılmazsın.']]),
  nt:klNt([0,1,3,4].includes(yolu())?'Yolculuk hükmü, yaşadığın yerin son evlerini geçince başlar.':'Yolculuk hükmü, yaşadığın yer artık gözden kaybolunca ya da ezanı duyulmaz olunca başlar. Birçok merci gidişin tek başına en az 22 kilometre olmasını ister. Bir yerde on gün kalan şoförün ilk yolculuğunda hüküm değişebilir, ilmihaline bak.',yolu()?'Günah için çıkılan yolculukta namaz kısaltılmaz.':[])+' '+isK(['Kudûrî, Nûru’l-îzâh, Diyanet','Minhâc, el-İknâ','Şerâi‘, el-Urvetü’l-vüskâ, Sistânî','Risâle, el-Kâfî','er-Ravdu’l-murbi‘, Delîlü’t-tâlib'])},
 {h:'Dört rekâtı iki kıl',r:'secde',m:['Öğle, ikindi ve yatsının farzını iki rekât kıl.','Sabah iki, akşam üç rekât kalır.'],
  nt:klNt(['Hanefî mezhebinde yolcunun farzı iki rekâttır, bilerek dört kılması doğru değildir.','Bu bir kolaylıktır, istersen dört de kılabilirsin. Kısaltacaksan namaza başlarken buna niyet et.','Yolcunun böyle kılması gerekir. Mescid-i Harâm, Mescid-i Nebevî, Kûfe Mescidi ve Kerbelâ’da '+klD('Hz.','İmam')+' Hüseyin’in kabrinin çevresinde tam da kılınabilir.','Mâlikî mezhebinde böyle kılmak kuvvetli sünnettir.','Böyle kılmak daha faziletlidir. Namaza başlarken kısaltmaya niyet et. Vakti sen daha yola çıkmadan girdiyse o namazı tam kıl.'],'Kur’an, Nisâ 101.')+' '+isK(['Kudûrî, Nûru’l-îzâh','Minhâc, Kifâyetü’l-ahyâr','Şerâi‘, Lum‘a','el-Kâfî, et-Telkîn','er-Ravdu’l-murbi‘, Delîlü’t-tâlib'])},
 {h:'İmama uyarsan',r:yolu()%4>1?'ayakta':'kiyam',m:klSec(0,yolu()==2?'Yolcu olmayan imama uyarsan iki rekâtını kıl, selâm ver.':yolu()==3?'Yolcu olmayan imama uyup en az bir rekâtına yetişirsen dört rekât kıl.':'Yolcu olmayan imama uyarsan onunla birlikte dört rekât kıl.',[
  'Yolculukta da her namazı kendi vaktinde kıl.','Yoldayken öğleyle ikindiyi, akşamla yatsıyı birleştirebilirsin.','Yoldayken öğleyle ikindiyi, akşamla yatsıyı birleştirebilirsin.','Yoldayken öğleyle ikindiyi, akşamla yatsıyı birleştirebilirsin.','Yoldayken öğleyle ikindiyi, akşamla yatsıyı birleştirebilirsin.']),
  nt:klNt(['Hanefî mezhebinde yolculuk için iki namaz birleştirilmez. Hacda Arafat ve Müzdelife ayrıdır. Bir namazı vaktinde kılamayacaksan '+klD('müftülüğe','bir hocaya')+' sor. Yolcu olmayan imama, vakti çıkmamış namazda uyulur.','Sabah namazı birleştirilmez. Birleştirmenin şartlarını bir hocadan öğren.','Yolcunun, yolcu olmayan imama dört rekâtlı farzda uyması mekruhtur, namazı geçerlidir. Sabah namazı birleştirilmez.','Sabah namazı birleştirilmez. Birleştirmenin şartlarını bir hocadan öğren.','Sabah namazı birleştirilmez. Birleştirmenin şartlarını bir hocadan öğren.'])+' '+isK(['Nûru’l-îzâh, el-İhtiyâr, Merâkı’l-felâh','Minhâc, el-İknâ, TDV İslâm Ansiklopedisi','el-Muhtasaru’n-nâfi‘, Lum‘a, el-Urvetü’l-vüskâ','Muhtasar-ı Halîl, el-Kâfî, et-Telkîn','er-Ravdu’l-murbi‘, Umde'])}]});
KLK.unshift(
{g:'Abdest ve namaz',ad:'Abdesti ne bozar?',k:'ab0',a:()=>[
 {h:'Her zaman bozanlar',r:'ab0',m:['Küçük ya da büyük abdest ve yel çıkması abdesti bozar.','Yatıp derin uykuya dalmak, bayılmak ve aklın gitmesi de bozar.'],nt:'Bunlarda beş mezhep birleşir. Kur’an, Mâide 6. '+isK(['Kudûrî, Nûru’l-îzâh','Minhâc, Kifâyetü’l-ahyâr','Şerâi‘, Lum‘a','Risâle, Muhtasar-ı Halîl','er-Ravdu’l-murbi‘, Delîlü’t-tâlib'])},
 {h:'Mezhebine göre bozanlar',r:'ab2',m:klSec(0,[
  ['Bir yarandan çıkıp akan kan ya da irin bozar.','Ağız dolusu kusmak bozar.','Rükûlu ve secdeli namazda, yanındakinin duyacağı kadar gülmek de bozar.'],
  ['Karşı cinsten birinin tenine arada örtü olmadan dokunmak bozar. Eşin de buna girer.','Edep yerine elinin içiyle, örtüsüz dokunmak bozar.','Oturağını yere iyice yerleştirmeden uyumak da bozar.'],
  ['Gözünün görmediği, kulağının duymadığı bir uyku bozar.',...(kad_()?['Özür kanı (istihâze) da bozar.']:[])],
  ['Karşı cinsten birine şehvetle dokunmak bozar.',...(kad_()?[]:['Kendi erkeklik organına elinin içiyle, örtüsüz dokunmak bozar.']),'Ağır uyku bozar, hafif uyku bozmaz.'],
  ['Karşı cinsten birine şehvetle, örtüsüz dokunmak bozar.','Edep yerine elinle, örtüsüz dokunmak bozar.','Deve eti yemek ve bedenden çok kan ya da kusmuk çıkması da bozar.']]),
  nt:klNt(['Bir yere yaslanarak uyuduysan yeniden abdest alman daha ihtiyatlıdır.','Annen, kardeşin, çocuğun gibi hiçbir zaman evlenemeyeceğin yakınlarına dokunmak bozmaz.',kad_()?'Özür kanının az ya da çok olmasına göre yapılacaklar değişir. Bunu merciinin ilmihalinden öğren.':[],kad_()?'Kadının kendi edep yerine dokunmasında mezhepte farklı görüşler vardır. Bunu bir hocaya sor.':[],'Otururken ya da ayaktayken kısa bir an uyuklamak bozmaz. Cenaze yıkamak bozar.'],isK(['Kudûrî, Nûru’l-îzâh','Minhâc, Kifâyetü’l-ahyâr','Şerâi‘, Lum‘a',kad_()?'Risâle, Muhtasar-ı Halîl, el-Kavânîn':'Risâle, Muhtasar-ı Halîl','er-Ravdu’l-murbi‘, Delîlü’t-tâlib']))},
 {h:'Bozmayanlar ve şüphe',r:'ab5',m:klSec(0,[
  ['Yaranın dışına akmayan kan bozmaz.','Karşı cinse dokunmak tek başına bozmaz.'],
  ['Yaradan çıkan kan, kusmak ve namazda gülmek bozmaz.'],
  ['Yaradan çıkan kan, kusmak ve birine dokunmak bozmaz.'],
  ['Yaradan çıkan kan, kusmak ve namazda gülmek bozmaz.','Abdestinin bozulup bozulmadığından şüphe edersen yeniden abdest al.'],
  ['Az kan ve namazda gülmek bozmaz.']],yolu()==3?[]:'Abdest aldığından eminsen, yalnızca şüpheyle bozulmuş sayılmaz.'),
  nt:klNt([[],[],[],'Bu şüphe sana sık sık geliyorsa aldırma, abdestli sayılırsın.',[]])+(yolu()==3?' ':'')+isK(['Nûru’l-îzâh, el-İhtiyâr, Merâkı’l-felâh','Minhâc, Kifâyetü’l-ahyâr, el-İknâ','Şerâi‘, el-Urvetü’l-vüskâ','Muhtasar-ı Halîl, et-Telkîn, el-Kavânîn','er-Ravdu’l-murbi‘, Delîlü’t-tâlib'])}]},
{ad:'Namazı ne bozar?',k:'kiyam',a:()=>[
 {h:'Her zaman bozanlar',r:yolu()%4>1?'ayakta':'kiyam',m:['Namazla ilgisi olmayan bir sözü bilerek söylemek bozar.','Özrün yokken kıbleye arkanı dönmek bozar.','Görenin namazda olmadığını sanacağı kadar çok hareket etmek bozar.'],nt:'Abdestin bozulursa abdest almadan namaza devam edemezsin. Bunlarda beş mezhep birleşir. '+isK(['Nûru’l-îzâh, Diyanet İlmihali','Minhâc, Kifâyetü’l-ahyâr','Şerâi‘, Lum‘a','el-Kâfî, el-Kavânîn','er-Ravdu’l-murbi‘, Delîlü’t-tâlib'])},
 {h:'Mezhebine göre bozanlar',r:'ruku',m:klSec(0,[
  ['Unutarak da olsa konuşmak bozar.','Dışarıdan ağzına az bir şey alıp yemek de bozar.','Kendin duyacak kadar gülmek namazı bozar.'],
  ['Art arda üç büyük hareket, örneğin üç adım atmak bozar.','Bilerek az da olsa yemek içmek bozar.','Gülerken ağzından iki harf çıkarsa bozulur.'],
  ['Bilerek sesli gülmek ve dünya işi için bilerek ağlamak bozar.','Birçok âlime göre, bir mecburiyet yokken ellerini önünde bağlamak da bozar.','İki ya da üç rekâtlı farzda kaçıncı rekâtta olduğunu kestiremezsen namaz bozulur.'],
  ['Sesli gülmek bozar, gülümsemek bozmaz.','Bilerek az da olsa yemek içmek bozar.'],
  ['Unutarak da olsa konuşmak bozar.','Sesli gülmek bozar, gülümsemek bozmaz.','Farz namazda bilerek yemek içmek bozar.']]),
  nt:klNt(['Yanındakinin duyacağı kadar gülersen abdestin de bozulur.','Unutarak söylenen az söz bozmaz.','Yanlışlıkla konuşmak bozmaz, sehiv secdesi gerekir.','Unutarak söylenen az söz bozmaz, selâmdan sonra sehiv secdesi yapılır. İmama uyarken güldüysen ne yapacağını bir hocaya sor.',[]])+(yolu()==4?'':' ')+isK(['Nûru’l-îzâh, el-İhtiyâr, Diyanet İlmihali','Minhâc, Kifâyetü’l-ahyâr','Şerâi‘, Sistânî','Muhtasar-ı Halîl, el-Kâfî, el-Kavânîn','er-Ravdu’l-murbi‘, Delîlü’t-tâlib'])},
 {h:'Bozulduysa',r:'ab0',m:['Namazdan çık. Abdestin de bozulduysa abdest al.','Namazını baştan kıl.'],nt:klNt(['Abdestin elinde olmadan bozulduysa da baştan kılman daha iyidir. Kaynak: Kudûrî, el-İhtiyâr.',[],[],[],[]],'Unutmak ya da şaşırmak namazı her zaman bozmaz, Sehiv secdesi sayfasına bak.')}]},
{ad:'Sehiv secdesi',k:'secde',a:()=>[
 {h:'Ne zaman yapılır?',r:'otur',m:klSec(0,'Namazda unutunca ya da şaşırınca, namazın sonunda iki secde daha yaparsın.',[
  'Bir vâcibi unuttuysan ya da geciktirdiysen gerekir. İlk oturuşu ya da vitirde Kunut’u unutmak buna örnektir.',
  'İlk oturuştaki teşehhüdü ya da sabah namazında Kunut’u unuttuysan sünnettir.',
  'Teşehhüdü unuttuysan, yanlışlıkla konuştuysan ya da yanlış yerde selâm verdiysen gerekir.',
  'Fâtiha’dan sonraki sureyi ya da ilk oturuşu unuttuysan veya fazladan rekât kıldıysan sünnettir.',
  'İlk oturuş gibi bir vâcibi unuttuysan ya da fazladan rükû veya secde yaptıysan gerekir.']),
  nt:klNt([[],'Rükû ve secde gibi bir farzın yerini tutmaz, o farz da yapılır.','Teşehhüdü sonraki rekâtın rükûsundan önce hatırlarsan oturup okursun. Daha sonra hatırlarsan selâmdan sonra ne yapacağını merciinin ilmihalinden öğren.','Rükû ve secde gibi bir farzın yerini tutmaz, o farz da yapılır.','Rükû ve secde gibi bir farzın yerini tutmaz, o farz da yapılır.'])+(yolu()?' ':'')+isK(['Kudûrî, Nûru’l-îzâh','Minhâc, Kifâyetü’l-ahyâr','Şerâi‘, Sistânî','Muhtasar-ı Halîl, el-Kâfî','er-Ravdu’l-murbi‘, Delîlü’t-tâlib'])},
 {h:'Nasıl yapılır?',r:['otur','secde'],m:klSec(0,[
  ['Son oturuşta Tahiyyat’ı oku, sağa selâm ver.','Tekbirle iki secde yap.','Otur, Tahiyyat’ı, salavatları ve duayı oku. İki yana selâm ver.'],
  ['Son oturuşta teşehhüdü ve salavatı oku.','Selâm vermeden iki secde yap.','Sonra selâm ver.'],
  ['Selâmdan hemen sonra sehiv secdesine niyet et.','İki secde yap, her birinde zikrini söyle.','Sonra otur, teşehhüdü oku ve selâm ver.'],
  ['Bir şeyi eksik bıraktıysan secdeleri selâmdan önce yap.','Fazladan bir şey yaptıysan selâmdan sonra yap.','İki secdenin ardından Tahiyyat’ı oku, selâm ver.'],
  ['Son oturuşta okuyacaklarını bitir.','Selâm vermeden iki secde yap.','Sonra selâm ver.']]),
  nt:klNt([[],[],'Secdede söylenecek söz: “Bismillâhi ve billâh, es-selâmü aleyke eyyühen-nebiyyü ve rahmetullâhi ve berekâtüh”.','Hem eksik hem fazla varsa selâmdan önce yap.','Rekât eksikken selâm verdiysen önce eksiğini tamamla, selâm ver. Sonra iki secde yap, teşehhüdü oku ve yeniden selâm ver.'])+(yolu()>1?' ':'')+isK(['Nûru’l-îzâh, el-İhtiyâr, Diyanet','Minhâc, Kifâyetü’l-ahyâr','Lum‘a, el-Urvetü’l-vüskâ, Sistânî','Muhtasar-ı Halîl, el-Kâfî','er-Ravdu’l-murbi‘, Delîlü’t-tâlib'])},
 {h:'Kaçıncı rekâttasın?',r:'ayakta',m:klSec(0,[
  ['Bu şaşırma ilk kez oluyorsa namazını baştan kıl.','Sık sık oluyorsa güçlü kanaatine uy.','Bir kanaatin yoksa az olanı say, sonunda sehiv secdesi yap.'],
  ['Az olanı say ve namazını tamamla.','Selâmdan önce sehiv secdesi yap.'],
  ['Sabah ve akşam namazında ya da ilk iki rekâtta şaşırdıysan ve hatırlayamıyorsan namazını baştan kıl.','Üç mü dört mü diye şaşırdıysan ve bir yana karar veremiyorsan dört say, selâm ver. Sonra ayakta bir ya da oturarak iki rekât ihtiyat namazı kıl.'],
  ['Az olanı say ve namazını tamamla.','Selâmdan sonra sehiv secdesi yap.'],
  ['Az olanı say ve namazını tamamla.','Sonunda sehiv secdesi yap.']]),
  nt:klNt(['Az olanı saydığında, son rekât olabilecek her rekâtta otur.','Selâm verdikten sonra gelen şüpheye aldırma.','Bir yan ağır basıyorsa ona göre kıl. Öteki şüphelerin her birinin ayrı yolu vardır, merciinin ilmihaline bak.','Bu şüphe sana sık sık geliyorsa aldırma, yalnız selâmdan sonra sehiv secdesi yap.','Selâm verdikten sonra gelen şüpheye aldırma.'])+' '+isK(['Kudûrî, Nûru’l-îzâh, Merâkı’l-felâh','Minhâc, Kifâyetü’l-ahyâr','Şerâi‘, Lum‘a','Muhtasar-ı Halîl, Risâle','er-Ravdu’l-murbi‘, Delîlü’t-tâlib'])}]});
