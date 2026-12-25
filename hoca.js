// Namaz Hocası: gerçekçi çizilmiş kişi, sesli anlatım, abdest, gusül, iki rekât namaz ve kısa sureler. index.html ve kible.js'ten sonra yüklenir.
// r: gösterilecek duruş (hoca/e-*.webp erkek, hoca/k-*.webp kadın). Birden çoksa sırayla gösterilir
const A_=[{h:'Ellerin',r:'ab0',s:'a0'},{h:'Ağzın ve burnun',r:'ab1',s:'a1'},{h:'Yüzün',r:'ab2',s:'a2',f:1},{h:'Kolların',r:'ab3',s:'a3',f:1},{h:'Başın',r:'ab4',s:'a4',f:1,ku:1},{h:'Ayakların',r:'ab5',s:'a5',f:1}];
const N_=[{h:'Niyet',r:'ayakta',s:'n0'},{h:'Başlama tekbiri',r:'tekbir',s:'n1',o:['tek']},{h:'Ayakta duruş',t:'kıyam',r:'kiyam',s:'n2',o:['sub']},{h:'Fâtiha ve bir sure',r:'kiyam',s:'n3',fa:1},{h:'Rükû',r:'ruku',s:'n4',o:['ruk']},{h:'Doğrulma',t:'kavme',r:'dogrul',s:'n5',o:['sem','reb']},{h:'Secde',r:'secde',s:'n6',o:['sec']},{h:'İkinci secde',r:['otur','secde'],s:'n7',o:['sec']},{h:'İkinci rekât',r:'kiyam',s:'n8'},{h:'Oturuş',t:'ka’de',r:'otur',s:'n9',o:['tah']},{h:'Salavatlar',r:'otur',s:'n10',o:['sal','bar']},{h:'Dua',r:'otur',s:'n11',o:['rab']},{h:'Selam',r:['otur','selamS','selamL'],s:'n12',o:['sel'],sl:1},{h:'Kaç rekât?',r:'ayakta',s:'n13'},{h:'Vitir',r:['tekbir','kiyam'],s:'n14',o:['ku1','ku2']}];
// Çizilmiş hareketler (hoca/*.mp4). secde2: oturuştan yeniden secdeye
const HRK_LISTE=['tekbir','kiyam','ruku','dogrul','secde','secde2','otur','selamS','selamL'].flatMap(x=>x=='secde2'?['e-'+x]:['e-'+x,'k-'+x]).concat(['ab0','ab1','ab2','ab3','ab4','ab5'].flatMap(x=>['e-'+x,'k-'+x]));
let hb='ev',hi=0,oa=-1,gizli=null,hNo_=0,hZm=0,hRes='';
const kad_=()=>S.cin==1,hYol=r=>`hoca/${kad_()?'k':'e'}-${r}.webp`,hHaz=(r,o)=>{for(const x of[].concat(r)){const i=new Image();i.src=hYol(x);const f=hFad(x,o);if(f)hFilm(f);o=x}};
// Anlatım: her cümlenin başladığı saniye ANL'de. Söylenen cümle öne çıkar.
const HA=new Audio();HA.preload='none';let hZ=0,hNo=0;
const cumle=i=>document.querySelectorAll('#hs span').forEach((b,j)=>b.classList.toggle('son',i>=0&&j>i));
const anlatSus=()=>{hNo++;clearInterval(hZ);HA.pause();cumle(-1)};
const anlat=(k,bit)=>{anlatSus();const Y=ANL[k];if(!Y||S.hs===0)return;const no=hNo;HA.src=`h-${k}.mp3`;cumle(0);HA.onended=()=>{if(no==hNo){anlatSus();bit?.()}};HA.play().then(()=>{if(no!=hNo)return;hZ=setInterval(()=>{let i=0;Y.z.forEach((z,j)=>{if(HA.currentTime>=z-.12)i=j});cumle(i)},90)}).catch(()=>{if(no==hNo)cumle(-1)})};
const gorunur=x=>x.replaceAll('Fatiha','Fâtiha');
const okuma=(x,ad)=>`<section class="oku">${ad?`<h3>${ad}</h3>`:''}<p class="ok_">${x[1]}</p><p class="ar" lang="ar" dir="rtl">${x[0]}</p><p class="an">${x[2]}</p></section>`;
// Resim sahnesi: yeni duruş hazır olunca eskisinin üstüne gelir. Önceki duruştan bu duruşa varan hareket çizilmişse (HRK) önce o kısa film oynar; ilk karesi önceki resim, son karesi yeni resimdir
const ON={tekbir:'ayakta',kiyam:'tekbir',ruku:'kiyam',dogrul:'ruku',secde:'dogrul',otur:'secde',selamS:'otur',selamL:'selamS',ab1:'ab0',ab2:'ab1',ab3:'ab2',ab4:'ab3'},HRK=new Set(HRK_LISTE);
let hP='';const hF_={};
const hFad=(r,once,tekrar)=>{if(still)return'';const k=kad_()?'k-':'e-',a=r=='secde'&&once=='otur'?'secde2':once==ON[r]||tekrar||/^ab/.test(r)&&once!=r?r:'';return a&&HRK.has(k+a)?k+a:''};
const hFilm=a=>hF_[a]||=fetch(`hoca/${a}.mp4`).then(x=>{if(!x.ok)throw 0;return x.blob()}).then(b=>URL.createObjectURL(b)).catch(()=>{delete hF_[a];return''});
const hY=r=>({secde:'85%',ab5:'72%',ruku:'45%'}[r]||(kad_()&&/^(kiyam|tekbir|ab)/.test(r)?'45%':'8%'));
// film hazır değilse ya da telefon oynatmazsa (düşük güç) beklenmez, yalnız resim gelir
const hVid=a=>!a?Promise.resolve():Promise.race([hFilm(a).then(u=>u&&new Promise(ok=>{const v=document.createElement('video');v.muted=v.playsInline=true;v.setAttribute('playsinline','');v.preload='auto';v.src=u;v.onloadeddata=()=>ok(v);v.onerror=()=>ok()})),new Promise(ok=>setTimeout(ok,900))]);
const hKoy=(r,tekrar)=>{const k=hNo_,y=hYol(r),K=$('hc');if(hRes==y&&!tekrar)return Promise.resolve();const e=new Image();e.alt='';e.src=y;return Promise.all([hVid(hFad(r,hP,tekrar)),(e.decode?e.decode():Promise.resolve()).catch(()=>{})]).then(([v])=>{if(k!=hNo_)return;const g=document.createElement('div'),a=e.cloneNode(),y0=hP&&v?hY(hP):hY(r),ek_=v&&hP==ON[r];hRes=y;hP=r;g.className='kare';g.style.setProperty('--y',y0);a.className='ar_';g.append(a,e);if(v){g.append(v);v.onended=()=>v.animate([{opacity:1},{opacity:0}],{duration:260,fill:'forwards'}).onfinish=()=>v.remove();v.play().catch(()=>v.remove())}K.append(g);
  const eski=[...K.children].slice(0,-1),sil=()=>eski.forEach(x=>x.remove());if(still){sil();return}
  if(v){void g.offsetWidth;g.style.setProperty('--y',hY(r))}g.animate([{opacity:0},{opacity:1}],{duration:ek_?160:480,easing:'ease-out'}).onfinish=sil})};
const hSahne=(r,tekrar)=>{hNo_++;clearInterval(hZm);$('hc').hidden=false;const L=[].concat(r);hKoy(L[0],tekrar);if(L.length<2)return;let i=0;const n=L.length;hZm=setInterval(()=>{i++;if(i>=n&&n<4){clearInterval(hZm);return}hKoy(L[i%n])},n>2?2600:3200)};
const OKI='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 5-7 7 7 7"/></svg>';
const dug=B=>{$('ogd').hidden=!B.length;$('ogd').replaceChildren(...B.map(([n,f,c,ad])=>{const b=document.createElement('button');if(ad){b.innerHTML=n;b.setAttribute('aria-label',ad)}else b.textContent=n;b.className=c;b.onclick=f;return b}))};
const hKapa=()=>$('og').close();
// bir önceki yere döner: adımda önceki adıma, ilk adımda ve listelerde bir üst ekrana, başlangıçta Bugün'e
const hGeri=()=>{if(hb=='ev')hKapa();else if(hb=='s'){if(oa>=0){oa=-1;gizli=null;hoca(1)}else hGit('ev')}else if(hi){hi--;hoca(1)}else hGit('ev')};
// boy abdesti: figür giyiniktir, adımları yalnız duruşla anlatır
const G_=[{h:'Temizlik',r:'ab0',s:'g0',nt:'Cünüplükten sonra, âdet ve lohusalık bitince gusül gerekir.'},{h:'Ağzın ve burnun',r:'ab1',s:'g1',f:1,nt:'Oruçluysan suyu yutmamaya dikkat et.'},{h:'Abdest',r:'ab3',s:'g2'},{h:'Bütün bedenin',r:'ab4',s:'g3',f:1}];
const seri=()=>hb=='a'?A_:hb=='g'?G_:N_,sKey=x=>kad_()&&ANL[x.s+'K']?x.s+'K':x.s;
const hGit=(b,i=0)=>{hb=b;hi=i;oa=-1;gizli=null;hoca(1)};
const hoca=yeni=>{const G=$('ogi'),D=$('og');if(yeni){sus();anlatSus()}D.className='h-'+(hb=='s'?oa<0?'sl':'su':hb=='ev'?'ev':'ad');const ad=hb!='ev'&&hb!='s';
 $('nok').hidden=!ad;$('hse').setAttribute('aria-pressed',S.hs!==0);
 if(hb=='ev'){G.innerHTML=`<h2>Namaz Hocası</h2><p id="hs">${ANL.karsi.m.map(x=>`<span>${x}</span>`).join(' ')}</p><div id="hev"><button><b>Abdest al</b><small>6 adım</small></button><button><b>Gusül al</b><small>Boy abdesti, 4 adım</small></button><button><b>Namaz kıl</b><small>İki rekât, sonra vitir</small></button><button><b>Kısa sureler</b><small>${SUR.length} sure, ezberle</small></button></div><div id="cin" role="group" aria-label="Tarif kime göre olsun?"><button aria-pressed="${!kad_()}">Erkek</button><button aria-pressed="${kad_()}">Kadın</button></div><p class="not">Tarif Hanefî uygulamasıdır. Metinleri ve kayıtları henüz bir din görevlisi denetlemedi. Anlatan ses yapaydır.</p>`;
  [...$('hev').children].forEach((b,i)=>b.onclick=()=>{sesle('isik');hGit('agns'[i])});[...$('cin').children].forEach((b,i)=>b.onclick=()=>{S.cin=i;sakla();[...$('cin').children].forEach((x,j)=>x.setAttribute('aria-pressed',j==i));hSahne('ayakta')});dug([['Bitir',hKapa,'iki']]);if(yeni){hSahne('ayakta');anlat('karsi')}}
 else if(ad){const L=seri(),x=L[hi],k=sKey(x);G.innerHTML=`<h2>${x.h}${x.t?` <small>${x.t}</small>`:''}</h2><p id="hs">${ANL[k].m.map(y=>`<span>${gorunur(y)}</span>`).join(' ')}</p>`+(x.f?`<p class="fr">${hb=='g'?'Guslün':'Abdestin'} farzlarından biridir.</p>`:'')+(x.nt?`<p class="not">${x.nt}</p>`:'')+(x.o||[]).map(y=>okuma(OK[y].slice(1),x.o.length>1||y.length>3?OK[y][0]:'')).join('')+(x.fa?'<button id="din"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500ZM15.500 9a4 4 0 0 1 0 6M18 6.500a7.500 7.500 0 0 1 0 11"/></svg><span>Dinle</span></button>'+SUR[0].a.map(y=>`<div class="ay_">${okuma(y)}</div>`).join('')+`<h3 class="ara_">Örnek kısa sure: ${SUR[2].ad}</h3>`+SUR[2].a.map(y=>okuma(y)).join(''):'');
  if(x.fa){$('din').onclick=()=>{if(calA<0){anlatSus();cal_(0,0,1)}else sus()}}
  $('nok').innerHTML=L.map((_,i)=>`<i class="${i<=hi?'y':''}"></i>`).join('');$('nok').setAttribute('aria-label',`${hi+1}. adım, toplam ${L.length}`);
  const son=hi==L.length-1,ileri=()=>{sesle('isik');hi++;hoca(1)};
  dug([son?null:['Bitir',()=>hGit('ev'),'cik'],[OKI,hGeri,'gri','Önceki adım'],son?hb=='a'?['Namaza geç',()=>hGit('n'),'ana']:['Bitir',()=>hGit('ev'),'ana']:['Devam',ileri,'ana']].filter(Boolean));
  if(yeni){hSahne(x.r);if(!son)hHaz(L[hi+1].r,[].concat(x.r).at(-1));anlat(k)}}
 else if(oa<0){G.innerHTML='<h2>Kısa sureler</h2><p>Dinle, tekrar et, sonra gizleyip dene.</p><div id="sl">'+SUR.map((x,i)=>`<button><svg viewBox="-22 -22 44 44" aria-hidden="true"><path d="${yld(19,.765)}" fill="${S.ez[i]?'#ffd98a':'none'}" stroke="#ffd98a" stroke-width="1.6"/></svg><span>${x.ad}<small>${x.a.length} âyet${S.ez[i]?', ezberinde':''}</small></span></button>`).join('')+'</div>';[...$('sl').children].forEach((b,i)=>b.onclick=()=>{oa=i;gizli=null;hoca(1)});dug([['Geri',hGeri,'iki']]);if(yeni)hSahne('otur')}
 else{$('hc').hidden=true;const x=SUR[oa];G.innerHTML=`<h2>${x.ad}</h2>${SES[oa]?'<button id="din"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500ZM15.500 9a4 4 0 0 1 0 6M18 6.500a7.500 7.500 0 0 1 0 11"/></svg><span>Dinle</span></button>':''}<p>${gizli?gizli.every(Boolean)?'Hepsi açıldı.':'Sıradaki âyeti içinden oku, sonra dokunup bak.':SES[oa]?'Bir âyete dokunursan yalnız onu duyarsın.':'Âyet âyet oku. Bu surenin sesi henüz yok.'}</p>`+x.a.map((y,i)=>`<button class="ay_${gizli&&!gizli[i]?' giz':''}" ${gizli&&!gizli[i]?`aria-label="${i+1}. âyeti göster"`:''}>${okuma(y)}</button>`).join('');
  if(SES[oa]){$('din').onclick=()=>calA<0?cal_(oa,0,1):sus();dinT()}isa();
  [...G.querySelectorAll('.ay_')].forEach((b,i)=>b.onclick=()=>{if(!gizli||gizli[i]){if(SES[oa])calA==i?sus():cal_(oa,i,0)}else{gizli[i]=1;sesle('isik');buzz(8);const y=G.scrollTop;hoca();G.scrollTop=y}});
  dug([['Geri',hGeri,'iki'],...(!gizli?[['Gizle, deneyeyim',()=>{gizli=x.a.map(()=>0);hoca(1)},'ana']]:gizli.every(Boolean)?[['Ezberledim',()=>{S.ez[oa]=1;sakla();sesle('dol');buzz([10,40,16]);oa=-1;gizli=null;hoca(1)},'ana']]:[['Göster',()=>{gizli=null;hoca(1)},'ana']])])}
 if(yeni){G.scrollTop=0;if(!still){G.classList.remove('gir');void G.offsetWidth;G.classList.add('gir')}}};
const hocaAc=(b='ev')=>{hb=b;hi=0;hRes=hP='';$('hc').replaceChildren();$('og').showModal();document.body.classList.add('dur');hoca(1);sesDurum()};$('nas').onclick=()=>hocaAc();
$('hse').onclick=()=>{S.hs=S.hs===0?1:0;sakla();$('hse').setAttribute('aria-pressed',S.hs!==0);if(S.hs){if(hb=='ev')anlat('karsi');else if(hb!='s')anlat(sKey(seri()[hi]))}else anlatSus()};
$('og').addEventListener('cancel',e=>{e.preventDefault();hGeri()});
$('og').addEventListener('close',()=>{sus();anlatSus();clearInterval(hZm);hNo_++;document.body.classList.remove('dur');sesDurum();ui();kick()});
document.addEventListener('visibilitychange',()=>{if(document.hidden){anlatSus();sus()}});
// resme dokununca hareket baştan gösterilir, yana çekince önceki ya da sonraki adıma geçilir
{const t=$('hc');let x=null,y=0;t.onpointerdown=e=>{x=e.clientX;y=e.clientY};t.onpointercancel=()=>x=null;t.onpointerup=e=>{if(x==null)return;const a=e.clientX-x,b=e.clientY-y;x=null;if(hb=='ev'||hb=='s')return;const L=seri();
 if(Math.abs(a)>46&&Math.abs(a)>Math.abs(b)*1.4){if(a<0&&hi<L.length-1){sesle('isik');hi++;hoca(1)}else if(a>0&&hi)hGeri()}else if(Math.abs(a)<10&&Math.abs(b)<10)hSahne(L[hi].r,1)}}
