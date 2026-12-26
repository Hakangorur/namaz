// Kayıt yedeği: kayıtlar düz yazı dosyası olarak telefonun paylaş ekranına verilir, aynı dosyadan geri yüklenir. Sunucuya gitmez.
// Telefona özgü olanlar (bildirim aboneliği, pusula izni) yedeğe girmez.
const YHAR=['bi','bh','yon','gs','s','sk','hr','kz','kk','sonC'];let yBek=null;
const yDe=x=>{$('yd').textContent=x;$('yd').hidden=!x},yOzet=v=>{const k=(v.kr||0)+(v.bo||[]).reduce((a,b)=>a+b,0);return[(v.pn||0)*PB+(v.c||[]).length+' yıldız',k?sayi(k)+' kaza namazı':'',v.ok?v.ok+' kaza orucu':''].filter(Boolean).join(', ')};
const yMetin=()=>JSON.stringify({uygulama:'namaz',surum:1,tarih:anah(new Date),kayit:Object.fromEntries(KY.filter(k=>!YHAR.includes(k)&&S[k]!==undefined).map(k=>[k,S[k]]))});
// Dosya dışarıdan geldiği için her alanın türü tek tek denetlenir, tanınmayan alan alınmaz
const SAYI=x=>typeof x=='number'&&isFinite(x)&&x>=0&&x<1e7,DIZ=(x,n)=>Array.isArray(x)&&x.length<=n&&x.every(SAYI),GUN=x=>x===''||/^\d{4}-\d\d-\d\d$/.test(x),BES=x=>DIZ(x,5)&&x.length==5,ALTI=x=>DIZ(x,6)&&x.length==6;
const KUR={il:x=>IL.some(y=>y[0]==x),gun:GUN,oy:GUN,dun:x=>DIZ(x,5)&&x.every(i=>i<5),c:x=>DIZ(x,PB)&&x.every(i=>i<=6),d:BES,z:BES,bo:ALTI,k:ALTI,ez:x=>DIZ(x,20),or:x=>Array.isArray(x)&&x.length<=500&&x.every(y=>y&&GUN(y)),h:x=>Array.isArray(x)&&x.length==3&&x.every(y=>y===''||isFinite(y)&&+y>=0&&+y<1e4),
 tb:x=>x&&typeof x=='object'&&(['n','k','e','z'].includes(x.m)||SAYI(x.m)&&x.m<20)&&SAYI(x.a)&&(x.s===undefined||typeof x.s=='string'&&x.s.length<=60)&&(x.v===undefined||typeof x.v=='string'&&x.v.length<20)&&(x.h===undefined||x.h&&typeof x.h=='object'&&!Array.isArray(x.h)&&Object.entries(x.h).length<60&&Object.entries(x.h).every(([k,v])=>k.length<63&&SAYI(v)))&&(x.n===undefined||x.n&&typeof x.n=='object'&&!Array.isArray(x.n)&&Object.entries(x.n).length<60&&Object.entries(x.n).every(([k,v])=>k.length<63&&[33,99,100,313].includes(v)))&&(x.z===undefined||[0,1,2].includes(x.z))&&(x.o===undefined||Array.isArray(x.o)&&x.o.length<=2&&(['k','e','z'].includes(x.o[0])||SAYI(x.o[0])&&x.o[0]<20)&&(x.o[1]==null||typeof x.o[1]=='string'&&x.o[1].length<=60)),
 nf:x=>x===0||Array.isArray(x)&&x.length==2&&GUN(x[0])&&Array.isArray(x[1])&&x[1].length<=20&&x[1].every(y=>SAYI(y)&&y<8),
 hf:x=>x===0||x&&typeof x=='object'&&GUN(x.h)&&SAYI(x.n)&&Array.isArray(x.o)&&x.o.length<=7&&x.o.every(GUN),
 ara:x=>x===0||x&&typeof x=='object'&&SAYI(x.n)&&BES(x.v)&&GUN(x.g),
 esk:x=>Array.isArray(x)&&x.length<=2000&&x.every(y=>Array.isArray(y)&&y.length==2&&y[0]&&GUN(y[0])&&SAYI(y[1])&&y[1]<5),
 ozB:x=>x===0||Array.isArray(x)&&x.length==2&&GUN(x[0])&&DIZ(x[1],5),...Object.fromEntries(['bas','kr','kg','pn','oz','vi','cin','krY','sor','by','ses','mu','ok','yb','du','ks','km'].map(k=>[k,SAYI]))};
const yOku=t=>{const y=JSON.parse(t.trim());if(y?.uygulama!='namaz'||!y.kayit||!KUR.il(y.kayit.il)||!y.kayit.gun||!GUN(y.kayit.gun))throw 0;const o={};for(const k of KY)if(KUR[k]&&k in y.kayit){if(!KUR[k](y.kayit[k]))throw 0;o[k]=y.kayit[k]}return[o,GUN(y.tarih)?y.tarih:'']};
$('yk').onclick=async()=>{sakla();const ad=`namaz-yedek-${anah(new Date)}.txt`,f=new File([yMetin()],ad,{type:'text/plain'});
 if(navigator.maxTouchPoints&&navigator.canShare?.({files:[f]})){try{await navigator.share({files:[f]});yDe('Yedek hazırlandı. Nereye kaydettiğini unutma.')}catch(e){yDe(e?.name=='AbortError'?'':'Yedek kaydedilemedi, bir daha dene.')}return}
 const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=ad;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),9e3);yDe('Yedek indirilenlere kaydedildi.')};
const yDug=()=>{$('yg').textContent=yBek?'Evet, yükle':'Geri yükle'};
$('yg').onclick=()=>{if(!yBek){$('yf').value='';$('yf').click();return}
 try{localStorage.setItem(SK+'-once',localStorage.getItem(SK)||'');localStorage.setItem(SK,JSON.stringify({...yBek,bi:S.bi,bh:S.bh}));S.il='';location.reload()}catch{yDe('Yüklenemedi, kayıtların olduğu gibi duruyor.')}};
$('yf').onchange=async()=>{const f=$('yf').files[0];yBek=null;if(!f)return;try{if(f.size>2e5)throw 0;const[o,t]=yOku(await f.text());yBek=o;yDe(`${t?t.split('-').reverse().join('.')+' tarihli yedek: ':'Yedek: '}${yOzet(o)}. Yüklersen bu telefondaki kayıtların yerine geçer.`)}catch{yDe('Bu dosya bir namaz yedeği değil. Kayıtların olduğu gibi duruyor.')}yDug()};
$('ay').addEventListener('close',()=>{yBek=null;yDug();yDe('');$('yed').open=false});
