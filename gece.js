// Gece ekranı: gece ana ekranda tek satır, gündüz Dua'nın içinde. Adı yalnız GCAD'da yazar. Yedi gecelik içerik sırayla döner (GCA.gece, ayet.js); aynı gece sabittir. "Yakınını yeni kaybettiysen": Yakınım için listesinin başında.
// Bütün diller ve mezhepler (dunya-dili/KAYNAK-gece.md). Türkçe, Türkiye ve Hanefî dışındaki farklar gcL, gcAdim, gcAcil ve gcYas içinde. Âyetler GCA'da, ayet.js içinde. Hiçbir şey kaydetmez, saymaz, "affedildin" demez, duygu sormaz.
// Gece ekranında acil numara ve kişinin hâlini varsayan söz yazılmaz (Hakan, 31 Aralık: yaftalıyor). İnsan desteği cümlesi ve "Kime sorayım?" kalır.
const GCAD='Gönül ferahlığı';
// S.gun yatsının ait olduğu gündür: gece yarısından sonra da değişmez. Dönen: [başlık, âyetten önceki söz, âyet, yeri, DUA numarası, duaya giriş, kısa söz]
// Âyetsiz ülkelerde yalnız hadis duaları; Caferî'de yalnız Kur'an duaları (öteki hadisler Sünnî kitaplardandır). İkisi birdense ekran yoktur
const GCH=[['Derdini Allah’a aç','','','',10,'Peygamber Efendimiz (s.a.v.) Allah’a böyle sığınırdı:','Derdini Allah’a açmak, onu bir insana anlatmana engel değildir.'],
['Allah’ı an','','','',31,'Peygamber Efendimiz (s.a.v.) sıkıntılı anında böyle derdi:','Söz bulamazsan içinden yalnız “Allah’ım” de. O, kalbindekini bilir.'],
['Allah’ın rahmetini um','','','',9,'Peygamber Efendimiz’den (s.a.v.) sıkıntıda olanın duası olarak rivayet edilir:','İstediğini kendi sözlerinle de söyleyebilirsin.']];
const gcL=()=>(typeof GCA=='undefined'?yolu()==2?[]:GCH:yolu()==2?GCA.gece.filter(x=>x[4]!=10&&x[4]!=9):GCA.gece).filter(x=>DUA[x[4]]&&DGR.some(d=>d[1].includes(x[4])||x[4]<9||x[4]==11));
const gcBu=()=>{const L=gcL();return L[Math.floor(Date.parse(S.gun)/864e5)%L.length]};
const gcVar=()=>gcL().length>0,gcGece=m=>S.n==4&&S.t==4&&(S.oz||m=='sor'||m=='oldu')&&gcVar();
// Küçük adım: vakit kılınmadıysa o vakit; kılındıysa iki rekât. İmsaktan güneşe, ikindiden sonra ve kerahatte nafile önerilmez; âdet gününde satır yok.
// Dönen: null ya da [yazı, 1 ise vaktin namazı]
const gcAdim=()=>{if(S.oz)return null;const n=S.n;
 if(n!=.5&&!S.d[n]){if(n==1&&yerGun().getDay()==5)return null;return n==4?[yolu()?'Yatsıyı kılmadıysan onunla başlayabilirsin.':'Yatsının vakti imsaka kadar sürüyor. Kılmadıysan onunla başlayabilirsin.',1]:[`${['Sabah','Öğle','İkindi','Akşam'][n]} namazının vakti girdi. Kılmadıysan onunla başlayabilirsin.`,1]}
 return n==0||n==2||yolu()==2||kerahat()?null:['İstersen abdest al, iki rekât namaz kıl.',0]};
// Yalnız yas ve karar sayfalarında: kısa ve nötr (Hakan 26-27 Aralık; kendine zarar sözü yazılmaz)
const GC112='Acil durumda 112’yi arayabilirsin.';
// Türkiye dışında o ülkenin tek acil numarası (kime-ulke/acil.json, "can" alanı, iki yerden okundu). Listede olmayan ülkede numara yazılmaz
const GCN={DE:'112',AT:'144',FR:'15',BE:'112',NL:'112',GB:'999',US:'911',AU:'000',ID:'119',MY:'999',IN:'112',PK:'1122',BD:'999',EG:'123',SA:'997',AE:'998',IR:'115',AZ:'112',MA:'15',DZ:'14'};
const gcAcil=()=>{const c=yerCc(),n=c=='TR'?'112':GCN[c];
 return`<p class="gcy">${DIL=='tr'&&c=='TR'?GC112:n?`Acil durumda bu numarayı arayabilirsin: <bdi dir="ltr" translate="no">${n}</bdi>`:'Acil durumda bulunduğun yerin acil numarasını arayabilirsin.'}</p>`};
// "Kime sorayım?" geçişi (hatlar orada; o ülke ve dilde yoksa düğme de yok). Geri gelince bu sayfaya dönülür
const gcKimAd=()=>typeof kmVar!='undefined'&&kmVar()?'<button id="gckm">Kime sorayım?</button>':typeof kmUlk!='undefined'&&kmUlk()?`<button id="gckm" translate="no">${KML[DIL].t}</button>`:'',
 gcKim=()=>{gcSus();if(kmVar())kmAc();else kmUAc();$('gcd').close();geriAc('kmd',gcAc)};
const gcSes=new Audio();gcSes.preload='none';let gcGitti=0,gcNo=18;
const gcSus=()=>{if(!gcSes.paused)gcSes.pause();const b=$('gcs');if(b)b.textContent='Anlamını dinle';sesDurum(1)};gcSes.onended=gcSus;
const gcCal=()=>{if(!gcSes.paused)return gcSus();gcSes.src=dYol(gcNo);$('gcs').textContent='Durdur';sesDurum(.4);gcSes.play().catch(e=>{if(e.name=='AbortError')return;gcSus();$('gcs').textContent='İnternet gerekli'})};
const gcAc=()=>{if(!gcVar())return;gcGitti=0;const a=gcAdim(),g=gcBu(),d=DUA[g[4]],O=$('gci');gcNo=g[4];
 O.innerHTML=`<h2 tabindex="-1">${g[0]}</h2>${g[1]?`<p>${g[1]}</p>`:''}${g[2]?`<p class="gca">“${g[2]}”</p><p class="gcy">${g[3]}</p>`:''}
<section><p>${g[5]}</p><p class="gcr" lang="ar" dir="rtl" translate="no">${d[2]}</p><p>${d[1]}</p><p>${d[0]}</p><p class="gcy">${d[3]}</p><button id="gcs"${dVar(g[4])?'':' style="display:none"'}>Anlamını dinle</button></section>
<section><p>${g[6]}${yolu()==2?'':' Dua etmek için abdest gerekmez.'}</p>${a?`<p>${a[0]}</p><button id="gck" class="ana">Kılacağım inşallah</button>`:''}</section>
<section><p>Yalnız değilsin. Güvendiğin birini aramaktan çekinme.</p>${gcKimAd()}<p class="gcy">Metni henüz bir din görevlisi okumadı.${dVar(g[4])?' Duanın anlamı yapay sesle okunur.':''}</p></section>`;
 if($('gckm'))$('gckm').onclick=()=>{buzz(8);gcKim()};
 $('gcs').onclick=()=>{buzz(8);gcCal()};if(a)$('gck').onclick=()=>{if(a[1]){gcGitti=1;gcSus();$('gcd').close();S.b=0;S.t=S.n;kalk()}else{buzz(12);$('gck').textContent='Allah kolaylaştırsın. Telefonu bırakabilirsin'}};
 $('gcd').showModal();O.scrollTop=0;O.querySelector('h2').focus({preventScroll:true})};
$('gcb').onclick=()=>{gcSus();$('gcd').close()};$('gcd').addEventListener('close',()=>{gcSus();$('gci').replaceChildren()});
// Gündüz yolu: Dua'da "Kendim" ve "Dert, borç, sıkıntı" başlıklarının ilk duasının altında. Kapatınca aynı duaya dönülür
const gcDua=G=>{if(!gcVar()||dI!=dIlk()||dSon||!['Kendim','Dert, borç, sıkıntı'].includes(DGR[dG]?.[0]))return;const g=dG,b=document.createElement('button');b.className='gcd_';b.textContent=GCAD;b.onclick=()=>{$('du').close();gcAc();geriAc('gcd',()=>{if(!gcGitti){dAc();dGit(g,-1)}})};G.append(b)};
// Yakınım için içindeki ilk sayfa. "Aşama" ve yasın süresi yazılmaz; gerekçesi gece-ve-yas/OKU.md
const gcYas=O=>{O.innerHTML=`<h2 tabindex="-1">Yakınını yeni kaybettiysen</h2><p>Allah rahmet eylesin, sana da sabır versin.</p>
<h3>Ağlamak merhamettendir</h3>${yolu()==2?'<p>Peygamber Efendimiz (s.a.v.), oğlu İbrahim vefat edince ağladı ve şöyle buyurdu:</p><p class="gca">“Göz yaş döker, kalp hüzünlenir. Rabbimizi gazaplandıracak bir söz söylemeyiz.”</p><p class="gcy"><span>Kuleynî, el-Kâfî</span> · <span>Men lâ yahduruhu’l-fakîh</span></p>':'<p>Peygamber Efendimiz (s.a.v.), oğlu İbrahim can verirken ağladı ve şöyle buyurdu:</p><p class="gca">“Göz yaş döker, kalp hüzünlenir. Ancak biz Rabbimizin razı olmayacağı bir şeyi söylemeyiz.”</p><p class="gcy">Buhârî 1303, Müslim 2315</p>'}
${typeof GCA=='undefined'?'':`<h3>Söyleyecek söz bulamazsan</h3><p class="gcr" lang="ar" dir="rtl" translate="no">${GCA.istirca[2]}</p><p>${GCA.istirca[1]}</p><p class="gca">“${GCA.istirca[0]}”</p><p class="gcy">Bakara 156</p>`}
<h3>Günler geçerken</h3><p>Acının herkeste aynı olan bir sırası yoktur. Bir gün ağır basar, bir gün işine dönebilirsin. İkisi de olağandır.</p><p>Onun için hâlâ yapabileceklerin var: ${trVar()?'dua etmek, onun adına sadaka vermek, dostlarını arayıp sormak. Hepsi Yakınım için listesinde duruyor.':'dua etmek ve onun adına sadaka vermek gibi. Bunlar Yakınım için listesinde duruyor.'}</p>`;
 O.append(snDg('Onun için dua et',()=>{$('ykd').close();dBaslik('Vefat edenlerimiz',()=>{yaAc();yaGit(['yas'])})}));
 O.insertAdjacentHTML('beforeend',`<p style="margin-top:18px">Aylar geçtiği hâlde günlük işlerini yapamıyorsan bir hekime anlat.</p>${gcAcil()}<p class="gcy">Metni henüz bir din görevlisi okumadı.</p>`)};
if(S.il)ui();
