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
// Şimdi ne yapayım?: Namaz Hocası'nın son satırı. Yalnız Türkçe, Türkiye ve Hanefî (Diyanet) seçiliyken görünür. Seçimler kaydedilmez.
const snVar=()=>DIL=='tr'&&yolu()==0&&yerCc()=='TR';let snY=[];
const snAd=L=>`<ol>${L.map(a=>`<li>${a}</li>`).join('')}</ol>`,snDg=(t,f)=>{const b=document.createElement('button');b.textContent=t;b.onclick=f;return b};
const snGit=y=>{snY=y;snYaz();buzz(8)},snGeri=()=>snY.length?snGit(snY.slice(0,-1)):$('snd').close();
const snYaz=()=>{const O=$('sno');O.replaceChildren();
 if(!snY.length){O.innerHTML='<h2 tabindex="-1">Şimdi ne yapayım?</h2><p class="yan">Başına geleni seç. Namazdayken telefona bakma, namazdan sonra ya da önceden oku.</p>';let g='';
  DURUM.forEach((d,i)=>{if(d.g!=g){g=d.g;const h=document.createElement('h3');h.textContent=g;O.append(h)}O.append(snDg(d.ad,()=>snGit([i])))});
  O.insertAdjacentHTML('beforeend','<p class="kay">Cevaplar Diyanet’in yayımladığı fetvalardan kısaltıldı, Hanefî ölçüsüdür. Din görevlisi okumadı. Durumun burada yoksa 190’ı ara.</p>')}
 else{const d=DURUM[snY[0]];let n=d.n;for(const i of snY.slice(1))n=n.c[i][1];O.innerHTML=`<p class="yan">${d.ad}</p><h2 tabindex="-1">${n.s||n.h}</h2>`;
  if(n.s){if(n.y)O.insertAdjacentHTML('beforeend',`<p class="yan">${n.y}</p>`);n.c.forEach((c,i)=>O.append(snDg(c[0],()=>snGit([...snY,i]))))}
  else O.insertAdjacentHTML('beforeend',`${n.a?snAd(n.a):''}${n.sehiv?`<details><summary>Sehiv secdesi nasıl yapılır?</summary>${snAd(SEHIV_ADIM)}<p class="yan">${SEHIV_NOT}</p></details>`:''}${(n.not||[]).map(x=>`<p class="uy">${x}</p>`).join('')}<p class="kay">Kaynak: Diyanet Din İşleri Yüksek Kurulu, ${d.k} Bu bir hatırlatmadır, fetva değildir. Din görevlisi okumadı. Emin değilsen 190’ı ara.</p>`)}
 if(snY.length>2&&DURUM[snY[0]].g=='Yemin'&&!snY[1])O.querySelector('.kay').before(snDg('Keffâretini hesapla',()=>telAc(['bas','yem',0])));
 const b=snDg('Geri',snGeri);$('snk').replaceChildren(b);O.scrollTop=0;O.querySelector('h2').focus({preventScroll:true})};
const snAc=()=>{if(!snVar())return;hKapa();geriAc('snd',()=>hocaAc());$('snd').showModal();snGit([])};
$('snd').addEventListener('cancel',e=>{if(snY.length){e.preventDefault();snGeri()}});
