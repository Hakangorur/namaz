// Metinler Diyanet cevaplarından kısaltıldı. Dayanak: /mnt/project-files/simdi-ne-yapayim/KAYNAK.md. Kaynağa bakmadan değiştirme.
const SEHIV_ADIM=['Son oturuşta tahiyyâtı oku, sağa selâm ver.','Ara vermeden tekbirle secdeye var. Üç kere “Sübhâne rabbiye’l‑a‘lâ” de.','Tekbirle otur, tekbirle ikinci kez secdeye var. Yine üç kere söyle.','Tekbirle otur. Ettehiyyâtü, Allahümme salli, Allahümme bârik ve Rabbenâ dualarını oku.','Önce sağa, sonra sola selâm ver.'];
const SEHIV_NOT='Selâmdan sonra hatırladın ve namaza aykırı bir şey yapmadıysan hemen secde et. Konuştuysan, güldüysen, kıbleden döndüysen ya da vakit kalmadıysa sehiv secdesi düşer. Diyanet’e göre namazı yeniden kılman gerekmez. Yeniden kılmanı uygun gören Hanefî âlimleri de vardır.';
const DURUM=[
{g:'Abdest',ad:'Abdestim var mı, emin değilim',k:'Abdestinden şüphe eden kimse ne yapmalıdır?',n:{s:'Hangisinden eminsin?',c:[
 ['Abdest aldığımdan eminim',{h:'Abdestli sayılırsın',a:['Bozulduğundan yalnız şüphe ediyorsan yeniden abdest alman gerekmez.','Namazını kılabilirsin.'],not:['Kesin bilinen bir şey şüpheyle ortadan kalkmaz.']}],
 ['Abdestimin bozulduğundan eminim',{h:'Abdestsiz sayılırsın',a:['Sonradan aldığından emin değilsen yeniden abdest al.','Sonra namazını kıl.'],not:['Kesin bilinen bir şey şüpheyle ortadan kalkmaz.']}]]}},
{g:'Abdest',ad:'Bir yerim kanadı',k:'Diş eti kanaması abdesti bozar mı? ve Hemoroid kanamasından abdest bozulur mu?',n:{s:'Neren kanadı?',y:'Âdet, lohusalık ve makattan gelen kan bu soruya girmez.',c:[
 ['Bedenimdeki bir yara',{s:'Kan yaranın dışına aktı mı?',c:[
  ['Aktı',{h:'Abdestin bozuldu',a:['Yeniden abdest al.'],not:['<b>Şâfiî mezhebinde</b> kanama abdesti bozmaz.']}],
  ['Akmadı',{h:'Abdestin bozulmadı',a:['Çıktığı yerin dışına taşmayan kan abdesti bozmaz. Yeniden abdest alman gerekmez.']}]]}],
 ['Diş etim',{s:'Tükürüğünde ne kadar kan var?',c:[
  ['Yarısı kadar ya da daha çok',{h:'Abdestin bozuldu',a:['Yeniden abdest al.'],not:['<b>Şâfiî mezhebinde</b> diş eti kanaması abdesti bozmaz.']}],
  ['Yarısından az',{h:'Abdestin bozulmadı',a:['Yeniden abdest alman gerekmez.']}]]}]]}},
{g:'Abdest',ad:'İçime hep şüphe düşüyor',k:'Gusül veya abdest esnasında vesveseye düşen kişi ne yapmalıdır?',n:{h:'Abdestini ya da guslünü tekrarlaman gerekmez',a:['İçine doğan şüpheye uyma. Kendine bunun aslı olmadığını söyle.','Felak ve Nâs sûrelerini anlamını düşünerek oku.','Bu hâlden kurtulmak için Allah’a dua et.'],not:['<b>Seni çok yoruyorsa</b> bir ruh sağlığı uzmanına git. Diyanet de ihtiyaç olunca tedaviyi öneriyor.']}},
{g:'Namaz',ad:'Cemaatle kılarken abdestim bozuldu',k:'Cemaatle namaz kılan bir kimsenin abdesti bozulursa ne yapmalıdır?',n:{s:'Saftan çıkabiliyor musun?',c:[
 ['Çıkabiliyorum',{h:'Abdest al, namazını yeniden kıl',a:['Saftan çık, abdest al.','Namazını baştan kıl. Daha faziletli olan budur.'],not:['Kaldığın yerden devam etmenin de bir yolu vardır, ama şartları vardır. Onu 190’a sor.']}],
 ['Çok kalabalık, çıkamıyorum',{h:'Otur, namazın bitmesini bekle',a:['Oturup beklersin ya da kimsenin dikkatini dağıtmamak için namazdaymış gibi davranırsın.','Namaz bitince abdest al.','Namazını yeniden kıl.'],not:['<b>Kanama gibi</b> bazı mezheplere göre abdesti bozmayan bir hâlde, o mezhebe uyup namazını tamamlayabilirsin.']}]]}},
{g:'Namaz',ad:'Kaçıncı rekâttayım, bilemedim',k:'Namazda kaç rekât kıldığı konusunda tereddüt eden kimse ne yapmalıdır?',n:{s:'Bu şüphe daha önce de başına geldi mi?',y:'Ergenlikten bu yana.',c:[
 ['Hayır, ilk kez',{h:'Namazı yeniden kıl',a:['Bu namazı baştan kıl.'],not:['<b>İmama uyuyorsan</b> bu cevap sana göre değildir. Ne yapacağını 190’a sor.']}],
 ['Evet, ara sıra oluyor',{s:'Bir sayıya kanaatin daha kuvvetli mi?',c:[
  ['Evet',{h:'Kuvvetli kanaatine göre tamamla',a:['Hangi sayıya daha çok inanıyorsan onu esas al.','Namazını ona göre tamamla.'],not:['<b>İmama uyuyorsan</b> bu cevap sana göre değildir. Ne yapacağını 190’a sor.']}],
  ['Hayır, ikisi de aynı',{h:'Az olan sayıyı esas al',a:['Bir mi iki mi diyorsan bir say.','Kalan her rekâtın sonunda otur, tahiyyâtı oku.','Namazın sonunda sehiv secdesi yap.'],sehiv:1,not:['<b>İmama uyuyorsan</b> bu cevap sana göre değildir. Ne yapacağını 190’a sor.']}]]}]]}},
{g:'Namaz',ad:'Farzda ilk oturuşu unuttum',k:'Farz namazlarda ilk oturuşu unutan kimse namazını nasıl tamamlar?',n:{h:'Namazını tamamla, sehiv secdesi yap',a:['Namazını sonuna kadar kıl.','Son oturuşta sehiv secdesi yap.'],sehiv:1,not:['<b>Tam ayağa kalkmadan hatırladıysan</b> ve oturmaya daha yakınsan geri otur, tahiyyâtı oku. Ayakta durmaya daha yakınsan geri dönme, namazına devam et.','<b>İmama uyuyorsan</b> bu cevap sana göre değildir. Ne yapacağını 190’a sor.','<b>Unutmayıp bilerek bıraktıysan</b> namazı yeniden kılman gerekir.']}},
{g:'Namaz',ad:'Rekât eksikken oturup selâm verdim',k:'Son rekâtı kıldığını zannederek selâm veren kimse namazını nasıl tamamlar?',n:{s:'Selâmdan sonra konuştun mu, güldün mü ya da göğsünü kıbleden çevirdin mi?',c:[
 ['Hayır',{h:'Kalk, kalan rekâtları tamamla',a:['Hemen ayağa kalk.','Kalan rekâtları kıl.','Namazın sonunda sehiv secdesi yap.'],sehiv:1,not:['<b>İmama uyuyorsan</b> bu cevap sana göre değildir. Ne yapacağını 190’a sor.']}],
 ['Evet',{h:'Namazı baştan kıl',a:['Bu namazı baştan kıl.'],not:['<b>İmama uyuyorsan</b> bu cevap sana göre değildir. Ne yapacağını 190’a sor.']}]]}},
{g:'Namaz',ad:'Vitirde Kunut duasını unuttum',k:'Vitir namazında kunut duasını okumayı unutan kimse namazını nasıl tamamlar?',n:{h:'Namazına devam et, sehiv secdesi yap',a:['Rükûya gittiysen namazına devam et.','Rükûdan kalkınca okuduysan yeniden rükû yapma, secdeye git.','İki hâlde de namazın sonunda sehiv secdesi yap.'],sehiv:1,not:['<b>İmama uyuyorsan</b> bu cevap sana göre değildir. Ne yapacağını 190’a sor.']}},
{g:'Oruç',ad:'Oruçluyken unutup yedim',k:'Unutarak yemek içmek orucu bozar mı?',n:{h:'Orucun bozulmadı',a:['Hatırlayınca ağzındakini hemen çıkar.','Ağzını yıka.','Orucuna devam et.'],not:['Peygamber Efendimiz (s.a.v.), unutarak yiyenin orucunu tamamlamasını buyurdu. (Buhârî, Savm, 26)']}},
{g:'Yemin',ad:'Yemin ettim, tutamadım',k:'Kaç çeşit yemin vardır?, Yemin keffâreti nasıl yerine getirilir? ve Yemin keffâretini yerine getirmekten aciz olan kimse ne yapmalıdır?',n:{s:'Nasıl bir yemindi?',c:[
 ['“Yapacağım” ya da “yapmayacağım” dedim',{s:'On fakire yardım etmeye gücün yeter mi?',c:[
  ['Yeter',{h:'Şu üçünden birini yap',a:['On fakire birer fitre miktarı para ver. Bir fakire on ayrı günde de verebilirsin.','On yoksulu sabah akşam doyur.','On yoksulu giydir.']}],
  ['Yetmez, oruç tutabilirim',{h:'Üç gün oruç tut',a:['Üç günü ara vermeden, art arda tut.']}],
  ['İkisine de gücüm yetmiyor',{h:'İmkân bulunca yerine getir',a:['Keffâretini ertele. Borç olarak kalır.','İmkân bulduğun ilk anda yerine getir.']}]]}],
 ['Olmuş bir şeye, doğru sanarak yemin ettim',{h:'Keffâret gerekmez',a:['Yanıldığını anladıysan keffâret borcun yoktur.','Sık yemin etme alışkanlığın varsa bırakmaya çalış.']}],
 ['Bilerek yalan yere yemin ettim',{h:'Pişman ol, Allah’tan af dile',a:['Bir daha yapmamaya karar ver, Allah’tan af dile.','Bu yüzden biri hakkını kaybettiyse zararını öde, helallik iste.'],not:['Hanefî mezhebinde bu yemin keffâretle telafi edilmez. Büyük günahlardandır.']}],
 ['Boşamayla ya da eşimle ilgili bir sözdü',{h:'Bunu müftülüğe sor',a:['İl ya da ilçe müftülüğüne git ya da 190’ı ara.','Söylediğin sözü olduğu gibi anlat.'],not:['Böyle bir söze burada cevap vermiyoruz.']}]]}}
];
// Türkçe + Türkiye + Hanefî dışında: yalnız mezhebin iki kaynağında aynı olan cevaplar. Dayanak: dunya-dili/KAYNAK-yakinim-durum.md
const DURUM2=()=>{const{tdSor,tdBoz,tdK}=telAc,m=yolu(),R='er-Ravdu’l-murbi‘',L='Lum‘a',S='Şerâi‘',KF='Kuleynî, el-Kâfî',FK='Men lâ yahduruhu’l-fakîh',H=['Kudûrî','Nûru’l-îzâh'],IM=tdSor('İmama uyuyorsan bu cevap sana göre değildir.'),
 BAS={h:'Namazı baştan kıl',a:['Namazını baştan kıl.'],not:[IM]},ONCE='Selâm vermeden önce sehiv secdesi yap.',SONRA='Selâm verdikten sonra sehiv secdesi yap.',VAR={h:'Abdestin bozuldu',a:['Yeniden abdest al.']},YOK={h:'Abdestin bozulmadı',a:['Yeniden abdest alman gerekmez.']},SIK='Bu şüphe sana sık sık geliyorsa aldırma, abdestli sayılırsın.',
 OT={h:'Geri otur, namazına devam et',a:['Geri otur, tahiyyâtı oku.','Sonra kalk, namazına devam et.'],not:[tdSor(m?'Geri oturduysan sehiv secdesi gerekip gerekmediğini de öğren.':'Arada bir yerdeysen ne yapacağın değişir.'),IM]},
 KALK=(e,s)=>({h:'Kalk, kalan rekâtları tamamla',a:[e,s],sehiv:1,not:[IM]}),AZ=s=>({h:'Az olan sayıyı esas al',a:['Az olanı say ve namazını tamamla.',s],sehiv:1,not:[m==3?'Bu şüphe sana sık sık geliyorsa aldırma, yalnız selâmdan sonra sehiv secdesi yap.':'Selâm verdikten sonra gelen şüpheye aldırma.',IM]}),
 DEV=(a,x)=>({h:'Geri oturma, namazına devam et',a:['Namazını sonuna kadar kıl.',a],sehiv:1,not:[x||'',IM]}),b=tdBoz()[0][1];
return[
{g:'Abdest',ad:'Abdestim var mı, emin değilim',k:[['el-İhtiyâr','Buhârî 137'],['Minhâc','el-İknâ'],[S,L],['Risâle','Muhtasar-ı Halîl'],['Umde',R]][m],n:{s:'Hangisinden eminsin?',c:[
 ['Abdest aldığımdan eminim',m==3?{h:'Yeniden abdest al',a:['Abdestinin bozulup bozulmadığından şüphe edersen yeniden abdest al.'],not:[SIK]}:{h:'Abdestli sayılırsın',a:['Bozulduğundan yalnız şüphe ediyorsan yeniden abdest alman gerekmez.','Namazını kılabilirsin.']}],
 ['Abdestimin bozulduğundan eminim',{h:'Abdestsiz sayılırsın',a:['Sonradan aldığından emin değilsen yeniden abdest al.','Sonra namazını kıl.']}]]}},
{g:'Abdest',ad:'Bir yerim kanadı',k:[['Nûru’l-îzâh','el-İhtiyâr'],['Minhâc','Kifâyetü’l-ahyâr'],[S,'el-Urvetü’l-vüskâ'],['Muhtasar-ı Halîl','el-Kavânîn'],[R,'Delîlü’t-tâlib']][m],n:{s:'Neren kanadı?',y:'Âdet, lohusalık ve makattan gelen kan bu soruya girmez.',c:[
 ['Bedenimdeki bir yara',m==4?{s:'Çok mu kanadı?',c:[['Çok',VAR],['Az',YOK]]}:m?YOK:{s:'Kan yaranın dışına aktı mı?',c:[['Aktı',VAR],['Akmadı',YOK]]}],
 ['Diş etim',m==4?{s:'Çok mu kanadı?',c:[['Çok',VAR],['Az',YOK]]}:m?YOK:{s:'Tükürüğünde ne kadar kan var?',c:[['Yarısı kadar ya da daha çok',VAR],['Yarısından az',YOK]]}]]}},
{g:'Abdest',ad:'İçime hep şüphe düşüyor',k:[['Buhârî 137','Müslim 361'],['Buhârî 137','Müslim 361'],[FK,KF],['Risâle','Muhtasar-ı Halîl'],['Buhârî 137','Müslim 361']][m],n:{h:'Şüpheye aldırma',a:m==2?['Namazda sık sık şüpheye düşüyorsan şüpheye aldırma, namazına devam et.','Aldırmadıkça şüphe azalır.']:m==3?[SIK,'Yalnız şüphe yüzünden namazdan çıkma.']:['Abdestinin bozulduğunu kesin bilmedikçe abdestli sayılırsın.','Yalnız şüphe yüzünden namazdan çıkma.'],not:['Bu şüphe seni çok yoruyorsa yalnız kalma. Güvendiğin birine, gerekirse bir hekime anlat.']}},
{g:'Namaz',ad:'Cemaatle kılarken abdestim bozuldu',k:[['Kudûrî','el-İhtiyâr'],['Minhâc','Kifâyetü’l-ahyâr'],[S,L],['et-Telkîn','İbn Abdilber, el-Kâfî'],[R,'Delîlü’t-tâlib']][m],n:{h:'Abdest al, namazını yeniden kıl',a:['Namazdan çık, abdest al.','Namazını baştan kıl.'],not:[!m&&'Abdestin elinde olmadan bozulduysa da baştan kılman daha iyidir.']}},
{g:'Namaz',ad:'Kaçıncı rekâttayım, bilemedim',k:[H,['Minhâc','Kifâyetü’l-ahyâr'],[S,L],['Muhtasar-ı Halîl','Risâle'],[R,'Delîlü’t-tâlib']][m],n:[
 {s:'Bu şüphe daha önce de başına geldi mi?',c:[['Hayır, ilk kez',BAS],['Evet, ara sıra oluyor',{s:'Bir sayıya kanaatin daha kuvvetli mi?',c:[['Evet',{h:'Kuvvetli kanaatine göre tamamla',a:['Hangi sayıya daha çok inanıyorsan onu esas al.','Namazını ona göre tamamla.'],not:[IM]}],['Hayır, ikisi de aynı',{h:'Az olan sayıyı esas al',a:['Bir mi iki mi diyorsan bir say.','Son rekât olabilecek her rekâtta otur.','Namazın sonunda sehiv secdesi yap.'],sehiv:1,not:[IM]}]]}]]},
 AZ(ONCE),
 {s:'Hangi rekâtlarda şaşırdın?',c:[['Sabah, akşam ya da ilk iki rekât',{h:'Düşün, hatırlamazsan baştan kıl',a:['Biraz düşün, hatırlarsan namazına devam et.','Hatırlayamıyorsan namazını baştan kıl.'],not:[IM]}],['Üç mü, dört mü?',{h:'Dört say, sonra ihtiyat namazı kıl',a:['Bir yan ağır basıyorsa ona göre kıl.','İkisi de aynıysa dört say, selâm ver.','Sonra ayakta bir ya da oturarak iki rekât ihtiyat namazı kıl.'],not:[IM]}],['Başka bir durum',{h:'Bir bilene danış',a:[tdSor('Öteki şüphelerin her birinin ayrı yolu vardır.')]}]]},
 AZ(SONRA),AZ(ONCE)][m]},
{g:'Namaz',ad:'Farzda ilk oturuşu unuttum',k:[H,['Minhâc','el-İknâ'],[FK,KF],['Risâle','Muhtasar-ı Halîl'],['Umde',R]][m],n:{s:'Ne zaman hatırladın?',c:m==2?[
 ['Rükûya gitmeden önce',{h:'Geri otur, namazına devam et',a:['Geri otur, teşehhüdü oku.','Sonra kalk, namazına devam et.'],not:[IM]}],['Rükûya gittikten sonra',{h:'Namazına devam et',a:['Namazını tamamla, selâm ver.',SONRA],sehiv:1,not:[tdSor('Unuttuğun teşehhüdü nasıl tamamlayacağını da öğren.'),IM]}]]:m==3?[
 ['Ellerim ve dizlerim daha yerdeyken',OT],['Ellerim ve dizlerim yerden kalkınca',DEV(ONCE)]]:[
 [m?'Tam ayağa kalkmadan önce':'Oturmaya daha yakınken',OT],['Tam ayağa kalkınca',DEV(m?ONCE:'Son oturuşta sehiv secdesi yap.')]]}},
{g:'Namaz',ad:'Rekât eksikken oturup selâm verdim',k:[['Nûru’l-îzâh','el-İhtiyâr'],['el-İknâ','Buhârî 482'],[S,KF],['Risâle','Muhtasar-ı Halîl'],['Umde',R]][m],n:m==2||!m?{s:m?'Kıbleye arkanı döndün mü ya da abdestin bozuldu mu?':'Selâmdan sonra konuştun mu ya da göğsünü kıbleden çevirdin mi?',c:[['Hayır',KALK('Kalan rekâtları kıl.',m?SONRA:'Namazın sonunda sehiv secdesi yap.')],['Evet',BAS]]}:{s:'Ne zaman hatırladın?',c:[
 ['Kısa sürede',KALK(m==3?'Tekbir al, kalan rekâtları kıl.':'Kalan rekâtları kıl.',m==1?ONCE:SONRA)],['Uzun süre sonra',{...BAS,not:[m==3&&'Mescitten çıktıysan da baştan kılarsın.',IM]}]]}},
{g:'Namaz',ad:m?'Kunut’u unuttum':'Vitirde Kunut duasını unuttum',k:[H,['Minhâc','el-İknâ'],[S,FK],['Risâle','et-Telkîn'],['Umde',R]][m],n:[
 {h:'Namazına devam et, sehiv secdesi yap',a:['Rükûya gittiysen Kunut için geri dönme.','Namazın sonunda sehiv secdesi yap.'],sehiv:1,not:[IM]},
 {h:'Namazına devam et, sehiv secdesi yap',a:['Secdeye gittiysen Kunut için geri dönme.',ONCE],sehiv:1,not:['Bu cevap sabah namazındaki Kunut içindir.',IM]},
 {h:'Rükûdan sonra oku',a:['Rükûdan kalkınca Kunut’u oku.','Sonra namazına devam et.'],not:[tdSor('Vitir ve sabah namazında ne yapacağın değişir.')]},
 {h:'Sehiv secdesi gerekmez',a:['Namazına devam et.'],not:['Bu cevap sabah namazındaki Kunut içindir.']},
 {h:'Sehiv secdesi gerekmez',a:['Namazına devam et.'],not:['Bu cevap vitirdeki Kunut içindir.']}][m]},
{g:'Oruç',ad:'Oruçluyken unutup yedim',k:tdK[m],n:{h:b.h,a:b.a,not:b.n}},
{g:'Yemin',ad:'Yemin ettim, tutamadım',git:()=>telAc(['bas','yem'])}]},
snSeh=()=>KLK.find(x=>x.ad=='Sehiv secdesi').a()[1];
// İşte, okulda, uçakta: iki listenin de başına gelir. Dayanak: is-ucak/KAYNAK.md. T: Türkçe + Türkiye + Hanefî (Diyanet). Kaynağa bakmadan değiştirme.
const DURY=T=>{const m=yolu(),{tdSor}=telAc,k=(t,K)=>T?t:K[m],ISARET=['Dönebiliyorsan kıbleye dön.','Rükûda başını eğ, secdede biraz daha fazla eğ.'];return[
{g:'Yoğunken ve yoldayken',ad:'İşte ya da okuldayım, vakit bulamıyorum',k:k('Namazlar cem edilmek (birleştirilmek) suretiyle kılınabilir mi?',[['Nûru’l-îzâh','el-İhtiyâr','Buhârî 335 ve 597'],['Minhâc','Buhârî 335 ve 597'],['Kuleynî, el-Kâfî','Lum‘a','Men lâ yahduruhu’l-fakîh'],['Muhtasar-ı Halîl','Buhârî 335 ve 597'],['er-Ravdu’l-murbi‘','Delîlü’t-tâlib','Buhârî 335 ve 597']]),n:{s:'Namaza birkaç dakika ayırabilir misin?',c:[
 ['Ayırabilirim',{h:'Vaktin azsa önce farzı kıl',a:['Mescit şart değil, temiz bir yer yeter.',m==2?'Nâfileye vaktin kalmıyorsa farzı kıl.':'Sünnete vaktin kalmıyorsa farzı kıl.'],not:[!m&&'Vitir vaciptir. Onu da yatsıdan sonra, imsaktan önce kıl.']}],
 ['Ayıramıyorum',{h:'Önce kısa bir ara iste',a:['Öğretmeninden ya da iş yerindeki sorumludan birkaç dakika iste.','Molanı namaz vaktine denk getirmeye çalış.',...m==2?['Öğleyle ikindiyi gün batımına kadar arka arkaya kılabilirsin.','Akşamla yatsıyı gece yarısına kadar arka arkaya kılabilirsin.']:[]],
  not:[T?'Diyanet’e göre sınav ya da ameliyat gibi önemli bir mazeret varsa iki namaz birleştirilebilir. Şartlarını 190’a sor.':m==4?'Bırakamayacağın önemli bir iş varsa öğleyle ikindiyi ya da akşamla yatsıyı birleştirebilirsin. '+tdSor('Hangi işlerin buna girdiğini öğren.'):m!=2&&tdSor('İşin yüzünden iki namazı kendiliğinden birleştirme.')]}],
 ['Vakit çıktı, kılamadım',{h:'O namazı kaza et',a:['Fırsat bulunca hemen kaza et, sonraya bırakma.','Yarın için molanı namaz vaktine göre ayarla.']}]]}},
{g:'Yoğunken ve yoldayken',ad:'Uçakta ya da otobüsteyim',k:k('Ulaşım araçlarında farz veya nafile namazlar kılınabilir mi?',[['Nûru’l-îzâh','el-İhtiyâr'],['Ravzatü’t-tâlibîn','Kifâyetü’l-ahyâr'],['Kuleynî, el-Kâfî','Men lâ yahduruhu’l-fakîh','Sistânî'],['Tehzîbü’l-Müdevvene','Muhtasar-ı Halîl'],['er-Ravdu’l-murbi‘','Delîlü’t-tâlib']]),n:{s:'Vakit çıkmadan inip namazını kılabilir misin?',c:[
 ['Evet',{h:'İnince kıl',a:['İnince kıbleye dön, ayakta kıl.'],not:[T?'Diyanet’e göre yolculukta öğleyle ikindi, akşamla yatsı molada birleştirilebilir. Şartlarını 190’a sor.':m?'Yoldayken öğleyle ikindiyi, akşamla yatsıyı birleştirebilirsin. '+tdSor('Birleştirmenin şartları vardır.'):'Hanefî mezhebinde yolculuk için iki namaz birleştirilmez.']}],
 ['Hayır',{s:'Ayakta durup secde edebileceğin bir yer var mı?',y:'Otobüsteysen önce şoförden kısa bir mola iste.',c:[
  ['Var',{h:'Ayakta, kıbleye dönerek kıl',a:['Kıbleyi bir görevliye sor.','Rükûnu ve secdeni her zamanki gibi yap.','Araç yön değiştirirse sen de kıbleye dön.'],not:['Kemer ışığı yanarken ayağa kalkma.']}],
  ['Yok',{h:'Oturduğun yerde kıl',a:[...ISARET,...m==1?['İnince bu namazı yeniden kıl.']:[]],not:[m==3&&tdSor('Bu namazı inince yeniden kılman gerekebilir.')]}]]}]]}}
];};
// Şimdi ne yapayım?: Namaz Hocası'nda. Türkçe, Türkiye ve Hanefî (Diyanet) seçiliyken DURUM, ötekilerde DURUM2. Seçimler kaydedilmez.
const snVar=()=>true,trVar=()=>DIL=='tr'&&yolu()==0&&yerCc()=='TR',snD=()=>{const T=trVar();return[...DURY(T),...T?DURUM:DURUM2()]};let snY=[];
const snAd=L=>`<ol>${L.map(a=>`<li>${a}</li>`).join('')}</ol>`,snDg=(t,f)=>{const b=document.createElement('button');b.textContent=t;b.onclick=f;return b};
const snGit=y=>{snY=y;snYaz();buzz(8)},snGeri=()=>snY.length?snGit(snY.slice(0,-1)):$('snd').close();
const snYaz=()=>{const O=$('sno');O.replaceChildren();
 if(!snY.length){O.innerHTML='<h2 tabindex="-1">Şimdi ne yapayım?</h2><p class="yan">Başına geleni seç. Namazdayken telefona bakma, namazdan sonra ya da önceden oku.</p>';let g='';
  snD().forEach((d,i)=>{if(d.g!=g){g=d.g;const h=document.createElement('h3');h.textContent=g;O.append(h)}O.append(snDg(d.ad,d.git||(()=>snGit([i]))))});
  if(krVar()){const h=document.createElement('h3');h.textContent='Karar verirken';O.append(h,snDg('Hayırlı karar',()=>krAc()))}
  O.insertAdjacentHTML('beforeend',!trVar()?`<p class="kay">${MEZC[yolu()]}<br>${telAc.tdSor('Durumun burada yoksa bir bilene danış.')}<br>Metni henüz bir din görevlisi okumadı.</p>`:'<p class="kay">Cevaplar Diyanet’in yayımladığı fetvalardan kısaltıldı, Hanefî ölçüsüdür. Din görevlisi okumadı. Durumun burada yoksa 190’ı ara.</p>')}
 else{const T=trVar(),d=snD()[snY[0]];let n=d.n;for(const i of snY.slice(1))n=n.c[i][1];O.innerHTML=`<p class="yan">${d.ad}</p><h2 tabindex="-1">${n.s||n.h}</h2>`;
  if(n.s){if(n.y)O.insertAdjacentHTML('beforeend',`<p class="yan">${n.y}</p>`);n.c.forEach((c,i)=>O.append(snDg(c[0],()=>snGit([...snY,i]))))}
  else O.insertAdjacentHTML('beforeend',`${n.a?snAd(n.a):''}${n.sehiv?`<details><summary>Sehiv secdesi nasıl yapılır?</summary>${T?snAd(SEHIV_ADIM):snAd(snSeh().m)}${T?`<p class="yan">${SEHIV_NOT}</p>`:''}</details>`:''}${(n.not||[]).filter(Boolean).map(x=>`<p class="uy">${x}</p>`).join('')}${T?`<p class="kay">Kaynak: Diyanet Din İşleri Yüksek Kurulu, ${d.k} Bu bir hatırlatmadır, fetva değildir. Din görevlisi okumadı. Emin değilsen 190’ı ara.</p>`:telAc.tdKay(d.k).replace('"kcn"','"kay"')}`)}
 if(trVar()&&snY.length>2&&snD()[snY[0]].g=='Yemin'&&!snY[1])O.querySelector('.kay').before(snDg('Keffâretini hesapla',()=>telAc(['bas','yem',0])));
 const b=snDg('Geri',snGeri);$('snk').replaceChildren(b);O.scrollTop=0;O.querySelector('h2').focus({preventScroll:true})};
const snAc=()=>{if(!snVar())return;hKapa();geriAc('snd',()=>hocaAc());$('snd').showModal();snGit([])};
$('snd').addEventListener('cancel',e=>{if(snY.length){e.preventDefault();snGeri()}});
