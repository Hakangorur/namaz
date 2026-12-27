// iPhone'da titreşim: Safari'de navigator.vibrate yok, ama anahtar düğmesi (input switch) değişince telefon hafifçe tıklar.
// Yöntem web-haptics'ten (MIT, Lochie Axon, github.com/lochie/web-haptics). iOS 26.5'ten beri yalnız gerçek dokunuşta çalışır,
// bu yüzden mihrap ile taneler bir etiketin içinde durur. Desteklemeyen telefonda hiçbir şey olmaz.
{const T=document.getElementById('tb');
if(!navigator.vibrate&&navigator.maxTouchPoints>0&&'switch'in HTMLInputElement.prototype){
 const yap=(id,yer)=>{const i=document.createElement('input');i.type='checkbox';i.setAttribute('switch','');i.id=id;i.tabIndex=-1;i.setAttribute('aria-hidden','true');i.style.cssText='all:initial;appearance:auto;position:fixed;left:0;top:0;opacity:0;pointer-events:none;z-index:-1';yer.append(i);return i};
 const ana=yap('titA',document.body),tes=yap('titT',T);let son=0;
 for(const i of[ana,tes])i.addEventListener('change',()=>son=performance.now());
 for(const id of['tmh','tcv']){const e=document.getElementById(id),l=document.createElement('label');l.htmlFor='titT';l.style.display='contents';e.replaceWith(l);l.append(e)}
 const etiket=document.createElement('label');etiket.style.display='none';document.body.append(etiket);
 // Dokunuş zaten tıklattıysa ikinci kez tıklatılmaz
 navigator.vibrate=n=>{if(!n||performance.now()-son<450)return true;etiket.htmlFor=T.open?'titT':'titA';etiket.click();return true}}
// Eller meşgulken ekran sönmesin: Namaz Hocası, tesbih, dua ve kabir açıkken. On dakika dokunulmaz ve ses de çalmazsa pil için bırakılır.
if(navigator.wakeLock){const D=['og','hjd','tb','du','ka','hs','ezd','ild'].map(i=>document.getElementById(i)).filter(Boolean);let k=null,bek=0,dok=0;
 const calar=()=>typeof KBS!='undefined'&&!KBS.paused,gerek=()=>!document.hidden&&D.some(d=>d.open)&&(performance.now()-dok<6e5||calar());
 const bak=async()=>{if(gerek()){if(k||bek)return;bek=1;try{const y=await navigator.wakeLock.request('screen');y.addEventListener('release',()=>{if(k==y)k=null});k=y;if(!gerek()){k=null;y.release()}}catch{}bek=0}else if(k){const y=k;k=null;y.release().catch(()=>{})}};
 for(const d of D)new MutationObserver(()=>{dok=performance.now();bak()}).observe(d,{attributes:true,attributeFilter:['open']});
 addEventListener('pointerdown',()=>{dok=performance.now();bak()},{passive:true,capture:true});document.addEventListener('visibilitychange',bak);setInterval(bak,3e4)}}
