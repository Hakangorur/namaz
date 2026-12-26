// Dünya vakitleri: Türkiye dışındaki bir şehirde o ülkenin kendi vakit kurumunun hesabı kullanılır. Kurumu olmayan ülkede Diyanet'in dünya takvimi.
// Hesap: mihrab-methods (MPL-2.0), dunya/cekirdek.js ve ülke dosyaları. Şehirler: GeoNames (CC BY 4.0), dunya/sehirler.txt; nasıl üretildiği dunya/KAYNAK.md içinde.
// Yer kaydı S.yer ve ikinci şehir S.iyer: [ad, enlem, boylam, saat dilimi, ülke, hesap, geç ikindi]. IL listesine [ad, enlem, boylam, {tz,cc,k,as}] olarak girer.
const DUN=(()=>{
 const KUR={SA:'saudi',EG:'egypt',AE:'uae',QA:'qatar',KW:'kuwait',OM:'oman',JO:'jordan',MA:'morocco',EH:'morocco',DZ:'algeria',TN:'tunisia',IR:'tehran',PK:'banuri',ID:'indonesia',BN:'brunei',MV:'maldives',LK:'srilanka',KZ:'kazakhstan',AL:'albania',BG:'bulgaria',NO:'norway'},
  AD={saudi:'Suudi Arabistan, Ümmülkurâ takvimi',egypt:'Mısır Harita Kurumu',uae:'BAE Evkaf Kurumu',qatar:'Katar Takvim Evi',kuwait:'Kuveyt Evkaf Bakanlığı',oman:'Umman Evkaf Bakanlığı',jordan:'Ürdün Evkaf Bakanlığı',morocco:'Fas Evkaf Bakanlığı',algeria:'Cezayir Din İşleri Bakanlığı',tunisia:'Tunus Meteoroloji Enstitüsü',tehran:'Tahran Jeofizik Enstitüsü',banuri:'Câmia Binnûrî Town, Karaçi',indonesia:'Endonezya Din İşleri Bakanlığı',brunei:'Brunei Din İşleri Bakanlığı',maldives:'Maldivler İslam İşleri Bakanlığı',srilanka:'Sri Lanka Âlimler Birliği',kazakhstan:'Kazakistan Dinî İdaresi',albania:'Arnavutluk Müslüman Topluluğu',bulgaria:'Bulgaristan Başmüftülüğü',norway:'Norveç İslam Konseyi',d:'Diyanet, dünya takvimi',m:'Dünya İslam Birliği',i:'Kuzey Amerika İslam Cemiyeti (ISNA)',k:'Karaçi İslam Üniversitesi'},
  STD={m:'mwl',i:'isna',k:'karachi'},
  // Diyanet'in yatsı açısını 16 derece aldığı ülkeler, ötekilerde 17 (tablolarından okunmuş)
  D16='AT BA BE BY CA CH CN CZ DE DK EE FI FR GB GL HR HU IE IS IT KZ LI LT LU LV MD MN NL NO PL RO RS RU SE SI SK UA US'.split(' '),
  // Bu kurumların listesinde yerler dakika farkıyla durur, enlemi gerçek değildir: yalnız boylama bakılır
  BOY=['kuwait','albania','bulgaria'],TEKIK=['kazakhstan'],
  IST='Europe/Istanbul',TEL=Intl.DateTimeFormat().resolvedOptions().timeZone||IST,DF={},OF={},NR={};
 const nor=z=>{if(z in NR)return NR[z];try{NR[z]=new Intl.DateTimeFormat('en',{timeZone:z}).resolvedOptions().timeZone}catch{NR[z]=z}return NR[z]};
 // Bir andaki saat farkı, ms. Fas 20 Eylül 2026'da kalıcı olarak GMT'ye döndü; eski telefonların listesinde bu yok
 const ofs=(z,x)=>{if(x>=Date.UTC(2026,8,20,1)&&/Casablanca|El_Aaiun/.test(z))return 0;const n=z+Math.floor(x/9e5);if(n in OF)return OF[n];
  const f=DF[z]||(DF[z]=new Intl.DateTimeFormat('en-US',{timeZone:z,year:'numeric',month:'numeric',day:'numeric',hour:'numeric',minute:'numeric',hourCycle:'h23'})),p={};for(const y of f.formatToParts(new Date(x)))p[y.type]=+y.value;
  return OF[n]=Date.UTC(p.year,p.month-1,p.day,p.hour%24,p.minute)-Math.floor(x/6e4)*6e4};
 const kod=k=>{const m=k[3].k;return m&&(m=='d'||STD[m])?m:KUR[k[3].cc]||'d'},yap=y=>[y[0],y[1],y[2],{tz:y[3],cc:y[4],k:y[5]||'',as:y[6]?1:0}];
 // Kurumun dosyası: bir kez iner, sonra çevrimdışı durur
 const ist={},js=s=>ist[s]||(ist[s]=new Promise((o,h)=>{const e=document.createElement('script');e.src=s;e.onload=o;e.onerror=()=>{delete ist[s];e.remove();h(Error(s))};document.head.append(e)}));
 const gerek=k=>{const a=kod(k);return AD[a]&&a.length>1?a:''},hazir=k=>typeof DNK!='undefined'&&(!gerek(k)||DNK.isLoaded(gerek(k)));
 const yukle=async k=>{if(hazir(k))return;if(typeof DNK=='undefined')await js('dunya/cekirdek.js');if(!hazir(k))await js(`dunya/${gerek(k)}.js`)};
 const yerle=(a,k)=>{const L=DNK.placesOf(a);if(BOY.includes(a))return L.reduce((b,p)=>Math.abs(p.lon-k[2])<Math.abs(b.lon-k[2])?p:b);
  const n=DNK.nearestPlace(a,+k[1],+k[2]);return n.distanceKm<=30||['qatar','brunei','maldives','srilanka'].includes(a)?n.place:{...n.place,id:a+':x',key:'x',lat:+k[1],lon:+k[2]}};
 const diy=(k,y,m,d)=>DNK.candidateInstants({authority:'diyanet',id:'diyanet:x',key:'x',name:'',country:k[3].cc,lat:+(+k[1]).toFixed(3),lon:+(+k[2]).toFixed(3),tz:k[3].tz,ishaDeg:D16.includes(k[3].cc)?16:17},y,m,d,1,{corrections:false,asr:k[3].as?'hanafi':undefined});
 const SIRA=['fajr','sunrise','dhuhr','asr','maghrib','isha'],
 // Altı vakit, ms. Kurumun hesabı o gün vakit vermiyorsa (yaz gecesi çok kısaysa) Diyanet'in kuralı kullanılır
 hesap=(k,g)=>{const y=g.getFullYear(),m=g.getMonth(),d=g.getDate();
  if(!hazir(k)){const p=adhan.CalculationMethod.Turkey(),v=new adhan.PrayerTimes(new adhan.Coordinates(+k[1],+k[2]),new Date(y,m,d,12),p);return SIRA.map(a=>+v[a])}
  const a=kod(k);let t=null;try{if(STD[a]){const r=DNK.standardTimes({lat:+k[1],lon:+k[2],tz:k[3].tz,date:{year:y,month:m+1,day:d},convention:STD[a],asr:k[3].as?'hanafi':undefined});t=r.times&&Object.fromEntries(SIRA.map(i=>[i,r.times[i].instant]))}
   else if(a!='d')t=DNK.candidateInstants(yerle(a,k),y,m,d,1,{asr:k[3].as?'hanafi':undefined})}catch(e){console.warn(e)}
  const v=t&&SIRA.map(i=>Math.round(+t[i]/6e4)*6e4);if(v&&v.every((x,i)=>x>0&&(!i||x>v[i-1])))return v;return SIRA.map((i,_,__,q=diy(k,y,m,d))=>+q[i])};
 // Mıknatıs sapması, derece: WMM2025 (küçük küresel harmonik hesap), yalnız Türkiye dışında
 return{IST,TEL,KUR,AD,STD,TEKIK,nor,ofs,kod,yap,yukle,hazir,hesap,diy,
  tz:k=>k&&k[3]?k[3].tz:IST,
  // Kişi o yerin saatinde mi (telefonun saat dilimi aynı mı)
  orada:k=>nor(DUN.tz(k))==nor(TEL),
  // Açılışta gereken dosyalar sayfa çizilmeden okunur ki ilk ekran doğru vakitle gelsin
  ilk(){let s={};try{s=JSON.parse(localStorage.getItem('namaz-1')||'{}')}catch{}const L=[s.yer&&s.yer[0]==s.il&&s.yer,s.iy&&s.iyer&&s.iyer[0]==s.iy&&s.iyer].filter(Array.isArray).map(yap);if(!L.length)return;
   for(const f of new Set(['dunya/cekirdek.js',...L.map(gerek).filter(Boolean).map(a=>`dunya/${a}.js`)]))document.write(`<script src="${f}"><\/script>`)}}})();
DUN.ilk();
