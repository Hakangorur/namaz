// Tesbih: taneler parmakla aşağı çekilir, dokunmak da bir tane indirir. Namaz tesbihi 33'er üç söz, serbest tesbih istenen sözle sınırsız.
// Serbest tesbihte bir tur 33, 99 ya da 100'dür (S.tb.n). Tur dolunca nur yükselir, sayı yeni turla sürer.
// Toplam tutulmaz, puan yoktur. Son kalınan yer yalnız telefonda durur (S.tb).
const TNZ=[['Sübhânallah','سُبْحَانَ ٱللَّٰهِ','Allah her eksiklikten uzaktır'],['Elhamdülillah','ٱلْحَمْدُ لِلَّٰهِ','Hamd Allah’a aittir'],['Allâhü ekber','ٱللَّٰهُ أَكْبَرُ','Allah en büyüktür']],
 TSZ=[...TNZ,['Lâ ilâhe illallah','لَا إِلَٰهَ إِلَّا ٱللَّٰهُ','Allah’tan başka ilah yoktur'],['Estağfirullah','أَسْتَغْفِرُ ٱللَّٰهَ','Allah’tan bağışlanma dilerim'],['Allâhümme salli alâ Muhammed','ٱللَّٰهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ','Allah’ım, Muhammed’e rahmet et'],['Sübhânallâhi ve bihamdihî','سُبْحَانَ ٱللَّٰهِ وَبِحَمْدِهِ','Allah’ı hamd ile tesbih ederim']],
 TSON=['Lâ ilâhe illallâhü vahdehû lâ şerîke leh, lehül mülkü ve lehül hamdü ve hüve alâ külli şey’in kadîr','Allah’tan başka ilah yoktur, tektir, ortağı yoktur. Mülk O’nundur, hamd O’nadır, O’nun her şeye gücü yeter.'];
// Her sözün sayısı ayrı durur: açık olan S.tb.a'da, ötekiler S.tb.h içinde
const tAn=(m,s)=>m=='k'?'k:'+s:String(m),tGec=(m,s)=>{const b=tTb(),h=b.h||={},y=tAn(m,s),e=tAn(b.m,b.s);if(e!=y){const v=b.a;delete h[e];if(v&&!(b.m=='n'&&v>=99))h[e]=v;const k=Object.keys(h).filter(x=>x.startsWith('k:'));if(k.length>30)delete h[k[0]];b.a=h[y]||0;delete h[y]}b.m=m;if(s)b.s=s};
let tP=0,tHiz=0,tOto=0,tY=null,tT0=0,tYol=0,tOn=0,tSon=0,tCan=[],tSecim=0,tGer=0;const tR={};
for(const a of['tane','nisane','imame'])(tR[a]=new Image()).src=`tesbih-${a}.webp`;
const tTb=()=>S.tb&&typeof S.tb=='object'?S.tb:S.tb={m:'n',a:0,s:''},tNz=()=>tTb().m=='n',tBit=()=>tNz()&&tTb().a>=99;
const tSoz=()=>{const b=tTb();return b.m=='n'?TNZ[Math.min(2,Math.floor(b.a/33))]:b.m=='k'?[b.s,'','']:TSZ[b.m]||TSZ[0]};
const tVar={0:33,1:33,2:33,3:33,4:100,5:33,6:100},tHed=()=>{const b=tTb();return b.m=='n'?33:b.n?.[tAn(b.m,b.s)]||tVar[b.m]||33};
const tKay=(m,n)=>n==99?'Doksan dokuzluk tespih, üç kez otuz üç':n==33&&m<3?'Namazdan sonra 33 kez. Müslim 597':n==100&&m===0?'Günde 100 kez. Müslim 2698':n==100&&m===4?'Günde 100 kez. Müslim 2702':n==100&&m===6?'Günde 100 kez. Buhârî 6405':'Bu sayı yalnız kolaylık içindir';
const tCub=()=>{const b=tTb(),nz=tNz(),N=tHed(),k=nz?3:1,C=$('tcb');if(C.children.length!=k)C.innerHTML='<i></i>'.repeat(k);[...C.children].forEach((e,i)=>e.style.setProperty('--d',nz?Math.max(0,Math.min(1,(b.a-i*33)/33)):b.a?(b.a%N||N)/N:0));
 $('tsc').hidden=nz;$('tky').hidden=nz;if(nz)return;$('tky').textContent=tKay(b.m,N);if(!$('tsc').children.length)$('tsc').innerHTML=[33,99,100].map(n=>`<button>${n}</button>`).join('');[...$('tsc').children].forEach(e=>{const n=+e.textContent;e.setAttribute('aria-pressed',n==N);e.onclick=()=>{(b.n||={})[tAn(b.m,b.s)]=n;buzz(8);sakla();tYaz();tKick()}})};
// Tur dolunca imameden yukarı bir ışık ve nur taneleri yükselir, iki saniyede söner. Sayılmaz, birikmez
const tNur=()=>{sesle('isik');buzz([30,60,30]);const C=$('tcb');C.classList.remove('tam');void C.offsetWidth;C.classList.add('tam');const K=$('tnr');K.replaceChildren();if(still)return;const W=K.clientWidth,H=K.clientHeight,y0=H*.66,ek=(b,x,y,bg)=>{const e=document.createElement('i');e.style.cssText=`left:${x-b/2}px;top:${y-b/2}px;width:${b}px;height:${b}px;background:${bg}`;K.append(e);return e};
 const g=ek(Math.max(W,H)*.95,W/2,y0,'radial-gradient(#ffe7b0b8,#ffd98a59 26%,#ffb84d1c 52%,#ffb84d00 70%)');g.animate([{opacity:0,transform:'scale(.35)'},{opacity:1,transform:'scale(.9) translateY(-8%)',offset:.28},{opacity:0,transform:'scale(1.35) translateY(-26%)'}],{duration:2200,easing:'ease-out',fill:'both'}).onfinish=()=>K.replaceChildren();
 for(let i=0;i<26;i++){const b=3+Math.random()*6,x=W/2+(Math.random()-.5)*W*.7,e=ek(b,x,y0+(Math.random()-.5)*H*.2,'radial-gradient(#fff8e2,#ffd98a 45%,#ffd98a00 72%)');e.animate([{opacity:0,transform:'none'},{opacity:1,offset:.25},{opacity:0,transform:`translate(${(Math.random()-.5)*70}px,${-H*(.3+Math.random()*.4)}px)`}],{duration:1300+Math.random()*800,delay:Math.random()*260,easing:'cubic-bezier(.2,.6,.4,1)',fill:'both'})}};
const tYaz=()=>{const b=tTb(),x=tSoz(),bit=tBit(),e=$('tsz'),N=tHed();$('tls').hidden=!tSecim;$('thd').hidden=bit;$('tnr').hidden=!!tSecim;tCub();$('tor').hidden=!!tSecim;$('tcv').hidden=!!tSecim||bit;$('tde').hidden=!!tSecim||bit;$('tdu').hidden=!!tSecim||!bit;$('tka').textContent=tSecim?'Vazgeç':'Kapat';if(tSecim){$('tba').hidden=true;return}$('tor').classList.toggle('bit',bit);const ad=bit?TSON[0]:x[0];if(e.textContent!=ad){e.textContent=ad;for(const y of[e,$('tar'),$('tan')]){y.classList.remove('gir');void y.offsetWidth;y.classList.add('gir')}}
 e.className=(ad.length>40?'cok ':ad.length>17?'uzun ':'')+'gir';$('tar').textContent=bit?'':x[1];$('tan').textContent=bit?TSON[1]:x[2];
 $('tsy').innerHTML=bit?'Otuz üçer tamam. Bunu bir kez söyle.':b.a==0?'Taneyi aşağı çek':b.m=='n'?`<b>${b.a%33||33}</b> / 33`:`<b>${b.a%N||N}</b> / ${N}${b.a>N?`<small>${sayi(Math.ceil(b.a/N))}. tur</small>`:''}`;$('tsy').className=b.a&&!bit?'say':'';
 $('tba').hidden=!b.a&&!tGer||bit;$('tba').textContent=tGer&&!b.a?'Geri al':'Baştan'};
// ahşap tıkırtısı: iki tane birbirine değer
const tTik=()=>{buzz(7);if(!S.ses)return;try{const c=(window.tAC||=new(window.AudioContext||webkitAudioContext)),t=c.currentTime;c.resume?.();for(const[f,g,s]of[[1500+Math.random()*260,.16,.030],[3100+Math.random()*400,.07,.014]]){const o=c.createOscillator(),a=c.createGain();o.type='triangle';o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*.72,t+s);a.gain.setValueAtTime(g,t);a.gain.exponentialRampToValueAtTime(.0001,t+s*1.7);o.connect(a);a.connect(c.destination);o.start(t);o.stop(t+s*2)}}catch{}};
const tIn=()=>{const b=tTb();if(tBit())return 0;b.a++;tGer=0;tTik();tYaz();if(b.a%tHed()==0)tNur();if(tY==null)sakla();return 1};
const tKick=()=>{if(!tOn){tOn=1;tSon=performance.now();requestAnimationFrame(tDon)}};
const tCiz=()=>{const cv=$('tcv'),k=Math.min(2,devicePixelRatio||1),W=cv.clientWidth,H=cv.clientHeight;if(!W||!H)return;if(cv.width!=Math.round(W*k)||cv.height!=Math.round(H*k)){cv.width=Math.round(W*k);cv.height=Math.round(H*k)}
 const c=cv.getContext('2d'),b=tTb(),D=Math.max(50,Math.min(74,H/6.2)),G=D*1.05,yc=H*.47,e=tP*tP*(3-2*tP),X=y=>W/2+Math.sin((y-yc)/H*2.1)*W*.055,R=D*.5;
 c.setTransform(k,0,0,k,0,0);c.clearRect(0,0,W,H);c.beginPath();for(let y=-10;y<=H+10;y+=12)c[y<0?'moveTo':'lineTo'](X(y),y);
 const L=[],ust=n=>yc-G/2-(n-b.a-.5)*D+e*D,alt=n=>yc+G/2+(b.a-n+.5)*D+e*D;let alty=H+20;
 for(let n=b.a+2;n<b.a+9;n++){if(tNz()&&n>99)break;L.push([n,ust(n)])}
 for(let n=b.a;n>b.a-9&&n>0;n--)L.push([n,alt(n)]);
 if(!(tNz()&&b.a>=99))L.push([b.a+1,yc-G/2-D/2+tP*(G+D)]);
 const im=b.a<9?alt(0)-D*.5:null;
 c.save();if(im!=null){c.beginPath();c.rect(0,0,W,Math.max(0,im+6));c.clip()}c.beginPath();for(let y=-10;y<=H+20;y+=10)c[y<0?'moveTo':'lineTo'](X(y),y);c.strokeStyle='#1a0d06';c.lineWidth=5;c.stroke();c.strokeStyle='#b98a4e';c.lineWidth=2.4;c.stroke();c.restore();
 for(const[n,y]of L){const x=X(y),r=R*1.02;if(y<-D||y>H+D)continue;c.fillStyle='#0005';c.beginPath();c.ellipse(x+R*.28,y+R*.30,R*.95,R*.92,0,0,7);c.filter='none';c.fill();
  if(tR.tane.naturalWidth)c.drawImage(tR.tane,x-r,y-r,r*2,r*2);else{const g=c.createRadialGradient(x-R*.3,y-R*.35,R*.05,x,y,R);g.addColorStop(0,'#ffe2a8');g.addColorStop(.35,'#c9741f');g.addColorStop(1,'#4a1c06');c.fillStyle=g;c.beginPath();c.arc(x,y,R,0,7);c.fill()}
  if(n%tHed()==1&&n>1){const t=tR.nisane,w=R*1.05;if(t.naturalWidth)c.drawImage(t,x-w,y+R-w*.42,w*2,w*2*t.naturalHeight/t.naturalWidth)}}
 if(im!=null&&im<H+20){const t=tR.imame,w=R*1.5;if(t.naturalWidth)c.drawImage(t,X(im)-w/2,im-4,w,w*t.naturalHeight/t.naturalWidth)}};
const tDon=now=>{if(!$('tb').open||tSecim){tOn=0;return}const d=Math.min(.05,(now-tSon)/1e3);tSon=now;
 if(tY==null){if(tOto){tP+=d*6.5;if(tP>=1){tP=0;tOto=0;tIn()}}else if(tP>0)tP=Math.max(0,tP-d*5)}
 tCiz();if(tP>0||tY!=null||tOto)requestAnimationFrame(tDon);else tOn=0};
const tAc=nz=>{const b=tTb();if(nz){const v=S.gun+S.t;if(b.m!='n'||b.a>=99||b.v!=v){if(b.m!='n')b.o=[b.m,b.s];tGec('n');b.a=0;b.v=v}}else if(tBit()){b.a=0;if(b.o){tGec(...b.o);delete b.v}delete b.o}tSecim=0;tGer=0;tP=0;tOto=0;$('tb').showModal();tYaz();tKick();kick()};
const tSec=()=>{tSecim=1;const b=tTb();$('tls').replaceChildren(...[['n','Namaz tesbihi','33 Sübhânallah, 33 Elhamdülillah, 33 Allâhü ekber'],...TSZ.map((x,i)=>[i,x[0],x[2]])].map(([m,a,y])=>{const e=document.createElement('button');const n=b.m===m?b.a:b.h?.[m]||0;e.innerHTML=`<b>${a}</b><small>${y}${n&&!(m=='n'&&n>=99)?`. ${sayi(n)} çekildi`:''}</small>`;if(b.m===m)e.setAttribute('aria-current','true');e.onclick=()=>tBasla(m);return e}));
 const f=document.createElement('form');f.innerHTML='<label for="tke">Kendi sözün</label><div><input id="tke" maxlength="60" autocomplete="off" enterkeyhint="done" placeholder="Ne söylemek istersen"><button>Başla</button></div>';f.onsubmit=e=>{e.preventDefault();const s=$('tke').value.trim();if(s)tBasla('k',s)};$('tls').append(f);$('tke').value=b.s||'';tYaz();$('tls').scrollTop=0};
const tBasla=(m,s)=>{const b=tTb();if(tBit())b.a=0;tGec(m,s);tGer=0;delete b.v;delete b.o;tSecim=0;tP=0;sakla();tYaz();tKick()};
$('tka').onclick=()=>{if(tSecim){tSecim=0;tYaz();tKick()}else $('tb').close()};$('tde').onclick=()=>tSec();$('tdu').onclick=()=>{$('tb').close();dAc()};
// Baştan yanlışlıkla dokunulursa sayı geri alınır
$('tba').onclick=()=>{const b=tTb();if(b.a){tGer=b.a;b.a=0}else{b.a=tGer;tGer=0}tP=0;sakla();tYaz();tKick()};
$('tb').addEventListener('cancel',e=>{if(tSecim){e.preventDefault();$('tka').onclick()}});$('tb').addEventListener('close',()=>{$('tnr').replaceChildren();sakla();kick()});
{const c=$('tcv');c.onpointerdown=e=>{if(tBit()||tY!=null)return;if(tOto){tOto=0;tP=0;tIn()}tY=e.clientY;tYol=0;tT0=e.timeStamp;c.setPointerCapture(e.pointerId);tKick()};
 c.onpointermove=e=>{if(tY==null)return;const y=e.clientY-tY,D=Math.max(50,Math.min(74,c.clientHeight/6.2));tY=e.clientY;tYol+=Math.abs(y);tP=Math.max(0,tP+y/(D*1.75));while(tP>=1){tP-=1;if(!tIn()){tP=0;break}if(tBit()){tP=0;break}}};
 c.onpointerup=c.onpointercancel=e=>{if(tY==null)return;tY=null;if(!tBit()&&e.type=='pointerup'&&(tYol<9&&e.timeStamp-tT0<450||tP>.32))tOto=1;sakla();tKick()};
 c.onkeydown=e=>{if((e.key==' '||e.key=='Enter'||e.key=='ArrowDown')&&!tBit()){e.preventDefault();if(tOto){tP=0;tIn()}tOto=1;tKick()}}}
addEventListener('resize',()=>{if($('tb').open)tKick()});for(const a in tR)tR[a].onload=()=>{if($('tb').open)tKick()};
$('tes').onclick=()=>tAc(0);
