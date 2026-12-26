// Gece ekranı: gece ana ekranda tek satır, gündüz Dua'nın içinde. Adı yalnız GCAD'da yazar. Yedi gecelik içerik sırayla döner (GCA.gece, ayet.js); aynı gece sabittir. "Yakınını yeni kaybettiysen": Yakınım için listesinin başında.
// Yalnız Türkçe, Türkiye ve Hanefî (snVar). Âyetler GCA'da, ayet.js içinde. Hiçbir şey kaydetmez, saymaz, "affedildin" demez, duygu sormaz.
// En alttaki insan desteği ve 112 satırı kalır (Hakan 26 Aralık'ta bu hâliyle onayladı).
const GCAD='Gönül ferahlığı';
// S.gun yatsının ait olduğu gündür: gece yarısından sonra da değişmez. Dönen: [başlık, âyetten önceki söz, âyet, yeri, DUA numarası, duaya giriş, kısa söz]
const gcBu=()=>GCA.gece[Math.floor(Date.parse(S.gun)/864e5)%GCA.gece.length];
const gcVar=()=>snVar()&&typeof GCA!='undefined',gcGece=m=>S.n==4&&S.t==4&&(S.oz||m=='sor'||m=='oldu')&&gcVar();
// Küçük adım: vakit kılınmadıysa o vakit; kılındıysa iki rekât. İmsaktan güneşe, ikindiden sonra ve kerahatte nafile önerilmez; âdet gününde satır yok.
// Dönen: null ya da [yazı, 1 ise vaktin namazı]
const gcAdim=()=>{if(S.oz)return null;const n=S.n;
 if(n!=.5&&!S.d[n]){if(n==1&&yerGun().getDay()==5)return null;return n==4?['Yatsının vakti imsaka kadar sürüyor. Kılmadıysan onunla başlayabilirsin.',1]:[`${['Sabah','Öğle','İkindi','Akşam'][n]} namazının vakti girdi. Kılmadıysan onunla başlayabilirsin.`,1]}
 return n==0||n==2||kerahat()?null:['İstersen abdest al, iki rekât namaz kıl.',0]};
// 112 satırı küçük ve en alttadır, kaldırılmaz (Hakan 26-27 Aralık: kısa ve nötr olsun, kimseyi zan altında bırakmasın; kendine zarar sözü yazılmaz)
const GC112='Acil durumda 112’yi arayabilirsin.';
const gcSes=new Audio();gcSes.preload='none';let gcGitti=0,gcNo=18;
const gcSus=()=>{if(!gcSes.paused)gcSes.pause();const b=$('gcs');if(b)b.textContent='Anlamını dinle';sesDurum(1)};gcSes.onended=gcSus;
const gcCal=()=>{if(!gcSes.paused)return gcSus();gcSes.src=dYol(gcNo);$('gcs').textContent='Durdur';sesDurum(.4);gcSes.play().catch(e=>{if(e.name=='AbortError')return;gcSus();$('gcs').textContent='İnternet gerekli'})};
const gcAc=()=>{if(!gcVar())return;gcGitti=0;const a=gcAdim(),g=gcBu(),d=DUA[g[4]],O=$('gci');gcNo=g[4];
 O.innerHTML=`<h2 tabindex="-1">${g[0]}</h2>${g[1]?`<p>${g[1]}</p>`:''}<p class="gca">“${g[2]}”</p><p class="gcy">${g[3]}</p>
<section><p>${g[5]}</p><p class="gcr" lang="ar" dir="rtl" translate="no">${d[2]}</p><p>${d[1]}</p><p>${d[0]}</p><p class="gcy">${d[3]}</p><button id="gcs">Anlamını dinle</button></section>
<section><p>${g[6]} Dua etmek için abdest gerekmez.</p>${a?`<p>${a[0]}</p><button id="gck" class="ana">Kılacağım inşallah</button>`:''}</section>
<section><p>Yalnız değilsin. Bu gece ağır geliyorsa güvendiğin birini uyandır ya da ara.</p><p class="gcy">${GC112}</p><p class="gcy">Bu sayfayı din görevlisi okumadı. Duanın anlamı yapay sesle okunur.</p></section>`;
 if(S.n<4)O.querySelector('section:last-child p').firstChild.data='Yalnız değilsin. Ağır geliyorsa güvendiğin birini ara.';
 $('gcs').onclick=()=>{buzz(8);gcCal()};if(a)$('gck').onclick=()=>{if(a[1]){gcGitti=1;gcSus();$('gcd').close();S.b=0;S.t=S.n;kalk()}else{buzz(12);$('gck').textContent='Allah kolaylaştırsın. Telefonu bırakabilirsin'}};
 $('gcd').showModal();O.scrollTop=0;O.querySelector('h2').focus({preventScroll:true})};
$('gcb').onclick=()=>{gcSus();$('gcd').close()};$('gcd').addEventListener('close',()=>{gcSus();$('gci').replaceChildren()});
// Gündüz yolu: Dua'da "Kendim" ve "Dert, borç, sıkıntı" başlıklarının ilk duasının altında. Kapatınca aynı duaya dönülür
const gcDua=G=>{if(!gcVar()||dI||dSon||!['Kendim','Dert, borç, sıkıntı'].includes(DGR[dG]?.[0]))return;const g=dG,b=document.createElement('button');b.className='gcd_';b.textContent=GCAD;b.onclick=()=>{$('du').close();gcAc();geriAc('gcd',()=>{if(!gcGitti){dAc();dGit(g,0)}})};G.append(b)};
// Yakınım için içindeki ilk sayfa. "Aşama" ve yasın süresi yazılmaz; gerekçesi gece-ve-yas/OKU.md
const gcYas=O=>{O.innerHTML=`<h2 tabindex="-1">Yakınını yeni kaybettiysen</h2><p>Allah rahmet eylesin, sana da sabır versin.</p>
<h3>Ağlamak merhamettendir</h3><p>Peygamber Efendimiz (s.a.v.), oğlu İbrahim can verirken ağladı ve şöyle buyurdu:</p><p class="gca">“Göz yaş döker, kalp hüzünlenir. Ancak biz Rabbimizin razı olmayacağı bir şeyi söylemeyiz.”</p><p class="gcy">Buhârî 1303, Müslim 2315</p>
<h3>Söyleyecek söz bulamazsan</h3><p class="gcr" lang="ar" dir="rtl" translate="no">${GCA.istirca[2]}</p><p>${GCA.istirca[1]}</p><p class="gca">“${GCA.istirca[0]}”</p><p class="gcy">Bakara 156</p>
<h3>Günler geçerken</h3><p>Acının herkeste aynı olan bir sırası yoktur. Bir gün ağır basar, bir gün işine dönebilirsin. İkisi de olağandır.</p><p>Onun için hâlâ yapabileceklerin var: dua etmek, onun adına sadaka vermek, dostlarını arayıp sormak. Hepsi Yakınım için listesinde duruyor.</p>`;
 O.append(snDg('Onun için dua et',()=>{$('ykd').close();dBaslik('Vefat edenlerimiz')}));
 O.insertAdjacentHTML('beforeend',`<p style="margin-top:18px">Aylar geçtiği hâlde günlük işlerini yapamıyorsan bir hekime anlat.</p><p class="gcy">${GC112}</p><p class="gcy">Bu sayfayı din görevlisi okumadı.</p>`)};
if(S.il)ui();
