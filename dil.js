// Dil: 'tr', 'en', 'id' (Endonezce), 'ar' (Arapça), 'ur' (Urduca), 'fa' (Farsça), 'de' (Almanca), 'az' (Azerbaycanca) ya da 'bn' (Bengalce); ar, ur, fa sağdan sola, SAGS. Metinleri dil-*.js, adları dil-en.js ile aynı. İlk açılışta telefonun dilinden gelir, Ayarlar'dan değişir. Uygulama Türkçe yazar;
// İngilizcede ekrana düşen her yazı çizilmeden önce dil-en.js'teki karşılığıyla değişir. Karşılığı olmayan Türkçe kalır ve DILYOK'a yazılır.
const DIL=(()=>{let s={};try{s=JSON.parse(localStorage.getItem('namaz-1')||'{}')}catch{}if(['tr','en','id','ar','ur','fa','de','az','bn'].includes(s.dil))return s.dil;const n=navigator.language||'tr';return s.il||/^tr/i.test(n)?'tr':/^(id|in)\b/i.test(n)?'id':/^ar\b/i.test(n)?'ar':/^ur\b/i.test(n)?'ur':/^(fa|prs)\b/i.test(n)?'fa':/^de\b/i.test(n)?'de':/^az\b/i.test(n)?'az':/^bn\b/i.test(n)?'bn':'en'})(),SAGS=DIL=='ar'||DIL=='ur'||DIL=='fa',
 DLK=()=>({en:'en-GB',id:'id-ID',ar:'ar-EG-u-ca-gregory-nu-latn',ur:'ur-PK-u-ca-gregory-nu-latn',fa:'fa-IR-u-ca-gregory-nu-latn',de:'de-DE',bn:'bn-BD-u-ca-gregory-nu-latn'})[DIL]||'tr',DILYOK=new Set();
const dilSec=d=>{if(d==DIL)return;S.dil=d;sakla();location.reload()};
// Endonezya'da Kur'an metni taşıyan her yayın Bakanlık izni ister (PMA 44/2016, madde 1 ve 2). Dil Endonezce ise ya da telefon Endonezya'daysa
// âyet taşıyan dosyalar (ayet.js, ayet-en.js, yasin.js, sure kayıtları) hiç istenmez, yerlerine ayet-id.js gelir
// Kur'an metni için resmî onay isteyen ülkeler: Endonezya, Pakistan, Malezya (dunya-dili/KAYNAK-izin.md). Seçilen yer, telefonun saat dilimi ya da Endonezce
const aysizBak=()=>{try{const y=JSON.parse(localStorage.getItem('namaz-1')||'{}').yer?.[4],t=Intl.DateTimeFormat().resolvedOptions().timeZone;if(/^(ID|PK|MY)$/.test(y))return y;if(/^Asia\/(Jakarta|Pontianak|Makassar|Ujung_Pandang|Jayapura)$/.test(t))return'ID';if(/^Asia\/(Karachi|Kuala_Lumpur|Kuching)$/.test(t))return t=='Asia/Karachi'?'PK':'MY'}catch{}return DIL=='id'?'ID':''},AYSIZ_=aysizBak();
// Yer değişip ülke kuralı değişirse pencereler kapanınca sayfa bir kez tazelenir
document.addEventListener('close',()=>setTimeout(()=>{if(!document.querySelector('dialog[open]')&&aysizBak()!=AYSIZ_)location.reload()},700),true);
for(const f of[DIL!='tr'&&`dil-${DIL}.js`,AYSIZ_?'ayet-id.js':'ayet.js',(DIL=='en'||DIL=='de'||DIL=='az'||DIL=='bn'||SAGS)&&!AYSIZ_&&`ayet-${DIL}.js`])if(f)document.write(`<script src="${f}"><\/script>`);
document.documentElement.lang=DIL;if(SAGS)document.documentElement.dir='rtl';
let ceviri=s=>s,cevHemen=()=>{};
const dilBas=()=>{if(DIL=='tr'||typeof EN_D=='undefined')return;
 const kac=/[.*+?^${}()|[\]\\]/g,KAL=EN_K.map(([a,b])=>[new RegExp('^'+a.split(/(\{\d\})/).map(p=>/^\{\d\}$/.test(p)?(a=='{1} {2} gün'&&p=='{2}'?'(\\d+)':'([\\s\\S]*?)'):p.replace(kac,'\\$&')).join('')+'$'),b,[...a.matchAll(/\{(\d)\}/g)].map(m=>m[1])]),
  BEL=new Map(),harf=/\p{L}{2}/u,// Arapçada sayıya göre çoğul: 1 يوم, 2 يومان, 3-10 أيام, sonrası يومًا
  ARC={'يومًا':['يوم واحد','يومان','أيام'],'صلاة':['صلاة واحدة','صلاتان','صلوات'],'دقيقة':['دقيقة واحدة','دقيقتان','دقائق'],'ساعة':['ساعة واحدة','ساعتان','ساعات'],'ثانية':['ثانية واحدة','ثانيتان','ثوانٍ'],'سنة':['سنة واحدة','سنتين','سنوات'],'شهرًا':['شهر واحد','شهرين','أشهر'],'مرة':['مرة واحدة','مرتين','مرات'],'نجمة':['نجمة واحدة','نجمتان','نجوم'],'خطوات':['خطوة واحدة','خطوتان','خطوات','خطوة'],'آيات':['آية واحدة','آيتان','آيات','آية'],'ركعات':['ركعة واحدة','ركعتان','ركعات','ركعة'],'سور':['سورة واحدة','سورتان','سور','سورة'],'قبضات':['قبضة واحدة','قبضتان','قبضات','قبضة'],'صيام':['صيام يوم','صيام يومين','أيام صيام','يوم صيام']},
  // Urducada tek olan sayılır: 1 نماز, 2 نمازیں
  URC={'نمازیں':'نماز','گھنٹے':'گھنٹہ','ستارے':'ستارہ','روزے':'روزہ','سورتیں':'سورت','آیتیں':'آیت','اندراج':'اندراج'},
  AZA=Object.fromEntries('Ocak:yanvar;Şubat:fevral;Mart:mart;Nisan:aprel;Mayıs:may;Haziran:iyun;Temmuz:iyul;Ağustos:avqust;Eylül:sentyabr;Ekim:oktyabr;Kasım:noyabr;Aralık:dekabr;Pazartesi:bazar ertəsi;Salı:çərşənbə axşamı;Çarşamba:çərşənbə;Perşembe:cümə axşamı;Cuma:cümə;Cumartesi:şənbə;Pazar:bazar'.split(';').map(x=>x.split(':'))),
  azTar=s=>{const w=s.split(/( |, )/);let v=0;const o=w.map(x=>AZA[x]?(v=1,AZA[x]):/^(\d{1,2}|\d{4}|–|-| |, )$/.test(x)?x:null);return v&&!o.includes(null)?o.join(''):Object.values(AZA).some(a=>s.toLowerCase()==a)?s:''},
  azEk=(n,b,o,y)=>(n%=100)%10?b[n%10]:n?o[n/10]:y,
  azSay=s=>(x=>typeof yolu=='function'&&yolu()==2?x.replace(/fərz/g,'vacib').replace(/Fərz/g,'Vacib'):x)(s.replace(/(\d+)-ci(?!\p{L})/gu,(m,n)=>n+'-c'+azEk(+n,' iiüüiıiiu',' uiuıiıiiı','ü')).replace(/(\d\d)([.:])(\d\d)-də(?!\p{L})/gu,(m,a,i,d)=>a+i+d+'-d'+(+d||+a?azEk(+d||+a,' əəəəəaəəa',' aəaaə'):'a'))),
  bnSay=s=>(x=>typeof yolu=='function'&&yolu()==2?x.replace(/ফরয/g,'ওয়াজিব'):x)(s.replace(/(?<![\d.,])(\d+)তম/g,(m,n)=>n+(+n>10?'তম':['তম','ম','য়','য়','র্থ','ম','ষ্ঠ'][+n]||'ম'))),
  arSay=s=>DIL=='bn'?bnSay(s):DIL=='az'?azSay(s):DIL=='de'?s.replace(/(?<![\d.,:])1 (Gebete|Nachholgebete|Tagen?|Fastentage|Minuten|Sekunden|Jahren?|Monaten?|Personen|Sterne|Fäuste|Suren|Verse|Schritte|Einträge)(?![\p{L}])/gu,(m,a)=>'1 '+(a=='Fäuste'?'Faust':a=='Einträge'?'Eintrag':/^(Tag|Jahr|Monat)/.test(a)?a.replace(/en?$/,''):/^(Minut|Sekund|Person|Sur)/.test(a)?a.replace(/n$/,'').replace(/Persone$/,'Person'):a.replace(/e$/,''))):DIL=='ur'?s.replace(/([\u0600-\u06ff]), /g,'$1، ').replace(/(?<![\d.,:])1 ((?:قضا )?)(نمازیں|گھنٹے|ستارے|روزے|سورتیں|آیتیں)(?![\u0621-\u06d3])/g,(m,q,a)=>'1 '+q+URC[a]):DIL=='fa'?(x=>typeof yolu=='function'&&yolu()==2?x.replace(/فرض/g,'واجب'):x)(s.replace(/([؀-ۿ]), /g,'$1، ').replace(/([؀-ۿ]); /g,'$1؛ ')):DIL!='ar'?s:s.replace(/([؀-ۿ]), /g,'$1، ').replace(/(?<![\d.,:])(\d+) (يومًا|صلاة|دقيقة|ساعة|ثانية|سنة|شهرًا|مرة|نجمة|خطوات|آيات|ركعات|سور|قبضات|صيام)(?![\u0621-\u0652])/g,(m,n,a)=>{const c=ARC[a],y=n%100;return n==1?c[0]:n==2?c[1]:n+' '+(y>2&&y<11?c[2]:c[3]||a)}),
  sat=s=>DIL=='id'?s:arSay(s).replace(/(?<![\d.])([01]\d|2[0-3])\.([0-5]\d)(?![\d]|\.\d)/g,'$1:$2'),
  // Yer adları ve zaten İngilizce olanlar çevrilmez
  BIL=new Set([...Object.values(EN_D),...EN_Y.flat()]),
  yer=s=>{try{return yer0(s)}catch{return 0}},yer0=s=>DIL=='az'&&(Object.values(YAZ).includes(s)||Object.values(AZU).some(u=>s.endsWith(', '+u)))||DIL=='id'&&Object.values(YID).includes(s)||DIL=='de'&&Object.values(YDE).includes(s)||typeof IL!='undefined'&&IL.some(x=>x[0]==s)||typeof S!='undefined'&&[S.il,S.ilce,S.iy].includes(s)||typeof yerAd=='function'&&typeof S!='undefined'&&[S.yer,S.iyer].some(k=>k&&(yerAd(k)==s||yerAd(k,1)==s)),
  bul=(s,d=0)=>{ // [karşılık, tam mı]
   if(!harf.test(s)||SAGS&&/[\u0621-\u064a]/.test(s)&&!/[a-zçğıöşü]{2}/i.test(s))return[sat(s),1];if(DIL=='bn'&&/[\u0980-\u09ff]/.test(s)&&!/[a-zçğıöşü]{2}/i.test(s))return[sat(s),1];if(Object.hasOwn(EN_D,s))return[EN_D[s],1];if(yer(s)||BIL.has(s))return[s,1];if(d>5)return[s,0];if(DIL=='id'&&/^(\p{L}+, )?(\d{1,2} )?(Januari|Februari|Maret|April|Mei|Juni|Juli|Agustus|September|Oktober|November|Desember)( \d{4})?$/u.test(s))return[s,1];
   const b=BEL.get(s);if(b)return b;let r=null;
   const z=/^(.+) (\d\d\.\d\d)$/s.exec(s),zc=z&&!/\d/.test(z[1])&&bul(z[1],d+1);if(zc&&zc[1]){r=[zc[0]+' '+z[2],1];BEL.set(s,r);return r}
  for(const[x,e,no]of KAL){const m=x.exec(s);if(!m)continue;let t=1;const g={};no.forEach((n,i)=>{const h=m[i+1],k=h.trim(),c=k?bul(k,d+1):['',1];t&=c[1];g[n]=h.replace(k,()=>c[0])});
    const y=e.replace(/\{(\d)\}/g,(_,n)=>g[n]??'');if(t){r=[y,1];break}r=r||[y,0]}
   if(!r||!r[1]){const q=/^\d[\d.,]* (\D.*)$/s.exec(s),c=q&&bul(q[1],d+1);if(/^\d+th\.?$/.test(s))r=[s,1];else if(c&&c[1])r=[s.slice(0,-q[1].length)+c[0],1]}
   if(!r||!r[1])for(const a of[/(\n+)/,/((?<=[.?!:])\s+)/,/(, )/,/(; )/,/( ve )/]){const p=s.split(a);if(p.length<2)continue;const c=p.map(x=>!x||a.test(x)&&!harf.test(x.replace('ve',''))?[(SAGS?x.replace(', ','، ').replace('; ','؛ '):x).replace(' ve ',DIL=='id'?' dan ':DIL=='ar'?' و':DIL=='ur'?' اور ':DIL=='fa'?' و ':DIL=='de'?' und ':DIL=='az'?' və ':DIL=='bn'?' ও ':' and '),1]:bul(x,d+1));if(c.every(x=>x[1])){r=[c.map(x=>x[0]).join(''),1];break}}
   // İngilizce tarih ve sayılar zaten çevrilidir
   if(!r&&/^(\p{L}+,? )?\d{0,2}\.? ?(January|February|March|April|May|June|July|August|September|October|November|December|Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday|Januari|Februari|Maret|Mei|Juni|Juli|Agustus|Oktober|Desember|Januar|Februar|März|Mai|Juni|Juli|Oktober|Dezember|Montag|Dienstag|Mittwoch|Donnerstag|Freitag|Samstag|Sonntag|Senin|Selasa|Rabu|Kamis|Jumat|Sabtu|Minggu)( \d{4})?$/u.test(s.trim()))r=[s,1];
   if((!r||!r[1])&&DIL=='az'){const t=azTar(s.trim());if(t)r=[t,1]}
   r=r||[s,0];BEL.size>3000&&BEL.clear();BEL.set(s,r);return r};
 ceviri=(s,sus)=>{const k=s.trim();if(!k||!harf.test(k))return sat(s);const[c,t]=bul(k.replace(/[ \t]+/g,' '));if(!t&&!sus)DILYOK.add(k);return s.replace(k,()=>sat(c))};
 const YZ=new WeakMap,NIT=['aria-label','placeholder','title','aria-valuetext'],gec=n=>{const e=n.nodeType==1?n:n.parentElement;return!e||e.closest('script,style,[lang=ar]:not(html),[translate=no],canvas')},
  yazi=n=>{const o=YZ.get(n);if(o==n.data)return;if(gec(n))return;const op=n.parentElement;if(op&&op.tagName=='OPTION'&&!op.hasAttribute('value'))op.setAttribute('value',n.data.trim());const c=ceviri(n.data,n.parentElement?.closest('option'));YZ.set(n,c);if(c!=n.data)n.data=c},
  nit=(e,a)=>{const v=e.getAttribute(a);if(!v)return;let o=YZ.get(e);if(!o)YZ.set(e,o={});if(o[a]==v)return;const c=ceviri(v);o[a]=c;if(c!=v)e.setAttribute(a,c)},
  tara=n=>{if(n.nodeType==3)return yazi(n);if(n.nodeType!=1||n.closest('script,style'))return;for(const a of NIT)n.hasAttribute(a)&&nit(n,a);for(const e of n.querySelectorAll('[aria-label],[placeholder],[title],[aria-valuetext]'))for(const a of NIT)e.hasAttribute(a)&&nit(e,a);const w=document.createTreeWalker(n,4);let t;while(t=w.nextNode())yazi(t)},
  isle=L=>{for(const m of L)if(m.type=='childList')m.addedNodes.forEach(tara);else if(m.type=='characterData')yazi(m.target);else nit(m.target,m.attributeName)},
  G=new MutationObserver(isle);
 G.observe(document.documentElement,{childList:true,characterData:true,subtree:true,attributes:true,attributeFilter:NIT});
 // Ölçü alan kod çağırır: bekleyen yazılar hemen çevrilir
 cevHemen=()=>{const L=G.takeRecords();L.length&&isle(L)};tara(document.body);document.title=ceviri(document.title)};
