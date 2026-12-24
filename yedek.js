// Kayıt yedeği: kayıtlar düz yazı dosyası olarak telefonun paylaş ekranına verilir, aynı dosyadan geri yüklenir. Sunucuya gitmez.
// Telefona özgü olanlar (bildirim aboneliği, pusula izni) yedeğe girmez.
const YHAR=['bi','bh','yon','gs','s'];let yBek=null;
const yDe=x=>{$('yd').textContent=x;$('yd').hidden=!x},yOzet=v=>{const k=(v.kr||0)+(v.bo||[]).reduce((a,b)=>a+b,0);return[(v.pn||0)*PB+(v.c||[]).length+' yıldız',k?sayi(k)+' kaza namazı':'',v.ok?v.ok+' kaza orucu':''].filter(Boolean).join(', ')};
const yMetin=()=>JSON.stringify({uygulama:'namaz',surum:1,tarih:anah(new Date),kayit:Object.fromEntries(KY.filter(k=>!YHAR.includes(k)&&S[k]!==undefined).map(k=>[k,S[k]]))});
// Dosya dışarıdan geldiği için her alanın türü tek tek denetlenir, tanınmayan alan alınmaz
const SAYI=x=>typeof x=='number'&&isFinite(x)&&x>=0&&x<1e7,DIZ=(x,n)=>Array.isArray(x)&&x.length<=n&&x.every(SAYI),GUN=x=>x===''||/^\d{4}-\d\d-\d\d$/.test(x),BES=x=>DIZ(x,5)&&x.length==5,ALTI=x=>DIZ(x,6)&&x.length==6;
const KUR={il:x=>IL.some(y=>y[0]==x),gun:GUN,oy:GUN,dun:x=>DIZ(x,5)&&x.every(i=>i<5),c:x=>DIZ(x,PB)&&x.every(i=>i<=6),d:BES,z:BES,bo:ALTI,k:ALTI,ez:x=>DIZ(x,20),or:x=>Array.isArray(x)&&x.length<=500&&x.every(y=>y&&GUN(y)),h:x=>Array.isArray(x)&&x.length==3&&x.every(y=>y===''||isFinite(y)&&+y>=0&&+y<1e4),
 tb:x=>x&&typeof x=='object'&&(x.m==='n'||x.m==='k'||SAYI(x.m)&&x.m<20)&&SAYI(x.a)&&(x.s===undefined||typeof x.s=='string'&&x.s.length<=60)&&(x.v===undefined||typeof x.v=='string'&&x.v.length<20),
 ozB:x=>x===0||Array.isArray(x)&&x.length==2&&GUN(x[0])&&DIZ(x[1],5),...Object.fromEntries(['bas','kr','kg','pn','oz','vi','cin','krY','sor','by','ses','mu','ok','yb','du'].map(k=>[k,SAYI]))};
const yOku=t=>{const y=JSON.parse(t.trim());if(y?.uygulama!='namaz'||!y.kayit||!KUR.il(y.kayit.il)||!y.kayit.gun||!GUN(y.kayit.gun))throw 0;const o={};for(const k of KY)if(KUR[k]&&k in y.kayit){if(!KUR[k](y.kayit[k]))throw 0;o[k]=y.kayit[k]}return[o,GUN(y.tarih)?y.tarih:'']};
$('yk').onclick=async()=>{sakla();const ad=`namaz-yedek-${anah(new Date)}.txt`,f=new File([yMetin()],ad,{type:'text/plain'});
 if(navigator.maxTouchPoints&&navigator.canShare?.({files:[f]})){try{await navigator.share({files:[f]});yDe('Yedek hazırlandı. Nereye kaydettiğini unutma.')}catch(e){yDe(e?.name=='AbortError'?'':'Yedek kaydedilemedi, bir daha dene.')}return}
 const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=ad;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),9e3);yDe('Yedek indirilenlere kaydedildi.')};
const yDug=()=>{$('yg').textContent=yBek?'Evet, yükle':'Geri yükle'};
$('yg').onclick=()=>{if(!yBek){$('yf').value='';$('yf').click();return}
 try{localStorage.setItem(SK+'-once',localStorage.getItem(SK)||'');localStorage.setItem(SK,JSON.stringify({...yBek,bi:S.bi,bh:S.bh}));S.il='';location.reload()}catch{yDe('Yüklenemedi, kayıtların olduğu gibi duruyor.')}};
$('yf').onchange=async()=>{const f=$('yf').files[0];yBek=null;if(!f)return;try{if(f.size>2e5)throw 0;const[o,t]=yOku(await f.text());yBek=o;yDe(`${t?t.split('-').reverse().join('.')+' tarihli yedek: ':'Yedek: '}${yOzet(o)}. Yüklersen bu telefondaki kayıtların yerine geçer.`)}catch{yDe('Bu dosya bir namaz yedeği değil. Kayıtların olduğu gibi duruyor.')}yDug()};
$('ay').addEventListener('close',()=>{yBek=null;yDug();yDe('');$('yed').open=false});
