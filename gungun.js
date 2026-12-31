// GÜN GÜN: son günlerin beş vakti ve Ramazan orucu bir listede durur, bir güne dokununca vakit vakit düzeltilir. Kapısı Kaza namazım ve Kaza orucum'un içindedir.
// S.gd = {gün: altı harf}. Harfler sabah, öğle, ikindi, akşam, yatsı, vitir: 1 vaktinde kılındı, 0 kazaya kaldı, 2 kazası kılındı, - bilinmiyor. Otuz gün saklanır, yedeğe girmez (boşlukları âdet gününü belli eder).
// S.od = tutulamayan Ramazan günleri, her biri S.ok'a bir gün ekler. Yedeğe girmez.
// Borcun kendisi yine S.bo ve S.ot'tadır; S.gd yalnız gösterir ve düzeltmeye yol verir.
const gdM=()=>S.gd&&typeof S.gd=='object'?S.gd:S.gd={},gdA=g=>gdM()[g]||'------',gunG=(g,n)=>anah(gunEk(new Date(g+'T12:00'),n));let gdS=0;
const gdY=(g,i,h)=>{const a=[...gdA(g)];a[i]=h;if(i==4)a[5]=!S.vi?'-':h!='2'?h:a[5]=='-'?'0':a[5];gdM()[g]=a.join('')},
 // Vitrin kazası: en yeni borçlu günün vitri kılınmış sayılır, geri alınınca döner
 gdV=n=>{if(gdS)return;const g=Object.keys(gdM()).sort().findLast(x=>gdA(x)[5]==(n>0?'0':'2'));if(g)gdY(g,5,n>0?'2':'0')},
 // Her çizimden önce: bugün S.d ve S.z'den, geçmiş S.ot'tan
 gdSyn=()=>{if(!S.il||!S.gun)return;const M=gdM(),e=gunG(S.gun,-30),O=new Set;for(const g in M)if(g<e||g>S.gun)delete M[g];for(let i=0;i<5;i++){const h=S.d[i]?'1':S.z[i]==1?'0':S.z[i]==2?'2':'-';if(gdA(S.gun)[i]!=h)gdY(S.gun,i,h)}
  for(const[g,i]of S.ot||[]){O.add(g+i);if(g<S.gun&&gdA(g)[i]!='0')gdY(g,i,'0')}for(const g in M)if(g<S.gun)for(let i=0;i<5;i++)if(M[g][i]=='0'&&!O.has(g+i))gdY(g,i,'-');
  const r=rmzS();if(S.od&&r)S.od=S.od.filter(g=>g>=r[0])};
// Son Ramazan ve günleri
const rmzS=()=>RMZ.findLast(y=>y[0]<=S.gun),rmzI=g=>RMZ.some(([b,n])=>g>=b&&guFark(g,b)<n),odV=g=>(S.od||[]).includes(g),odN=r=>(S.od||[]).filter(g=>g>=r[0]&&guFark(g,r[0])<r[1]).length,
 // Oruç düzeltmesi Ramazan'da ve bitişinden sonra kırk gün açıktır
 rmzA=()=>{const r=rmzS();return r&&guFark(S.gun,r[0])<r[1]+40?r:0},rmzL=r=>Array.from({length:Math.min(r[1],guFark(S.gun,r[0])+1)},(_,i)=>gunG(r[0],i)),
 orKoy=(g,h)=>{const v=S.or.includes(g),o=odV(g);if(h?v:o)return;if(h){if(o){S.od=S.od.filter(x=>x!=g);S.ok=Math.max(0,S.ok-1)}S.or=[...S.or,g].sort().slice(-400);ekle(6)}else{if(v){S.or=S.or.filter(x=>x!=g);cik(6)}S.od=[...S.od||[],g].sort();S.ok++}};
// Geri alma: işten önceki kayıtlar bütünüyle saklanır. geM = {soz, sn, iz}: iz değiştiyse (araya başka iş girdiyse) geri alma düşer
const GSN=['d','z','dun','bo','c','pn','esk','ara','bas','ot','hf','rv','ry','gd','od','ok','or','orK','os','oy','oz','ozB','ozT','kz','k','kg','kP','kr','krY','kv','df','da','hr'],
 snAl=()=>[JSON.stringify(GSN.map(k=>S[k]??0)),S.eskiC],snKoy=([a,c])=>{JSON.parse(a).forEach((v,j)=>S[GSN[j]]=v);S.eskiC=c;S.yk=S.kb=0},
 snIz=()=>JSON.stringify([S.gun,S.d,S.z,S.bo,S.ok,S.or.length,S.oz,S.ozT]);let geM=null;
const geVar=()=>geM&&(geM.iz==snIz()?geM:geM=null),geYaz=(soz,sn)=>{gdSyn();geM={soz,sn,iz:snIz()}},geAl=()=>{const x=geVar();if(!x)return;geM=null;snKoy(x.sn);bnL=[];otB=[];S.m=hal(S.t);buzz(10);sakla();ui()};
// Bir vaktin hâlini değiştirir. Önce borç olarak yazılır, sonra istenen hâle geçer; böylece her geçiş aynı yoldan yürür
const kzCik=(g,i)=>{const j=S.kz.findLastIndex(y=>y[0]==2&&y[1]==i&&(i==5||y[5]&&y[5][0]==g));if(j>=0){S.kz.push(...S.kz.splice(j,1));kazaGeri();return}
  const x=dfL().findLast(y=>y[1]=='k'+i+'b');if(x)dfEk(x[1],-1,x[0]);S.k[i]=Math.max(0,S.k[i]-1);S.bo[i]++;cik(5);if(i<5){S.ot.push([g,i,'-',1]);if(g==S.gun)S.z[i]=1}},
 gdKoy=(g,i,h)=>{const c=gdA(g)[i],bu=g==S.gun,eks=j=>S.bo[j]=Math.max(0,S.bo[j]-1);if(c==h||h=='-'&&c!='0')return 0;gdS=1;
  if(i==5){if(c=='2')kzCik(g,5);else if(c!='0')S.bo[5]++;if(h=='2')kazaYaz(5);else if(h!='0')eks(5);gdY(g,5,h);gdS=0;return 1}
  const w=gdA(g)[5];if(c=='2')kzCik(g,i);else if(c!='0'){if(c=='1'){cik(i);if(bu)S.d[i]=0}S.bo[i]++;if(bu)S.z[i]=1}
  let j=otBul(g,i);if(j<0){S.ot.push([g,i,'-',1]);j=S.ot.length-1}
  if(h=='2'){S.ot.push(...S.ot.splice(j,1));kazaYaz(i)}else if(h!='0'){S.ot.splice(j,1);eks(i);if(bu)S.z[i]=0;if(h=='1'){if(bu)S.d[i]=1;ekle(i)}}
  gdY(g,i,h);if(i==4&&S.vi){gdY(g,5,w);const y=h=='2'?w=='-'?'0':w:h;if(y!=w)gdKoy(g,5,y);if(y=='-')gdY(g,5,'-')}gdS=0;return 1};
// Uzun aradan sonra: "kazaya ekle" denince vakitler gün gün de yazılır. Boş vakit sayısı S.ara.v'dedir, en yeni günden geriye dağıtılır
const araOt=v=>v.forEach((n,i)=>{const e=gunG(S.gun,-30);for(let g=dunG();n>0&&g>=e;g=gunG(g,-1))if(gdA(g)[i]=='-'){S.ot.push([g,i,'-']);n--}});

// ÂDET GÜNLERİ: S.ozT = [[başladığı gün, bittiği gün, başladığı vakit, bittiği vakit], ...]. Süren kaydın bitişi boştur.
// Âdet içindeki vakit kazadan silinir; âdet dışında kalıp boş duran vakit kazaya yazılır. Başladığı vakit: Hanefî'de kaza edilmez; Şâfiî, Hanbelî ve Caferî'de kılınmadıysa kazada kalır; Mâlikî'de kendiliğinden dokunulmaz, sorması söylenir (KAYNAK.md)
const ozIc=(r,g,i)=>{const[b,e,bv,ev]=r;if(!b||g<b||e&&g>e)return false;if(e==g){if(ev==null)return null;if(i>=ev)return false}if(g==b){if(bv==null)return null;if(i<bv)return false;if(i==bv)return yolu()==0?true:yolu()==3?null:false}return true},
 // Oruç imsaktan akşama kadardır: akşamdan sonra başladıysa o günün orucu tamamdır, bittiği gün imsaktan sonra bittiği için sayılır
 ozOr=(r,g)=>!!r[0]&&!!r[1]&&g>=r[0]&&g<=r[1]&&!(g==r[0]&&r[2]>=3),
 ozGun=g=>(S.ozT||[]).find(r=>r[0]&&g>=r[0]&&(!r[1]?S.oz:g<r[1])),ozSur=()=>S.oz?(S.ozT||[]).findIndex(r=>!r[1]):-1,
 ozKoy=(k,R)=>{const n={sil:0,silV:0,ek:0,ekV:0,or:0},L=S.ozT||(S.ozT=[]),es=k<0?null:L[k],sur=!!es&&!es[1],e=gunG(S.gun,-30);if(S.ara){const v=araV();if(S.ara.g==S.gun)bosK().forEach(i=>v[i]--);araOt(v);v.forEach((x,i)=>{S.bo[i]+=x;if(i==4&&S.vi)S.bo[5]+=x});S.ara=0;gdSyn()}
  let g=[R[0],es?.[0]].filter(Boolean).sort()[0];if(g<e)g=e;
  for(;g<=S.gun;g=gunG(g,1))for(let i=0;i<5;i++){const c=gdA(g)[i],y=ozIc(R,g,i),o=es?ozIc(es,g,i):false,bas=g==R[0]&&i==R[2]&&yolu()&&yolu()!=3,w=gdA(g)[5]=='0';
   if(y&&c=='0'){n.sil++;if(i==4&&S.vi&&w)n.silV++;gdKoy(g,i,'-')}
   else if(y===false&&c=='-'&&S.sor&&(bas&&(g<S.gun||girdi(i))||o&&(g<S.gun||gecti(i)))){n.ek++;if(i==4&&S.vi)n.ekV++;gdKoy(g,i,'0');if(!bas)S.ot[otBul(g,i)].length=2}}
  const r=rmzS();if(r)for(const g of rmzL(r)){const a=ozOr(R,g),b=!!es&&ozOr(es,g);if(a&&!S.or.includes(g)&&!odV(g)){orKoy(g,0);n.or++}else if(!a&&b&&odV(g)){S.od=S.od.filter(x=>x!=g);S.ok=Math.max(0,S.ok-1);n.or--}}
  if(k<0)L.push(R);else L[k]=R;L.sort((a,b)=>a[0]<b[0]?-1:1);if(L.length>24)L.shift();
  if(!R[1]){S.oz=1;S.ozB=0;S.dun=[];if(S.m=='cevap')S.sonC=0}else if(sur){S.oz=S.ozB=0;S.bas=R[1]<S.gun?0:R[3]}else if(R[1]==S.gun)S.bas=Math.max(S.bas,R[3]);S.os=0;return n},
 // Aynı tarihte başka kayıt varsa olmaz
 ozCak=(k,R)=>(S.ozT||[]).some((x,j)=>j!=k&&x[0]&&(!x[1]||R[0]<x[1])&&(!R[1]||x[0]<R[1]));

// ---- ekran
const gi=()=>$('ggi'),ggD=(g,o)=>new Date(g+'T12:00').toLocaleDateString(DLK(),o),ggE=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e},ggB=(ad,f,c='')=>{const b=ggE('button',c,ad);b.type='button';b.onclick=f;return b},ggOk=(ad,f)=>{const b=ggB('',f,'ggd ggdo');b.append(ggE('span','',ad));b.insertAdjacentHTML('beforeend','<svg class="ggn" viewBox="0 0 10 18" aria-hidden="true"><path d="M1.500 1.500 8.500 9l-7 7.500"/></svg>');return b};
let gS='',gG='',gN=7,gSn=null,gO=[],oX=null,oD='';
// Dolu: vaktinde. Kesik çizgili: kazaya kaldı. İçi noktalı: kazası kılındı. Soluk: işaret yok
const HAL=[['1','Vaktinde kıldım'],['0','Kazaya kaldı'],['2','Kazasını kıldım']],HLD='M3.400-8.900A9.300 9.300 0 1 0 8.900 4.200 7.800 7.800 0 0 1 3.400-8.900Z',
 ggK=(i,h)=>`<svg class="ggs" viewBox="0 0 36 54" aria-hidden="true"><path d="${AR}" ${h=='0'?'fill="#ff8fa61f" stroke="#ffb3c1" stroke-width="3.2" stroke-dasharray="6 4.500"':h=='-'?'fill="#ffffff12" stroke="#ffffff52" stroke-width="1.4"':`fill="${CR[i]||'#8fa3d6'}" stroke="#fff" stroke-opacity=".55" stroke-width="1.4"`}/>${h=='2'?'<circle cx="18" cy="31" r="7" fill="#fff8ea"/>':''}</svg>`,
 ggH=h=>`<svg class="ggs" viewBox="-12 -12 24 24" aria-hidden="true"><path d="${HLD}" ${h==1?'fill="#ff9d4d" stroke="#ffe0bd" stroke-width=".8"':h==0?'fill="#ff9d4d1f" stroke="#ffb67d" stroke-width="1.6" stroke-dasharray="3 2.200"':'fill="#ffffff12" stroke="#ffffff52" stroke-width=".8"'}/></svg>`,
 orH=g=>S.or.includes(g)?1:odV(g)?0:-1,halS=h=>h=='-'?'İşaret yok':HAL.find(x=>x[0]==h)[1],
 // Sığmayan yazı: önce üst üste dizilir, yetmezse küçülür
 ggSig=e=>{cevHemen();const D=['iki_','ust','kck','cok_'];e.classList.remove(...D);if(!e.clientWidth)return;
 const tas=()=>{const R=document.createRange(),z=e.classList.contains('iki_');return[...e.querySelectorAll('.ggb b,.ggy,.sgw>b,.sgm button,.ggc button,.ggw button')].some(x=>{R.selectNodeContents(x);const g=Math.max(R.getBoundingClientRect().width,x.scrollWidth>x.clientWidth+1?x.scrollWidth:0),b=x.matches('.ggb b');return b?g>(z?2*x.clientWidth+1:x.clientWidth+2):g>x.clientWidth+1})};
 for(const k of['','iki_','ust','ust iki_','ust iki_ kck','ust iki_ kck cok_']){e.classList.remove(...D);if(k)e.classList.add(...k.split(' '));if(!tas())break}},
 ggA=s=>{gS=s;ggCiz();const d=$('gg');if(!d.open){d.showModal();buzz(8);ggSig(gi())}d.scrollTop=0},
 ggBit=()=>{if(gS=='gun'||gS=='oz'&&oD){const g=gS=='gun'?gG:'';gS=gS=='gun'?'liste':oD;ggCiz();if(g){const e=gi().querySelector(`[data-g="${g}"]`);e?.scrollIntoView({block:'center'});e?.focus({preventScroll:true})}return 1}return 0},
 ggAlt=(k,t)=>{const K=$('ggk'),T=$('ggt');K.textContent=k[0];K.onclick=k[1];K.className=t?'iki_':'';K.disabled=false;T.hidden=!t;T.className='ana';if(t){T.textContent=t[0];T.onclick=t[1];T.disabled=!!t[2]}},
 // Kalan borç: her seçimde yenilenir, seçimin sonucu görünür
 ggKal=t=>{const p=ggE('p','ggj');p.setAttribute('role','status');p.append(ggE('span','',t=='kn'?kalanK()<1?'Elhamdülillah, yazılı kazan yok':'Kaza namazı':S.ok?'Kaza orucu':'Yazılı kaza orucun yok'),...(t=='kn'?kalanK()<1:!S.ok)?[]:[ggE('b','',t=='kn'?`Kalan ${sayi(kalanK())} vakit.`:`Kalan ${sayi(S.ok)} gün.`)]);return p},
 // Yerleri değişmez: solda Geri al (değişiklik yoksa sönük), sağda Tamam
 ggGa=f=>{ggAlt(['Geri al',()=>{if(!gSn)return;snKoy(gSn);gSn=null;otB=[];buzz(10);ui();sakla();ggCiz()}],['Tamam',f]);$('ggk').disabled=!gSn},
 // Son işin sözü ve geri alma
 ggGe=()=>{const x=geVar();if(!x)return[];const d=ggE('div','ggg');d.setAttribute('role','status');const p=ggE('p');p.append(...x.soz.flatMap((s,i)=>i?[' ',ggE('span','',s)]:[ggE('span','',s)]));d.append(p,ggB('Geri al',()=>{geAl();ggCiz();$('ggh').focus()}));return[d]},
 ggCiz=()=>{const I=gi(),kap=()=>$('gg').close();I.className='g_'+gS;({liste:ggL,gun:ggG,or:ggR,oz:ggO})[gS](I,kap);ggSig(I)},
 ggL=(I,kap)=>{$('ggh').textContent='Gün gün';const G=Array.from({length:Math.min(gN,31)},(_,i)=>gunG(S.gun,-i)),R=rmzA()&&G.some(rmzI),b=ggE('div','ggb'),L=ggE('ul','ggl');I.style.setProperty('--n',R?6:5);b.setAttribute('aria-hidden','true');b.append(ggE('span'),...V.map(x=>ggE('b','',x)),...R?[ggE('b','','Oruç')]:[]);
  for(const g of G){const li=ggE('li'),e=ggB('',()=>{gG=g;gSn=null;geM=null;ggA('gun')},'ggr'),z=ggE('span','ggy',guFark(S.gun,g)<2?ddGun(g):ggD(g,{weekday:'long'})),a=gdA(g),o=ozGun(g);e.dataset.g=g;z.append(ggE('small','',ggD(g,{day:'numeric',month:'long'})));e.append(z);
   if(o&&!/[012]/.test(a.slice(0,5)))e.append(ggE('span','gga','Âdet günü'));else{V.forEach((v,i)=>{const k=ggE('i');k.innerHTML=ggK(i,a[i]);k.append(ggE('span','ggo',v),ggE('span','ggo',halS(a[i])));e.append(k)});if(R){const k=ggE('i');if(rmzI(g)){k.innerHTML=ggH(orH(g));k.append(ggE('span','ggo','Oruç'),ggE('span','ggo',['Tutamadım','Tuttum'][orH(g)]||'İşaret yok'))}e.append(k)}}
   e.insertAdjacentHTML('beforeend','<svg class="ggn" viewBox="0 0 10 18" aria-hidden="true"><path d="M1.500 1.500 8.500 9l-7 7.500"/></svg>');li.append(e);L.append(li)}
  const l=ggE('div','ggv');for(const[k,s]of[...HAL.map(([h,s])=>[ggK(9,h),s]),[ggK(9,'-'),'İşaret yok'],...R?[[ggH(1),'Tuttum'],[ggH(0),'Tutamadım']]:[]]){const x=ggE('span');x.innerHTML=k;x.append(ggE('span','',s));l.append(x)}
  I.replaceChildren(...ggGe(),ggE('p','kcn','Bir güne dokun, istediğin vakti düzelt.'),l,b,L,...gN<31?[ggB('Daha eskiler',()=>{const y=$('gg').scrollTop;gN+=7;ggCiz();$('gg').scrollTop=y},'ggd')]:[],...erk_()&&!S.oz?[]:[ggOk('Âdet günüm',()=>ozAc(ozSur(),'liste'))]);ggAlt(['Kapat',kap])},
 // Üç hâlden biri seçilir, seçilen hemen yazılır
 sgm=(ad,O,sc,f,dis)=>{const w=ggE('div','sgw'),b=ggE('b','',ad),d=ggE('div','sgm');b.id='sg'+gi().querySelectorAll('.sgw').length+Math.random().toString(36).slice(2,6);d.setAttribute('role','group');d.setAttribute('aria-labelledby',b.id);d.style.setProperty('--k',O.length);d.append(...O.map(([h,s,n])=>{const x=ggB(s,()=>f(h));if(O.length==3)x.insertAdjacentHTML('afterbegin',ggK(9,h));if(n){x.disabled=true;x.append(ggE('small','',n))}x.setAttribute('aria-pressed',h==sc);x.dataset.h=h;if(dis)x.disabled=true;return x}));w.append(b,d);return w},
 ggDe=(f,ad)=>{const sn=gSn||snAl();buzz(10);f();gSn=sn;otB=[];bnL=[];S.kb=0;S.m=S.b?S.m:hal(S.t);sesle('isik');ui();sakla();const y=$('gg').scrollTop,F=ad;ggCiz();$('gg').scrollTop=y;gi().querySelector(F)?.focus({preventScroll:true})},
 ggG=I=>{const g=gG,bu=g==S.gun,a=gdA(g),o=ozGun(g);$('ggh').textContent=ddGun(g);const E=[],T=ggD(g,{day:'numeric',month:'long',year:'numeric'});E.push(ggE('p','kcn',T),ggKal('kn'));if(o)E.push(ggE('p','ggu','Bu gün âdet günlerinin içinde. O vakitlerin namazı kaza edilmez.'));
  for(let i=0;i<5+S.vi;i++){const v=i==5,gir=!bu||girdi(v?4:i),gc=!bu||gecti(v?4:i);if(v&&!gc)continue;if(!gir){const w=sgm(KA[i],[],'',()=>{});w.lastChild.replaceWith(ggE('small','ggz','Vakti girmedi'));w.classList.add('sgk');E.push(w);continue}
   const w=sgm(KA[i],gc?HAL:HAL.slice(0,1),a[i],h=>ggDe(()=>{if(!gc&&a[i]=='1'){S.d[i]=0;cik(i)}else if(!gc){S.d[i]=1;ekle(i)}else if(a[i]!=h)gdKoy(g,i,h)},`[data-i="${i}"] [data-h="${h}"]`));w.dataset.i=i;E.push(w)}
  if(rmzA()&&rmzI(g))E.push(orSat(g,'Oruç'));
  if(!erk_()&&!o)E.push(ggOk(bu?'Bugün âdet günümdeyim':'O gün âdet günümdeydim',()=>ozAc(-1,'gun',g)));
  I.replaceChildren(...E);ggGa(()=>{gSn=null;ggBit()})},
 orSat=(g,ad)=>{const bu=g==S.gun,h=orH(g),w=sgm(ad,bu&&Date.now()<IF[1]&&h!=1?[['1','Tuttum','iftardan sonra'],['0','Tutamadım']]:[['1','Tuttum'],['0','Tutamadım']],h,x=>ggDe(()=>orKoy(g,+x),`[data-i="o${g}"] [data-h="${x}"]`));w.dataset.i='o'+g;return w},
 // Ramazan günleri: işaretlenmeyenler üstte. Sıra sayfa açılırken belli olur, dokununca yer değiştirmez
 ggR=(I,kap)=>{const r=rmzA();if(!r)return kap();$('ggh').textContent='Ramazan günlerin';const bos=rmzL(r).filter(g=>orH(g)<0&&g!=S.gun&&!ozGun(g)),W=g=>{const w=orSat(g,ggD(g,{day:'numeric',month:'long'}));w.firstChild.append(ggE('small','',guFark(S.gun,g)<2?ddGun(g):ggD(g,{weekday:'long'})));if(ozGun(g)){w.lastChild.replaceWith(ggE('small','ggz','Âdet günü'));w.classList.add('sgk')}return w};
  I.replaceChildren(...ggGe(),ggE('p','kcn','Tuttuğun ve tutamadığın günü işaretle. Tutamadığın gün kaza orucuna eklenir.'),ggKal('ko'),...gO.map(W),...bos.length>1?[ggB('Kalan günleri tuttum',()=>ggDe(()=>{for(const g of bos)S.or.push(g);S.or.sort();if(guFark(S.gun,r[0])>=r[1])S.oy=r[0]},'.sgm button'),'ggd')]:[]);
  ggGa(kap)},
 ggAc=(k,don)=>{gN=7;gSn=null;geM=S.b?null:geM;const r=rmzA();if(k=='or'&&r){const L=rmzL(r).reverse();gO=[...L.filter(g=>orH(g)<0&&!ozGun(g)),...L.filter(g=>orH(g)>=0||ozGun(g))]}ggA(k=='or'&&r?'or':'liste');if(don)geriAc('gg',don)},

 // Âdet sayfası: ne zaman başladı, ne zaman bitti. oX = {k: kayıt sırası, b, bv, e, ev, bt: bitti mi, bd, ed: takvim açık, gor: başlangıç soruları açık}
 ozAc=(k=-1,don='',g='')=>{const r=k<0?null:S.ozT[k],su=Math.floor(S.n);oD=don;oX=r?{k,b:r[0]||S.gun,bv:r[2],e:r[1]||S.gun,ev:r[1]?r[3]:su,bt:1,gor:!!r[1]}:{k:-1,b:g||S.gun,bv:g&&g!=S.gun?null:su,e:'',ev:null,bt:0,gor:1};geM=null;gSn=null;ggA('oz')},
 ozHz=()=>{const x=oX;return!x.b||x.bv==null&&x.gor||x.bt&&(!x.e||x.ev==null||x.e<x.b||x.e==x.b&&x.ev<x.bv)?null:[x.b,x.bt?x.e:'',x.bv??null,x.bt?x.ev:null]},
 ozSoz=n=>[n.sil?n.silV?`Kazadan silinen: ${n.sil} vakit ve ${n.silV} vitir.`:`Kazadan silinen: ${n.sil} vakit.`:'',n.ek?n.ekV?`Kazaya yazılan: ${n.ek} vakit ve ${n.ekV} vitir.`:`Kazaya yazılan: ${n.ek} vakit.`:'',n.or>0?`Kaza orucuna eklenen: ${n.or} gün.`:n.or<0?`Kaza orucundan silinen: ${-n.or} gün.`:''].filter(Boolean),
 ggO=I=>{const x=oX,E=[],de=(o,s)=>{Object.assign(x,o);buzz(8);const y=$('gg').scrollTop;ggCiz();$('gg').scrollTop=y;gi().querySelector(s)?.focus({preventScroll:true})},enE=gunG(S.gun,-30),
   soru=(ad,p,pv,pd)=>{const h=ggE('h3','',ad),c=ggE('div','ggc'),Q=[0,1,2,3].map(n=>gunG(S.gun,-n)).filter(g=>p=='b'||g>=x.b),dis=x[pd]||x[p]&&!Q.includes(x[p]);h.id='go'+p;c.setAttribute('role','group');c.setAttribute('aria-labelledby',h.id);
    c.append(...Q.map(g=>{const b=ggB(guFark(S.gun,g)<2?ddGun(g):ggD(g,{weekday:'long'}),()=>de({[p]:g,[pd]:0,[pv]:g==x[p]?x[pv]:g==S.gun?Math.floor(S.n):null},`[data-q="${p}${g}"]`));b.dataset.q=p+g;b.setAttribute('aria-pressed',!dis&&x[p]==g);return b}));
    const bg=ggB('Başka gün',()=>de({[pd]:1},'#gd'+p));bg.setAttribute('aria-pressed',!!dis);c.append(bg);E.push(h,c);
    if(dis){const l=ggE('label','ggt','Tarihi seç'),e=ggE('input');e.type='date';e.id='gd'+p;e.max=S.gun;e.min=p=='b'?(x.k>=0&&x.b<enE?x.b:enE):x.b;e.value=x[p]||'';e.onchange=()=>{if(e.value&&e.validity.valid)de({[p]:e.value,[pv]:e.value==x[p]?x[pv]:null},'#gd'+p);else e.value=x[p]||''};l.append(e);E.push(l)}
    if(x[p]){const q=ggE('p','ggq','Hangi vakitte?'),v=ggE('div','ggw');q.id='gv'+p;v.setAttribute('role','group');v.setAttribute('aria-labelledby',q.id);v.append(...V.map((s,i)=>{const b=ggB('',()=>de({[pv]:i},`[data-w="${p}${i}"]`));b.innerHTML=ggK(i,'1');b.append(ggE('span','',s));b.dataset.w=p+i;b.setAttribute('aria-pressed',x[pv]===i);b.disabled=x[p]==S.gun&&!girdi(i)||p=='e'&&x.e==x.b&&i<x.bv;return b}));E.push(q,...x[pv]==null?[ggE('p','kcn','Tam hatırlamıyorsan en yakınını seç.')]:[],v)}};
  $('ggh').textContent='Âdet günüm';const su=x.k>=0&&!S.ozT[x.k][1];
  if(x.gor)soru('Ne zaman başladı?','b','bv','bd');else{const d=ggE('div','ggs_'),p=ggE('p');p.append(ggE('span','','Başladı'),': ',ggE('b','',ddGun(x.b)),...x.bv!=null?[' · ',ggE('b','',V[x.bv])]:[]);d.append(p,ggB('Düzelt',()=>de({gor:1,bt:su?0:1},'[data-q]')));E.push(d)}
  if(x.gor&&(su||x.k<0)){const w=sgm('Bitti mi?',[['0','Sürüyor'],['1','Bitti']],String(x.bt),h=>de({bt:+h,e:+h?x.e||(x.b==S.gun||x.k>=0?S.gun:''):x.e,ev:+h&&!x.e&&(x.b==S.gun||x.k>=0)?Math.floor(S.n):x.ev},`.sgm [data-h="${h}"]`));E.push(w)}
  if(x.bt)soru('Ne zaman bitti?','e','ev','ed');
  const R=ozHz(),cak=R&&ozCak(x.k,R),K=ggE('div','ggu');K.setAttribute('role','status');let n=null;
  if(cak)K.append(ggE('p','','Bu günler başka bir âdet kaydıyla çakışıyor. Tarihleri düzelt.'));else if(R){const s=snAl();n=ozKoy(x.k,R);snKoy(s);const L=ozSoz(n);K.append(...L.map(t=>ggE('p','',t)));if(n.sil||!L.length)K.append(ggE('p','','Âdet günlerinin namazı kaza edilmez.'));if(n.ek)K.append(ggE('p','','Kıldığın varsa sonra düzeltirsin.'))}
  const yv=yolu();if(R&&!cak&&x.gor&&x.bv!=null)K.append(ggE('p','kcn',yv==0?'Başladığı vakti kılmadıysan onun da kazası yoktur.':yv==3?'Başladığı vakti kılmadıysan kazası gerekir mi, bir bilene sor.':yv==4?'Başladığı vakti kılmadıysan o vakit kazada kalır.':'Kılacak kadar vakit geçtiyse ve kılmadıysan, başladığı vakit kazada kalır.'));
  if(K.children.length)E.push(K);const D=ggE('details','ggx'),sm=ggE('summary','','Kan günlerini aşarsa');D.append(sm,ggE('p','','Âdet ve lohusalık süresi dışında gelen kan özür kanıdır. Özür kanında namaz kılınır, oruç tutulur. Sürenin ne kadar olduğunu mezhebine göre bir bilene sor.'));E.push(D);
  I.replaceChildren(...E);ggAlt(['Vazgeç',()=>{if(!ggBit())$('gg').close()}],['Tamam',()=>{const R=ozHz();if(!R||ozCak(x.k,R))return;const sn=snAl(),oz=S.oz,n=ozKoy(x.k,R);S.m=hal(S.t);geYaz([R[1]?'Âdet günlerin yazıldı.':'Âdet günün yazıldı.',...ozSoz(n)],sn);buzz(12);ozCiz();
   if(oD){gS='liste';oD='';ui();sakla();ggCiz();$('gg').scrollTop=0;$('ggh').focus()}else{if($('ay').open&&oz!=S.oz)$('ay').close();if(S.b)S.b=0;$('gg').close();ui();sakla()}},!R||cak])};
$('gg').addEventListener('cancel',e=>{if(ggBit())e.preventDefault()});$('gg').addEventListener('close',()=>{gSn=null;oD='';$('a-ozr').checked=!!S.oz;if(S.b)ui()});
$('ddgg').onclick=()=>{const t=ddT;$('dd').close();if(araVar()){S.b=0;S.m='soru';gec();return ui()}ggAc(t=='ko'?'or':'liste',()=>ddAc(t))};
if(S.il)ui();
