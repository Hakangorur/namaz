// Metinler Diyanet cevaplarından kısaltıldı. Dayanak: /mnt/project-files/yakinim-icin/KAYNAK.md. Kaynağa bakmadan değiştirme.
// İsim, tarih, puan ve sevap sayısı bilerek yok. Tutar hesabı Telafi bölümünde.
const KONU=(()=>{const DK='Diyanet Din İşleri Yüksek Kurulu. Konu: ',
COCUK='<b>Mirasçılar arasında yaşı küçük çocuk varsa</b> onun payından hayır yapılmaz. Vasiyet bunun dışındadır.',
RIZA='Üçte biri aşan kısım için bütün mirasçıların rızası gerekir. Aralarında yaşı küçük olan varsa önce müftülüğe sor.',
FIDYE='Fidye yoksula verilir. Aileden birine vereceksen önce 190’a sor.',
HASTA='<b>Hastalığı hiç düzelmeden vefat ettiyse</b> borcu olup olmadığını önce 190’a sor.',
VEKIL='Gidecek kişinin daha önce hac yapmış olması tercih edilir. <b>Şâfiî mezhebinde</b> bu şarttır.';
return[
{g:'Geride bıraktığı',ad:'Borç, vasiyet ve miras',k:DK+'miras paylaşılmadan önce yapılacaklar; borçlu ölenin borcu; devir ve ıskat',n:{h:'Önce masraf ve borç, en son miras',y:'Bıraktığı maldan bu sırayla karşılanır.',is:['1. Cenaze masrafı','2. İnsanlara olan borcu. Mal yetmezse alacaklılara borçları oranında bölüştürülür.','3. Vasiyeti. Borçtan sonra kalan malın en çok üçte birinden karşılanır.','4. Kalan malın mirasçılara paylaştırılması'],not:[RIZA,COCUK,'Dindeki payları müftülüğe sor. Resmî paylar farklı olabilir, onu bir avukata sor.']}},
{g:'Onun için yapabileceklerin',ad:'Dua etmek',k:DK+'ibadetin sevabını ölmüş birine bağışlamak',n:{h:'Allah’tan onu bağışlamasını iste',a:['Ona rahmet dile, bağışlanması için dua et.','Kabir başında olman şart değildir. Nerede olursan dua edebilirsin.','İmkânın olursa ara sıra kabrini ziyaret etmen daha uygundur.']}},
{g:'Onun için yapabileceklerin',ad:'Sadaka vermek',k:DK+'hayrın sevabını ölmüş birine bağışlamak; yedinci ve kırkıncı gece; devir ve ıskat',n:{h:'Onun adına ihtiyacı olana verebilirsin',a:['Gücün yettiği kadar ver. Bir fakire ya da bir hayır kurumuna olabilir.','Belli bir günü beklemen gerekmez.'],not:['Annesi ansızın vefat eden biri, onun adına sadaka vereyim mi diye sordu. Peygamber Efendimiz (s.a.v.) “Evet” buyurdu. (Buhârî 2760)',COCUK]}},
{g:'Onun için yapabileceklerin',ad:'Dostlarını, akrabasını aramak',k:DK+'hayrın sevabını ölmüş birine bağışlamak. Hadis: Müslim 2552',n:{h:'Onun sevdiklerini unutma',a:['Dostlarına değer ver, bir ihtiyaçları varsa yardım et.','Akrabasıyla bağını sürdür.'],not:['Peygamber Efendimiz (s.a.v.), kişinin babasının dostlarıyla bağını sürdürmesini iyiliklerin en üstünlerinden saydı. (Müslim 2552)']}},
{g:'Onun için yapabileceklerin',ad:'Kur’an okumak',k:DK+'okunan Kur’an’ın sevabını ölmüş birine bağışlamak',n:{h:'Oku, sevabını ona bağışla',a:['Bildiğin sûreleri oku. Az da olabilir.','Allah’tan sevabını ona ulaştırmasını iste.'],not:['Diyanet’e göre bu caizdir ve ona faydası umulur. Bu konuda farklı düşünen âlimler de vardır.','Bu, onun namaz ya da oruç borcunun yerine geçmez.']}},
{g:'Onun için yapabileceklerin',ad:'Kurban kesmek',k:DK+'ölü kurbanı; miras paylaşılmadan önce yapılacaklar',n:{s:'Kurban kesilmesini vasiyet etti mi?',c:[
 ['Hayır',{h:'Kesmen gerekmez, istersen kesebilirsin',a:['Sevabını ona bağışlamak için kurban kesebilirsin.','Etinden sen de yiyebilirsin, fakirlere de verebilirsin.','Kurban yerine ihtiyacı olana yardım da edebilirsin.']}],
 ['Evet',{h:'Bıraktığı mal yetiyorsa kesilir',a:['Cenaze masrafı ve borçlardan sonra kalan malın en çok üçte birinden karşılanır.','Etin tamamını fakirlere dağıt.'],not:['Mal yetmiyorsa ne yapacağını müftülüğe sor.']}]]}},
{g:'Kalan ibadet borcu',ad:'Oruç borcu vardı',k:DK+'kaza edilemeyen oruç; devir ve ıskat; borçlu ölenin borcu; fidyenin kimlere verileceği',n:{s:'Fidye verilmesini vasiyet etti mi?',c:[
 ['Evet',{h:'Bıraktığı maldan fidyesini ver',a:['Kaza edemediği her gün için bir fidye hesapla.','Cenaze masrafı ve borçlardan sonra kalan malın en çok üçte birinden ver.','Mal yetmezse kalanını istersen kendi malından verebilirsin.'],not:[FIDYE,HASTA,RIZA]}],
 ['Hayır',{h:'Zorunlu değil ama tavsiye edilir',a:['Kaza edemediği her gün için bir fidye verebilirsin.','Kendi payından ya da kendi malından bağış olarak verebilirsin.'],not:[FIDYE,HASTA,COCUK,'<b>Şâfiî mezhebinde</b> vasiyet olmasa da fidyesi bıraktığı mirastan ödenir.']}]]}},
{g:'Kalan ibadet borcu',ad:'Namaz borcu vardı',k:DK+'devir ve ıskat',n:{h:'Diyanet’e göre namaz borcu parayla düşmez',a:['Onun adına ihtiyacı olana sadaka verebilirsin.','Bağışlanması için dua et.'],not:['Diyanet’e göre namaz için fidye verileceğine dair Kur’an’da ve sünnette delil yoktur. Sadakanın ise onun affına vesile olması umulur.','Diyanet, paranın fakirle elden ele dolaştırıldığı “devir” uygulamasını da dayanaksız sayar. Eski Hanefî kitaplarında ise vasiyet edilen namaz fidyesi ve devir anlatılır.','Namazı için fidye vasiyet ettiyse müftülüğe sor.',COCUK]}},
{g:'Kalan ibadet borcu',ad:'Zekât borcu vardı',k:DK+'zekâtını vermeden vefat eden; borçlu ölenin borcu; devir ve ıskat',n:{s:'Ödenmesini vasiyet etti mi?',c:[
 ['Evet',{h:'Bıraktığı maldan ödenir',a:['Cenaze masrafı ve insanlara olan borçları ayır.','Kalan malın en çok üçte birinden zekât borcunu öde.'],not:[RIZA]}],
 ['Hayır',{h:'Zorunlu değil ama tavsiye edilir',a:['Mirasçısıysan onun adına zekâtını kendi payından verebilirsin.','Böylece bu borçtan kurtulması umulur.'],not:[COCUK]}]]}},
{g:'Kalan ibadet borcu',ad:'Hacca gidememişti',k:DK+'hacca gidemeden vefat eden; yerine hac yapılmasını vasiyet eden; hacca gitmemiş kimsenin vekil olması',n:{s:'Yerine hac yapılmasını vasiyet etti mi?',c:[
 ['Evet, vasiyet etti',{h:'Yerine biri gönderilir',a:['Cenaze masrafı ve borçlardan sonra kalan malın üçte biri yetiyorsa vasiyeti yerine getirilir.','Yetmezse mirasçılar isterse tamamlar. Tamamlanmazsa paranın yettiği yerden biri gönderilir.','Bu da olmazsa o para mirasa katılmaz, onun adına sadaka verilir.'],not:[VEKIL,RIZA]}],
 ['Hayır, ama hac ona farzdı',{h:'Zorunlu değil ama tavsiye edilir',a:['Mirasçısıysan kendi malından onun adına hac yapabilirsin.','Böylece hac borcunun düşmesi umulur.'],not:[VEKIL]}],
 ['Hayır, farz mıydı bilmiyorum',{h:'Durumunu müftülüğe anlat',a:['Malını ve sağlığını anlat, hac ona farz olmuş mu öğren.','Müftülüğe gidebilir ya da 190’ı arayabilirsin.']}]]}},
{g:'Sana yük olmasın',ad:'Yedinci, kırkıncı, elli ikinci gece',k:DK+'yedinci, kırkıncı ve elli ikinci gece',n:{h:'Böyle bir görevin yok',a:['Dinimizde bu günlere bağlı bir merasim yoktur.','Onun için istediğin gün dua edebilir, hayır yapabilirsin.']}},
{g:'Sana yük olmasın',ad:'Gelenlere yemek vermek',k:DK+'cenaze sahiplerinin yemek ikram etmesi',n:{h:'Yemek hazırlamak sana düşmez',a:['Yemeği komşuların ve akrabaların getirmesi sünnettir. Yardım isteyebilirsin.','Helva ya da ekmek dağıtmak dinî bir gereklilik değildir.']}},
{g:'Sana yük olmasın',ad:'Ağlamak günah mı?',k:DK+'ölenin arkasından ağlamak ve yas tutmak',n:{h:'Hayır, ağlamak merhamettendir',a:['Peygamber Efendimiz (s.a.v.) de oğlu İbrahim vefat edince ağladı. (Buhârî 1303)','Caiz olmayan, bağırıp çağırmak ve üstünü başını yırtmaktır.'],not:['<b>Acın çok ağır geliyorsa</b> yalnız kalma. Güvendiğin birine, gerekirse bir hekime anlat.']}}
];})();
// Yakınım için: Kabir girişindeki düğme. Yalnız Türkçe, Türkiye ve Hanefî (Diyanet) seçiliyken görünür. S.ykn: miras adımlarından bitenler (bit bit), yalnız bu telefonda
const yaVar=()=>snVar();let yaY=[];
const yaGit=y=>{yaY=y;yaYaz();buzz(8)},yaGeri=()=>yaY.length?yaGit(yaY.slice(0,-1)):$('ykd').close();
const yaYaz=()=>{const O=$('yki'),ek=x=>O.insertAdjacentHTML('beforeend',x);O.replaceChildren();
 if(!yaY.length){ek('<h2 tabindex="-1">Yakınım için</h2><p class="yan">Allah rahmet eylesin. Acele etme, sana lazım olanı seç.</p>');let g='';if(typeof gcVar!='undefined'&&gcVar())O.append(snDg('Yakınını yeni kaybettiysen',()=>yaGit(['yas'])));
  KONU.forEach((d,i)=>{if(d.g!=g){g=d.g;const h=document.createElement('h3');h.textContent=g;O.append(h)}O.append(snDg(d.ad,()=>yaGit([i])))});
  ek('<p class="kay">Cevaplar Diyanet’in yayımladığı fetvalardan kısaltıldı, Hanefî ölçüsüdür. Din görevlisi okumadı. Durumun burada yoksa Alo 190 Fetva Hattı’nı ara.</p>')}
 else if(yaY[0]=='yas')gcYas(O);
 else{const d=KONU[yaY[0]];let n=d.n;for(const i of yaY.slice(1))n=n.c[i][1];ek(`<p class="yan">${d.ad}</p><h2 tabindex="-1">${n.s||n.h}</h2>${n.y?`<p class="yan">${n.y}</p>`:''}`);
  if(n.s)n.c.forEach((c,i)=>O.append(snDg(c[0],()=>yaGit([...yaY,i]))));
  else{if(n.is){n.is.forEach((t,i)=>{const b=snDg('',()=>{S.ykn=(S.ykn||0)^1<<i;sakla();buzz(8);b.setAttribute('aria-pressed',!!(S.ykn>>i&1));$('yks').hidden=!S.ykn});b.className='isa';b.innerHTML=`<i aria-hidden="true"></i><span>${t}</span>`;b.setAttribute('aria-pressed',!!((S.ykn||0)>>i&1));O.append(b)});ek('<p class="yan">Biten işe dokun. Yalnız bu telefonda kalır.</p>');const s=snDg('İşaretleri temizle',()=>{S.ykn=0;sakla();yaYaz()});s.id='yks';s.hidden=!S.ykn;O.append(s)}
   ek(`${n.a?snAd(n.a):''}${(n.not||[]).map(x=>`<p class="uy">${x}</p>`).join('')}<p class="kay">Kaynak: ${d.k}. Bu bir hatırlatmadır, fetva değildir. Din görevlisi okumadı. Emin değilsen Alo 190 Fetva Hattı’nı ara.</p>`)}}
 if(yaY.length==1&&!yaY[0])O.querySelector('.kay').before(snDg('Dindeki payları gör',()=>mrAc()));
 $('ykk').replaceChildren(snDg('Geri',yaGeri));O.scrollTop=0;O.querySelector('h2').focus({preventScroll:true})};
const yaAc=()=>{if(!yaVar())return;$('ka').close();geriAc('ykd',()=>$('kbr').click());$('ykd').showModal();yaGit([])};
$('ykd').addEventListener('cancel',e=>{if(yaY.length){e.preventDefault();yaGeri()}});
