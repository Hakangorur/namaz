// Kabir ziyareti: selâm, Fâtiha ve İhlâs, Yâsin (oku ya da dinle), dualar.
// Ziyaret sayılmaz, isim sorulmaz. Dua yalnız Allah'a edilir. Hadis numaraları metinlerin altında yazar.
// S.ks: Yâsin'de kaldığı âyet, S.km: anlam açık mı
const KSEL=["السَّلَامُ عَلَيْكُمْ أَهْلَ الدِّيَارِ مِنَ الْمُؤْمِنِينَ وَالْمُسْلِمِينَ، وَإِنَّا إِنْ شَاءَ اللَّهُ لَلَاحِقُونَ، أَسْأَلُ اللَّهَ لَنَا وَلَكُمُ الْعَافِيَةَ","Esselâmü aleyküm ehled diyâri minel mü’minîne vel müslimîn. Ve innâ inşâallâhü lelâhikûn. Es’elüllâhe lenâ ve lekümül âfiyeh","Selâm size, ey bu diyarın mümin ve müslüman halkı. İnşallah biz de size katılacağız. Allah’tan bize ve size âfiyet dilerim."],
KDU=[["Onun için bağışlanma. Müslim 963, duanın başı",["اللَّهُمَّ اغْفِرْ لَهُ وَارْحَمْهُ وَعَافِهِ وَاعْفُ عَنْهُ وَأَكْرِمْ نُزُلَهُ وَوَسِّعْ مُدْخَلَهُ","Allâhümmağfir lehû verhamhü ve âfihî va’fü anhü ve ekrim nüzülehû ve vessi’ müdhaleh","Allah’ım, onu bağışla, ona merhamet et, ona âfiyet ver, onu affet. Onu güzel ağırla, yerini genişlet."],"Kadın için: Allâhümmağfir lehâ verhamhâ ve âfihâ va’fü anhâ ve ekrim nüzülehâ ve vessi’ müdhalehâ"],
["Bizden önce gidenler için. Haşr 10",[14,1]],["Anne baba ve bütün müminler için. İbrâhîm 41",[3,1]]];
const YSES=null; // Yâsin kaydındaki âyet başlangıçları (saniye); kayıt yoksa null
const DSVG='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500ZM15.500 9a4 4 0 0 1 0 6M18 6.500a7.500 7.500 0 0 1 0 11"/></svg>',KGER='<svg viewBox="0 0 24 24"><path d="M14.500 5.500 8 12l6.500 6.500"/></svg>';
let kNo=-1,kbCal=null,kT=0,kbGor=0;const KBS=new Audio();KBS.preload='none';
const kDua=x=>typeof x[0]=='number'?[DUA[x[0]][2],DUA[x[0]][1],DUA[x[0]][0]]:x;
const kSus=()=>{KBS.pause();clearInterval(kT);const v=kbCal;kbCal=null;kIsa(-1);if(v)sesDurum(1)};
const kIsa=(i,kay)=>{const L=[...$('kic').querySelectorAll('.ay_')];L.forEach((e,j)=>{e.classList.toggle('cal',i==j);i==j?e.setAttribute('aria-current','true'):e.removeAttribute('aria-current')});$('kic').querySelectorAll('[data-s]').forEach(d=>{const ac=kbCal&&kbCal.k==d.dataset.s;d.lastChild.textContent=ac?'Durdur':d.dataset.ad;d.setAttribute('aria-pressed',!!ac)});if(kay&&L[i])L[i].scrollIntoView({block:kNo==3?'start':'nearest',behavior:still?'auto':'smooth'})};
// Fâtiha ve İhlâs ekran açılınca, Yâsin ilk dinleyişte telefona kaydedilir; sonra kabristanda internetsiz çalar
const kDos=k=>k=='y'?'yasin.mp3':`s-${k}.mp3`,kYer={},kIndi={};
const kAl=async(k,indir)=>{if(kYer[k]||kIndi[k])return;kIndi[k]=1;try{const c=await caches.open('namaz-ses');let r=await c.match(kDos(k));if(!r&&indir){const y=await fetch(kDos(k));if(y.status==200){await c.put(kDos(k),y);r=await c.match(kDos(k))}}if(r)kYer[k]=URL.createObjectURL(await r.blob())}catch{}kIndi[k]=0};
const kCal=(k,bas=0)=>{const Y=k=='y'?YSES:SES[k].map(x=>x[0]),src=kYer[k]||kDos(k);kSus();sus();MZ.ayar('',0,.2);OZ.ayar('',0,.2);if(KBS.dataset.k!=src){KBS.src=src;KBS.dataset.k=src}
 kbCal={k,i:-1};sesDurum(.2);const s=bas?Math.max(0,Y[bas]-.1):0,git=()=>{KBS.currentTime=s};if(KBS.readyState)git();else KBS.addEventListener('loadedmetadata',git,{once:true});kIsa(k=='y'?bas:-1);
 KBS.play().then(()=>{kAl(k,1)}).catch(e=>{if(e.name=='AbortError')return;kSus();const d=$('kic').querySelector(`[data-s="${k}"]`);if(d)d.lastChild.textContent='İnternet gerekli'});
 if(k=='y')kT=setInterval(()=>{if(!kbCal||KBS.seeking||!KBS.currentTime)return;const i=Math.max(0,Y.findLastIndex(y=>KBS.currentTime>=y-.15));if(i!=kbCal.i){kbCal.i=i;S.ks=i;kIsa(i,!kbGor||Date.now()-kbGor>4000)}},150)};
KBS.onended=()=>{const k=kbCal?.k;kSus();if(k=='y'){S.ks=0;sakla()}};
const kDin=(k,ad)=>`<button class="dnl" data-s="${k}" data-ad="${ad}">${DSVG}<span>${ad}</span></button>`;
// Adımlar: 0 selâm, 1 Fâtiha ve İhlâs, 2 dua, 3 Yâsin. Girişte manzara bütün ekranı kaplar, adımlarda yukarı çekilir
const kabir=()=>{kSus();const G=$('kic'),Y=kNo==3,yy=S.ks?`Yâsin, ${S.ks+1}. âyetten devam`:'Yâsin oku';$('ka').classList.toggle('adim',kNo>=0);$('ka').style.setProperty('--k',Math.max(0,kNo));G.classList.toggle('mealsiz',Y&&!S.km);
 $('kno').innerHTML=kNo<0?'':[0,1,2,3].map(i=>`<i class="${i==kNo?'su':''}"></i>`).join('');
 G.innerHTML=kNo<0?`<h2>Kabir ziyareti</h2><p>“Kabirleri ziyaret edin, çünkü ölümü hatırlatır.”<small>Müslim 976</small></p>`
 :kNo==0?`<h2>Selâm ver</h2><p>Kabristana girince içinden ya da hafif sesle.</p>${okuma(KSEL)}<p class="not">Müslim 975</p>`
 :kNo==1?`<h2>Fâtiha ve İhlâs</h2><p>Oku, sevabını burada yatana bağışla.</p><p class="not">Kabirde bu sureleri okumak yaygın bir uygulamadır. Okumanın sevabının bağışlanabileceği, bazı âlimlerin görüşüdür.</p>${[0,1].map(k=>kDin(k,SUR[k].ad+(k?'’ı dinle':'’yı dinle'))+SUR[k].a.map(x=>okuma(x)).join('')).join('')}`
 :kNo==2?`<h2>Onun için dua et</h2><p>Dua yalnız Allah’a edilir. Burada yatan için O’ndan istenir.</p>${KDU.map(([ad,x,n])=>okuma(kDua(x),ad)+(n?`<p class="not">${n}</p>`:'')).join('')}<section class="oku"><h3>Kendi sözlerimizle. Âyet ya da hadis değildir</h3><p class="ok_">Allah’ım, okuduklarımı kabul et, sevabını ona ulaştır. Onu ve bütün geçmişlerimizi bağışla.</p></section><p class="not">Vefat edene dua etmek sahih hadislerde vardır. Müslim 963, 1631</p>`
 :`<h2>Yâsin</h2><p class="not">İsteğe bağlı. Kabir ziyaretinde Yâsin okumak yaygın bir âdettir. “Ölülerinize Yâsîn okuyun” rivayeti zayıftır ve kabirde okumaya özel değildir (Ebû Dâvûd 3121).${YSES?' Bir âyete dokunursan oradan çalar. Evde bir kez aç, kabristanda internetsiz de çalar.':''}</p><div id="kus"><div>${YSES?`<button data-s="y" data-ad="Dinle"><span>Dinle</span></button>`:''}<button id="kan" aria-pressed="${!!S.km}">Anlamı</button><button id="kba">Baştan</button></div></div><section class="oku"><p class="ar" lang="ar" dir="rtl">${SUR[0].a[0][0]}</p></section>${YSN.map((x,i)=>`<${YSES?'button':'div'} class="ay_">${okuma(x,`${i+1}`)}</${YSES?'button':'div'}>`).join('')}`;
 G.scrollTop=0;
 G.querySelectorAll('[data-s]').forEach(d=>d.onclick=()=>{const k=d.dataset.s;buzz(8);if(kbCal?.k==k)kSus();else{kbGor=0;kCal(k=='y'?k:+k,k=='y'?S.ks:0)}});
 if(Y){const L=[...G.querySelectorAll('.ay_')],git=i=>{L[i].scrollIntoView({block:'start'});L[i].scrollIntoView({block:'start'})};
  if(YSES)L.forEach((e,i)=>e.onclick=()=>{buzz(8);if(kbCal&&kbCal.i==i)kSus();else{kbGor=0;kCal('y',i)}});
  $('kan').onclick=()=>{const i=S.ks;S.km=S.km?0:1;buzz(8);sakla();G.classList.toggle('mealsiz',!S.km);$('kan').setAttribute('aria-pressed',!!S.km);if(i)git(i)};
  $('kba').onclick=()=>{buzz(8);kSus();S.ks=0;sakla();G.scrollTop=0};if(S.ks)git(S.ks)}
 const K=$('kdg'),d=(ad,f,s,et)=>{const b=document.createElement('button');b.innerHTML=ad;b.className=s;if(et)b.setAttribute('aria-label',et);b.onclick=f;K.append(b)};K.replaceChildren();
 if(kNo<0){d('Ziyarete başla',()=>kGit(0),'ana');d(yy,()=>kGit(3),'iki');d('Kapat',()=>$('ka').close(),'iki')}
 else{d('Kapat',()=>$('ka').close(),'cik');d(KGER,()=>kGit(kNo-1),'gri','Geri');Y?d('Âmin',()=>{sesle('dol');$('ka').close()},'ana'):d(kNo==2?'Yâsin oku':'Devam',()=>kGit(kNo+1),'ana')}
 for(const e of[G,K]){e.classList.remove('gir');void e.offsetWidth;e.classList.add('gir')}G.focus({preventScroll:true})};
const kGit=i=>{buzz(8);kNo=i;kabir();sesDurum()};
// Okurken yer kendiliğinden hatırlanır: en üstte görünen âyet
let kB=0;$('kic').addEventListener('scroll',()=>{if(kNo!=3||kbCal||kB)return;kB=setTimeout(()=>{kB=0;if(kNo!=3||kbCal)return;const G=$('kic'),L=[...G.querySelectorAll('.ay_')],y=$('kus').getBoundingClientRect().bottom+30;if(G.scrollTop+G.clientHeight>=G.scrollHeight-4)S.ks=0;else S.ks=Math.max(0,L.findIndex(e=>e.getBoundingClientRect().bottom>y));sakla()},250)},{passive:true});
for(const o of['touchmove','wheel'])$('kic').addEventListener(o,()=>kbGor=Date.now(),{passive:true});
$('kbr').onclick=()=>{kNo=-1;$('ka').showModal();kabir();sesDurum();kick();kAl(0,1);kAl(1,1);if(YSES)kAl('y')};
$('ka').addEventListener('close',()=>{kSus();clearTimeout(kB);kB=0;sakla();$('kic').replaceChildren();sesDurum();kick()});
