// Ezân-ı Şerif: isteyenin açıp dinlediği sayfa. Vakit bildirimi değildir, kendiliğinden çalmaz. Makamlar ve sazlar yalnız Türkçede; öteki dillerde yalnız ezanlar, Caferî yolunda hiç görünmez (dunya-dili/KAYNAK-ezan.md).
// Kayıtlar gerçek okuyucu ve gerçek saz; kaynak, lisans ve makam dayanağı KAYNAK.md'de. Ezan yapay sese okutulmaz.
// [dosya, ad, alt satır, süre (sn), not, kaydeden, kaynak adresi (düz yazı, tıklanmaz), lisans]
const EZP='Public Domain Mark 1.0',EZB='CC BY 4.0 (creativecommons.org/licenses/by/4.0)',EZ0='CC0',EZA='archive.org/details/',EZF='freesound.org/s/';
// Ezanlar: yalnız okuyanın kendisinin serbest bıraktığı, sözleri 12 cümlede 12 doğrulanan kayıtlar (KAYNAK.md). İzin veren müezzinin beş vakti gelirse buraya eklenir.
const EZL=[['Ezanlar',[
['ea-sabah','Sabah ezanı','Ahmed Khalaf',99,'“Namaz uykudan hayırlıdır” sözüyle.','Ahmed Khalaf','github.com/nandxorandor/Athan',EZB],
['ea-khalaf','Ezan','Ahmed Khalaf',143,'Sabah dışındaki vakitler için.','Ahmed Khalaf','github.com/nandxorandor/Athan',EZB],
['ea-azeez','Ezan','Aaqib Azeez',86,'Sabah dışındaki vakitler için.','Aaqib Azeez','commons.wikimedia.org/wiki/File:The_Adhan_-_Muslim_Call_to_Prayer_-_Aaqib_Azeez.mp3',EZ0],
['ea-hindistan','Yatsı ezanı','Moazzam Mirza, Hindistan',248,'Ahmedabad, 2013.','Moazzam Mirza',EZA+'IshaAzanByMoazzambegMirza07092013',EZP],
['ea-cuma','Cuma ezanı','Asim Javed, ülkesi kayıtta yazmıyor',195,'17 Mayıs 2024.','Asim Javed',EZA+'icr-friday-prayer-1st-adhan-17th-may-2024-9th-dhul-qadah-1445-by-asim-javed',EZ0]]],
['Sözsüz makamlar',[
['es-saba','Sabâ','Yaylı tanbur',83,'Sabah ezanının makamı. Hamza Zeytinoğlu çalıyor.','Xavier Serra',EZF+'115401',EZB],
['es-ussak','Uşşâk','Kanun',52,'Öğle ezanının makamı. Ruhi Ayangil çalıyor.','Xavier Serra',EZF+'115223',EZB],
['es-segah','Segâh','Ney',88,'Akşam ezanının makamı. Yavuz Akalın üflüyor.','Xavier Serra',EZF+'115615',EZB]]]];
const EZT=Object.fromEntries(EZL.flatMap(x=>x[1]).map(x=>[x[0],x])),ezE=EZL[0][1].length,ezVar=()=>DIL=='tr'||yolu()!=2,EZS=new Audio();EZS.preload='none';let ezK='',ezN=0,ezH=0,ezB=0;
const ezFon=sure=>{MZ.ayar('',0,sure||.8);OZ.ayar('',0,sure||.8)},ezD=s=>`${Math.floor(s/60)}.${String(Math.floor(s%60)).padStart(2,'0')}`;
const ezIsa=()=>{const c=!EZS.paused;for(const b of $('ezi').querySelectorAll('[data-e]')){const x=EZT[b.dataset.e],a=x[0]==ezK,t=a?EZS.currentTime:0;b.classList.toggle('su',a);b.classList.toggle('calar',a&&c);b.setAttribute('aria-pressed',a&&c);b.style.setProperty('--o',a?Math.min(1,t/x[3]):0);
 const u=b.querySelector('u'),y=a&&ezH?'İnternet gerekli':a&&ezB?'Açılıyor':a&&t>.5?ezD(Math.max(0,x[3]-t)):ezD(x[3]);if(u.textContent!=y)u.textContent=y}};
const ezSus=()=>{EZS.pause();ezB=0;ezIsa()};
const ezHata=()=>{if(!ezK||!EZS.getAttribute('src'))return;ezB=0;ezH=1;EZS.pause();ezIsa()};
const ezCal=k=>{if(k==ezK&&(!EZS.paused||ezB))return ezSus();KBS.pause();sus();buzz(8);const ezH0=ezH;ezH=0;ezB=1;if(k!=ezK||!EZS.getAttribute('src')||EZS.error||ezH0){ezK=k;EZS.src=k+'.mp3'}
 EZS.play().catch(e=>{if(e.name!='AbortError')ezHata()});ezIsa()};
EZS.addEventListener('error',ezHata);EZS.addEventListener('playing',()=>{ezB=0;ezIsa()});EZS.addEventListener('timeupdate',ezIsa);EZS.addEventListener('pause',ezIsa);EZS.addEventListener('ended',()=>{ezK='';ezIsa()});
// Ezanda tercî: Şâfiî ve Mâlikî yollarında kayıtların farkı yazılır
const ezTer=()=>({1:'<p class="not">Şâfiî mezhebinde şehadet cümlelerini önce alçak, sonra yüksek sesle söylemek sünnettir. Bu kayıtlarda yalnız yüksek sesli okuyuş duyulur.</p>',3:'<p class="not">Mâlikî mezhebinde ezanın başında iki tekbir vardır ve şehadet cümleleri daha yüksek sesle yeniden söylenir. Bu kayıtlar öyle değildir.</p>'}[yolu()]||'');
const ezYaz=()=>{const s=([k,a,m,,n])=>`<button data-e="${k}" aria-pressed="false"><svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="21"/><circle class="ol" cx="24" cy="24" r="21" pathLength="1"/><path class="ca" d="M19 15.500 34 24 19 32.500Z"/><path class="du_" d="M18 16h4v16h-4zM26 16h4v16h-4z"/></svg><span><b>${a}</b><small>${m}</small><i>${n}</i></span><u></u></button>`,
 L=i=>EZL[i][1].map(s).join(''),K=DIL=='tr'?EZL.flatMap(x=>x[1]):EZL[0][1],yl=t=>`<bdi translate="no">${t}</bdi>`;
 $('ezd').setAttribute('aria-label',ezE?'Ezân-ı Şerif':'Ezan makamları'); $('ezi').innerHTML=DIL!='tr'?`<h2 tabindex="-1">Ezân-ı Şerif</h2>${EZL[0][1].map(x=>s([x[0],x[1],x[0]=='ea-hindistan'?`${yl(x[5])}${/^(ar|ur|fa)$/.test(DIL)?'،':','} <span>Hindistan</span>`:yl(x[5]),0,!/^ea-(hindistan|cuma)$/.test(x[0])?x[4]:x[0]=='ea-hindistan'?yl('2013'):DIL=='az'?'17 Mayıs 2024':yl(new Date(2024,4,17).toLocaleDateString(DLK(),{day:'numeric',month:'long',year:'numeric'}))])).join('')}${ezTer()}
<p class="not">Kayıtlar dinlemek içindir, vaktin girdiğini bildirmez. Ezanların sözlerini yazılımla cümle cümle denetledik, bir din görevlisi henüz dinlemedi. Dinlemek internet ister.</p>
<details><summary>Kayıtlar ve lisans</summary><p>Ses düzeylerini eşitledik, küçülttük. Ezanları okuyanlar kayıtlarını kendileri paylaştı.</p>${K.map(([,a,,,,o,u,l])=>`<p><span>${a}</span>: ${yl(`${o}, ${l}. ${u}`)}</p>`).join('')}</details>`:`<h2 tabindex="-1">${ezE?'Ezân-ı Şerif':'Ezan makamları'}</h2>${ezE?L(0)+(yolu()==2?'<p class="not">Bu kayıtlar Caferî ezanı değildir.</p>':ezTer())+'<h3>Ezanın makamları</h3>':''}
<p class="alt_">Türkiye’de sabah ezanı genellikle sabâ, öğle uşşâk, ikindi rast, akşam segâh, yatsı hicaz makamında okunur. Bu bir gelenektir, dinin emri değildir.</p>
<h3>${EZL[1][0]}</h3><p class="alt_">Bunlar ezan değildir. Aynı makamlar, yalnız sazla.</p>${L(1)}
<h3>Başka ülkelerde</h3><p class="alt_">Suriye ve Mısır’da da makamla okunur. Sudan’da beş sesli diziler, Endonezya’da başka ezgi düzenleri duyulur.</p>
<p class="not">Kaynak: TDV İslâm Ansiklopedisi, Ezan maddesi. Fatih Koca, Ankara Üniversitesi İlahiyat Fakültesi Dergisi, 2015. Dünya için Mohamad Zatari, The Attic.</p>
<p class="not">${ezE?'Kayıtlar dinlemek içindir, vaktin girdiğini bildirmez. Ezanların sözlerini yazılımla cümle cümle denetledik, bir din görevlisi henüz dinlemedi. ':''}Sazların makamını ses ölçümüyle belirledik, bir musiki hocası henüz dinlemedi. Dinlemek internet ister.</p>
<details><summary>Kayıtlar ve lisans</summary><p>Ses düzeylerini eşitledik, küçülttük. Ezanları okuyanlar kayıtlarını kendileri paylaştı.</p>${K.map(([,a,m,,,o,u,l])=>`<p>${a}, ${m}: ${o}, ${l}. ${u}</p>`).join('')}</details>`;ezAlt()};
const ezAlt=()=>{
 const b=document.createElement('button');b.textContent=ezN?'Geri':'Kapat';b.className='tek';b.onclick=()=>$('ezd').close();$('ezk').replaceChildren(b);$('ezi').scrollTop=0;ezIsa();$('ezi').querySelector('h2').focus({preventScroll:true})};
const ezAc=kr=>{ezN=$('du').open;if(ezN){$('du').close();geriAc('ezd',dAc)}$('ezd').style.setProperty('--em',`url(manzara/g-${['sabah','ogle','ikindi','aksam','yatsi'][S.t]||'aksam'}.webp)`);$('ezd').showModal();kr?kqYaz():ezYaz();sesDurum()};
$('ezi').addEventListener('click',e=>{const b=e.target.closest('[data-e]');if(b)ezCal(b.dataset.e)});
$('ezd').addEventListener('close',()=>{EZS.pause();EZS.removeAttribute('src');ezK='';ezB=ezH=0;$('ezi').replaceChildren();sesDurum()});
