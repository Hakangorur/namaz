// Dünya vakitleri: Türkiye dışındaki bir şehirde o ülkenin kendi vakit kurumunun hesabı kullanılır. Kurumu olmayan ülkede Diyanet'in dünya takvimi.
// Hesap: mihrab-methods (MPL-2.0), dunya/cekirdek.js ve ülke dosyaları. Şehirler: GeoNames (CC BY 4.0), dunya/sehirler.txt; nasıl üretildiği dunya/KAYNAK.md içinde.
// Yer kaydı S.yer ve ikinci şehir S.iyer: [ad, enlem, boylam, saat dilimi, ülke, hesap, geç ikindi]. IL listesine [ad, enlem, boylam, {tz,cc,k,as}] olarak girer.
const DUN=(()=>{
 const KUR={SA:'saudi',EG:'egypt',AE:'uae',QA:'qatar',KW:'kuwait',OM:'oman',JO:'jordan',MA:'morocco',EH:'morocco',DZ:'algeria',TN:'tunisia',IR:'tehran',PK:'banuri',ID:'indonesia',BN:'brunei',MV:'maldives',LK:'srilanka',KZ:'kazakhstan',AL:'albania',BG:'bulgaria',NO:'norway',SJ:'norway',MY:'jakim',SG:'muis',BD:'ifb',UZ:'uzb',BA:'riyaset',AZ:'qmi',IQ:'iraq',SY:'syria',LY:'libya'},
  AD={saudi:'Suudi Arabistan, Ümmülkurâ takvimi',egypt:'Mısır Harita Kurumu',uae:'BAE Evkaf Kurumu',qatar:'Katar Takvim Evi',kuwait:'Kuveyt Evkaf Bakanlığı',oman:'Umman Evkaf Bakanlığı',jordan:'Ürdün Evkaf Bakanlığı',morocco:'Fas Evkaf Bakanlığı',algeria:'Cezayir Din İşleri Bakanlığı',tunisia:'Tunus Meteoroloji Enstitüsü',tehran:'Tahran Jeofizik Enstitüsü',banuri:'Câmia Binnûrî Town, Karaçi',indonesia:'Endonezya Din İşleri Bakanlığı',brunei:'Brunei Din İşleri Bakanlığı',maldives:'Maldivler İslam İşleri Bakanlığı',srilanka:'Sri Lanka Âlimler Birliği',kazakhstan:'Kazakistan Dinî İdaresi',albania:'Arnavutluk Müslüman Topluluğu',bulgaria:'Bulgaristan Başmüftülüğü',norway:'Norveç İslam Konseyi',jakim:'Malezya İslami Kalkınma Dairesi (JAKIM) ölçüsü',muis:'Singapur İslam Dini Konseyi (MUIS) ölçüsü',ifb:'Bangladeş İslam Vakfı ölçüsü',uzb:'Özbekistan Müslümanları İdaresi ölçüsü',riyaset:'Bosna-Hersek İslam Birliği ölçüsü',qmi:'Kafkas Müslümanları İdaresi ölçüsü',iraq:'Irak Sünnî Vakıf Divanı ölçüsü',syria:'Suriye Evkaf Bakanlığı ölçüsü',libya:'Libya Evkaf Kurumu ölçüsü',avus:'Victoria İslam Konseyi ölçüsü',d:'Diyanet, dünya takvimi',m:'Dünya İslam Birliği',i:'Kuzey Amerika İslam Cemiyeti (ISNA)',k:'Karaçi İslam Üniversitesi'},
  STD={m:'mwl',i:'isna',k:'karachi'},
  // Kurumun yayımladığı tablolara bakılarak bulunan ölçü: [imsak açısı, yatsı açısı, Hanefî ikindisi, altı vakte eklenen dakika]. Karşılaştırma KAYNAK-ulkeler.md içinde
  OLC={jakim:[18,18,0,[2,-1,3,2,3,2]],muis:[20,18,0,[1,1,2,1,1,1]],ifb:[18,18,1,[2,0,2,0,2,1]],uzb:[15,15,1,[-2,0,5,1,2,0]],riyaset:[18,16,0,[0,-7,1,0,5,0]],qmi:[16,15,1,[0,0,0,0,0,0]],
   // 18 ve 17 derece; öğle ve akşama birer dakika pay. Ölçüm: avustralya/KAYNAK.md
   avus:[18,17,0,[0,0,1,0,1,0]],
   // Kaynak ve ölçümler: resmi-vakit/KAYNAK.md
   iraq:[18,17,0,[0,-2,5,3,4,0]],syria:[18,17,0,[0,0,1,0,3,0]],libya:[18,18,0,[-2,-1,4,0,5,1]]},
  // Irak'ın kuzeyinde (Kerkük, Tuzhurmatu, Hânekîn, Musul) cetveller akşamı 2 dakika daha geç yazar
  KUZ=(a,k,j)=>a=='iraq'&&j==4&&+k[1]>34?2:0,
  // Kurumu tek olmayan yerde bölgede yaygın ölçü; Diyanet tablosunu resmen kullanan kurum
  // Avustralya'da resmî tek kurum yok: Türkçe kullanan Diyanet'in Avustralya takvimini görür (camisi büyük olasılıkla onu asar), ötekiler yerel ölçüyü
  VAR={IN:'k',AF:'k',get AU(){return typeof DIL!='undefined'&&DIL=='tr'?'':'avus'}},GEC=c=>c=='IN'||c=='AF',ORT={AT:'Avusturya İslam Cemaati (İGGÖ), Diyanet tablosu'},
  // Diyanet'in yatsı açısını 16 derece aldığı ülkeler, ötekilerde 17 (tablolarından okunmuş)
  D16='AT BA BE BY CA CH CN CZ DE DK EE FI FR GB GL HR HU IE IS IT KZ LI LT LU LV MD MN NL NO PL RO RS RU SE SI SK UA US'.split(' '),
  // Bu kurumların listesinde yerler dakika farkıyla durur, enlemi gerçek değildir: yalnız boylama bakılır
  BOY=['kuwait','albania','bulgaria'],TEKIK=['kazakhstan','jakim','muis','ifb','uzb','riyaset','qmi'],
  IST='Europe/Istanbul',TELB=Intl.DateTimeFormat().resolvedOptions().timeZone,TEL=TELB||IST,DF={},OF={},NR={};
 const nor=z=>{if(z in NR)return NR[z];try{NR[z]=new Intl.DateTimeFormat('en',{timeZone:z}).resolvedOptions().timeZone}catch{NR[z]=z}return NR[z]};
 // Bir andaki saat farkı, ms. Fas 20 Eylül 2026'da kalıcı olarak GMT'ye döndü; eski telefonların listesinde bu yok
 const ofs=(z,x)=>{if(x>=Date.UTC(2026,8,20,1)&&/Casablanca|El_Aaiun/.test(z))return 0;const n=z+Math.floor(x/9e5);if(n in OF)return OF[n];
  const f=DF[z]||(DF[z]=new Intl.DateTimeFormat('en-US',{timeZone:z,year:'numeric',month:'numeric',day:'numeric',hour:'numeric',minute:'numeric',hourCycle:'h23'})),p={};for(const y of f.formatToParts(new Date(x)))p[y.type]=+y.value;
  return OF[n]=Date.UTC(p.year,p.month-1,p.day,p.hour%24,p.minute)-Math.floor(x/6e4)*6e4};
 // Erbil, Duhok, Süleymaniye ve Halepçe'nin ayrı Evkaf Bakanlığı ve ayrı takvimi var; sınır boylam, enlem noktalarıyla yaklaşık çizilir
 const KBS=[[42.3,36.9],[43.05,36.7],[43.45,36.5],[43.75,36.25],[43.85,35.95],[44.35,35.75],[44.6,35.6],[44.75,35.2],[45.05,34.85],[45.2,34.5],[46.5,34.5]],
  kbol=k=>{if(k[3].cc!='IQ')return false;const x=+k[2],i=KBS.findIndex(p=>x<p[0]);if(i<1)return false;const[a,b]=KBS[i-1],[c,d]=KBS[i];return+k[1]>b+(d-b)*(x-a)/(c-a)},
  // Bulunulan yerin kurumu; yoksa boş
  kur=k=>kbol(k)?'':KUR[k[3].cc]||'';
 const kod=k=>{const m=k[3].k;return m&&(m=='d'||STD[m]&&Math.abs(k[1])<66)?m:kur(k)||VAR[k[3].cc]||'d'},yap=y=>[y[0],y[1],y[2],{tz:y[3],cc:y[4],k:y[5]||'',as:(y[6]??(GEC(y[4])&&!y[5]))?1:0}];
 // Kurumun dosyası: bir kez iner, sonra çevrimdışı durur
 const ist={},js=s=>ist[s]||(ist[s]=new Promise((o,h)=>{const e=document.createElement('script');e.src=s;e.onload=o;e.onerror=()=>{delete ist[s];e.remove();h(Error(s))};document.head.append(e)}));
 const gerek=k=>{const a=kod(k);return AD[a]&&a.length>1&&!OLC[a]?a:''},hazir=k=>typeof DNK!='undefined'&&(!gerek(k)||DNK.isLoaded(gerek(k)));
 const yukle=async k=>{if(hazir(k))return;if(typeof DNK=='undefined')await js('dunya/cekirdek.js');if(!hazir(k))await js(`dunya/${gerek(k)}.js`)};
 const yerle=(a,k)=>{const L=DNK.placesOf(a);if(BOY.includes(a))return L.reduce((b,p)=>Math.abs(p.lon-k[2])<Math.abs(b.lon-k[2])?p:b);
  const n=DNK.nearestPlace(a,+k[1],+k[2]);return n.distanceKm<=30||['qatar','brunei','maldives','srilanka'].includes(a)?n.place:{...n.place,id:a+':x',key:'x',lat:+k[1],lon:+k[2]}};
 const diy=(k,y,m,d)=>DNK.candidateInstants({authority:'diyanet',id:'diyanet:x',key:'x',name:'',country:k[3].cc,lat:+(+k[1]).toFixed(3),lon:+(+k[2]).toFixed(3),tz:k[3].tz,ishaDeg:D16.includes(k[3].cc)?16:17},y,m,d,1,{corrections:false,asr:k[3].as?'hanafi':undefined});
 const SIRA=['fajr','sunrise','dhuhr','asr','maghrib','isha'],
 // YÜKSEK ENLEM (kaynaklar ve ölçümler dunya/KAYNAK.md, "Yüksek enlem"). Diyanet'in kuralı gündüzü ve geceyi beş saatten kısa saymaz; kendi listesindeki en kuzey yerde (69,7) tablosuyla aynıdır.
 // 66 dereceden sonra ikindi oluşmaz ya da öğleye bir saatten çok yaklaşırsa yumuşak geçişle 45. enlemdeki orana dönülür; 80'den sonra bütün vakitler 45. enlemdendir (Dünya İslam Birliği Fıkıh Kurulu, 1406, üçüncü bölge)
 R_=Math.PI/180,gboy=x=>{const n=(x-Date.UTC(2000,0,1,12))/864e5,M=(357.528+.9856003*n)*R_;return(((280.46+.9856474*n+1.915*Math.sin(M)+.02*Math.sin(2*M))%360)+360)%360},
 egim=x=>Math.asin(.39777*Math.sin(gboy(x)*R_))/R_,
 // Kutuplarda boylamın anlamı kalmaz: gün, kullanılan saatin öğlesine göre bölünür
 boyl=(k,x)=>{const o=ofs(k[3].tz,x)/24e4,f=((k[2]-o+540)%360+360)%360-180;return Math.abs(f)>45?o:+k[2]},
 oku=(k,y,m,d)=>{const q=diy(k,y,m,d);return SIRA.map(i=>+q[i])},
 sirali=v=>v.every((x,i)=>x>0&&(!i||x>v[i-1])),
 // Güney yarımküre: kural kuzeyin yazına göre yazılmış. Aynı enlemin kuzeyindeki, güneşin aynı eğimde olduğu gün alınır; vakitler öğleye uzaklıklarıyla taşınır
 ayna=(k,y,m,d)=>{const x=Date.UTC(y,m,d,12),h=(gboy(x)+180)%360;let b=0,e=999;for(let i=176;i<190;i++){const f=Math.abs((gboy(x+i*864e5)-h+540)%360-180);if(f<e){e=f;b=i}}
  const g=new Date(x+b*864e5),n=oku([k[0],-k[1],k[2],{...k[3]}],g.getUTCFullYear(),g.getUTCMonth(),g.getUTCDate()),l=oku(k,y,m,d);return n.map((t,i)=>{const z=l[2]+t-n[2];return Math.abs(z-l[i])<=36e4?l[i]:z})},
 k45=(k,y,m,d)=>oku([k[0],k[1]<0?-45:45,k[2],k[3]],y,m,d),
 yuksek=(k0,y,m,d)=>{const e=+k0[1],k=Math.abs(e)<66?k0:[k0[0],e,boyl(k0,Date.UTC(y,m,d,12)),k0[3]];return Math.abs(e)>80?k45(k,y,m,d):e<-46?ayna(k,y,m,d):oku(k,y,m,d)},
 ikindi=(k0,v,y,m,d)=>{const f=(v[3]-v[2])/36e5;if(Math.abs(k0[1])<66||f>=1)return v;const w=k45([k0[0],k0[1],boyl(k0,Date.UTC(y,m,d,12)),k0[3]],y,m,d);o=(v[4]-v[2])*(w[3]-w[2])/(w[4]-w[2]);v[3]=Math.round((v[2]+(1-f)*o+f*(v[3]-v[2]))/6e4)*6e4;return v},
 // Güneşin o günkü hâli: 1 hiç batmaz, -1 hiç doğmaz, 0 doğar ve batar
 gunes=(k,g)=>{const x=Date.UTC(g.getFullYear(),g.getMonth(),g.getDate(),12)-k[2]*24e4,e=egim(x),a=+k[1];return Math.abs(a+e)-90>-.833?1:90-Math.abs(a-e)<-.833?-1:0},
 // Altı vakit, ms. Kurumun hesabı o gün vakit vermiyorsa (yaz gecesi çok kısaysa) Diyanet'in kuralı kullanılır
 // Açı ölçüsünün fecri ya da yatsısı o enlemde yazın hiç oluşmuyor mu
 KY={},kayip=(a,k)=>{const n=a+(+k[1]).toFixed(1);return KY[n]??=(()=>{const r=DNK.standardTimes({lat:+k[1],lon:+k[2],tz:k[3].tz,date:{year:2026,month:k[1]<0?12:6,day:21},convention:STD[a]});return!r.times||!sirali(SIRA.map(i=>+r.times[i].instant))})()},
 hesap=(k,g)=>{const y=g.getFullYear(),m=g.getMonth(),d=g.getDate();
  if(!hazir(k)){const p=adhan.CalculationMethod.Turkey(),b=e=>{const v=new adhan.PrayerTimes(new adhan.Coordinates(e,+k[2]),new Date(y,m,d,12),p);return SIRA.map(a=>+v[a])},v=b(+k[1]);return sirali(v)?v:b(k[1]<0?-45:45)}
  const a=kod(k),as=k[3].as&&!(GEC(k[3].cc)&&yolu()>0);let t=null;try{if(OLC[a]){const[f,i,h,e]=OLC[a],p=adhan.CalculationMethod.Other();p.fajrAngle=f;p.ishaAngle=i;if(h||as&&!TEKIK.includes(a))p.madhab=adhan.Madhab.Hanafi;const v=new adhan.PrayerTimes(new adhan.Coordinates(+k[1],+k[2]),new Date(y,m,d,12),p);t=Object.fromEntries(SIRA.map((x,j)=>[x,+v[x]+(e[j]+KUZ(a,k,j))*6e4]))}
   else if(STD[a]){const r=DNK.standardTimes({lat:+k[1],lon:+k[2],tz:k[3].tz,date:{year:y,month:m+1,day:d},convention:STD[a],asr:as?'hanafi':undefined});t=r.times&&Object.fromEntries(SIRA.map(i=>[i,r.times[i].instant]))}
   else if(a!='d')t=DNK.candidateInstants(yerle(a,k),y,m,d,1,{asr:k[3].as?'hanafi':undefined})}catch(e){console.warn(e)}
  const v=t&&SIRA.map(i=>Math.round(+t[i]/6e4)*6e4);
  if(v&&sirali(v)){
   // Açı ölçülerinde (MWL, ISNA) yazın fecir kaybolmadan önceki günlerden başlayıp Diyanet'in yumuşak geçişi kullanılır; yoksa imsak ve yatsı bir gecede iki saat oynar
   if(STD[a]&&Math.abs(k[1])>=48&&kayip(a,k)){const q=yuksek(k,y,m,d);if(Math.abs(q[1]-v[1])>72e4||Math.abs(q[4]-v[4])>72e4)return ikindi(k,q,y,m,d);
    if(k[1]*egim(Date.UTC(y,m,d,12))>0)v[0]=Math.min(v[1]-6e4,Math.max(v[0],q[0]));k[1]*egim(Date.UTC(y,m,d,12))>0&&(v[5]=Math.max(v[4]+6e4,Math.min(v[5],q[5])))}
   return a=='norway'?v:ikindi(k,v,y,m,d)}
  return ikindi(k,yuksek(k,y,m,d),y,m,d)};
 // Mıknatıs sapması, derece: WMM2025 (küçük küresel harmonik hesap), yalnız Türkiye dışında
 return{IST,TEL,TELB,KUR,kur,kbol,AD,STD,VAR,ORT,TEKIK,nor,ofs,kod,yap,yukle,hazir,hesap,diy,gunes,boyl,
  tz:k=>k&&k[3]?k[3].tz:IST,
  // Kişi o yerin saatinde mi (telefonun saat dilimi aynı mı)
  orada:k=>nor(DUN.tz(k))==nor(TEL),
  // Açılışta gereken dosyalar sayfa çizilmeden okunur ki ilk ekran doğru vakitle gelsin
  ilk(){let s={};try{s=JSON.parse(localStorage.getItem('namaz-1')||'{}')}catch{}const L=[s.yer&&s.yer[0]==s.il&&s.yer,s.iy&&s.iyer&&s.iyer[0]==s.iy&&s.iyer].filter(Array.isArray).map(yap);if(!L.length)return;
   for(const f of new Set(['dunya/cekirdek.js',...L.map(gerek).filter(Boolean).map(a=>`dunya/${a}.js`)]))document.write(`<script src="${f}"><\/script>`)}}})();
DUN.ilk();
