// Bayram, arefe ve Aşure'de ne yapılır: gün penceresinin içindeki kısım. gunler.js'ten hemen önce yüklenir. Hükümler mezhebe göredir, dayanak: dunya-dili/KAYNAK-bayram.md
// S.yol: 0 Hanefî, 1 Şâfiî, 2 Caferî, 3 Mâlikî, 4 Hanbelî. Her hüküm o mezhebin iki kitabında okundu.
const BYT={a:'اللَّهُ أَكْبَرُ اللَّهُ أَكْبَرُ، لَا إِلَٰهَ إِلَّا اللَّهُ وَاللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ وَلِلَّهِ الْحَمْدُ',o:'Allâhü ekber Allâhü ekber, lâ ilâhe illallâhü vallâhü ekber, Allâhü ekber ve lillâhil hamd',m:'Allah en büyüktür, Allah en büyüktür. Allah’tan başka ilah yoktur, Allah en büyüktür. Allah en büyüktür, hamd Allah’a aittir.'},
 BYS=['اللَّهُ أَكْبَرُ ','Allâhü ekber ','Allah en büyüktür, '],
 BYC={r:['، اللَّهُ أَكْبَرُ عَلَى مَا هَدَانَا','Allâhü ekberu alâ mâ hedânâ','Bize yol gösterdiği için Allah en büyüktür.'],k:['، اللَّهُ أَكْبَرُ عَلَى مَا رَزَقَنَا مِنْ بَهِيمَةِ الْأَنْعَامِ','Allâhü ekberu alâ mâ razekanâ min behîmetil en’âm','Bize verdiği kurbanlık hayvanlar için Allah en büyüktür.']},
 // Teşrik tekbirinin hükmü ve vakti
 BYH=['Arefe günü sabah namazından bayramın dördüncü günü ikindi namazına kadar, her farzın ardından bir kez söylemek vaciptir. Kadın erkek, cemaatle ya da tek başına kılan herkes söyler.','Arefe günü sabah namazından bayramın dördüncü günü ikindi namazına kadar, farz ve nafile namazların ardından söylemek sünnettir.','Bayramın birinci günü öğle namazından başlayarak art arda on farz namazın ardından söylemek müstehaptır.','Bayramın birinci günü öğle namazından dördüncü günü sabah namazına kadar, farz namazların ardından söylemek müstehaptır. Yalnız üç kez “Allâhü ekber” demek de yeter.','Arefe günü sabah namazından bayramın dördüncü günü ikindi namazına kadar, cemaatle kılınan farzların ardından söylemek sünnettir.'],
 // Bayram namazı: hükmü, sonra kılınışı
 BYN=[['Cuma namazı kendisine farz olana vaciptir. Cemaatle kılınır, kaçıran kaza etmez.','Birinci rekâtta Sübhâneke’den sonra eller kaldırılarak üç tekbir daha alınır. Sonra Fâtiha ve sûre okunur.','İkinci rekâtta Fâtiha ve sûreden sonra yine üç tekbir alınır, ardından rükûya gidilir.'],
  ['Müekked sünnettir. Cemaatle ya da tek başına kılınabilir.','Birinci rekâtta açılış duasından sonra yedi tekbir daha alınır. Sonra Fâtiha ve sûre okunur.','İkinci rekâtta ayağa kalkınca, okumaya başlamadan beş tekbir alınır.'],
  ['Günümüzde müstehaptır. Cemaatle ya da tek başına kılınabilir.','Her iki rekâtta Fâtiha ve sûreden sonra tekbirler alınır, tekbirlerin arasında kunut okunur.','Tekbirlerin sayısını merciler farklı söyler. Camide imama uy.'],
  ['Müekked sünnettir.','Birinci rekâtta başlangıç tekbiriyle birlikte yedi tekbir alınır. Sonra Fâtiha ve sûre okunur.','İkinci rekâtta ayağa kalkınca, okumaya başlamadan beş tekbir alınır.'],
  ['Farz-ı kifâyedir. Kaçıran isterse aynı şekilde kılar.','Birinci rekâtta başlangıç tekbiriyle birlikte yedi tekbir alınır. Sonra Fâtiha ve sûre okunur.','İkinci rekâtta ayağa kalkınca, okumaya başlamadan beş tekbir alınır.']],
 BYF=['Namaza giderken içinden tekbir getir.','Bayram gecesi gün batımından bayram namazına kadar tekbir getirmek sünnettir.','Bayram gecesi akşam ve yatsının, sonra sabahın ve bayram namazının ardından tekbir getirmek müstehaptır.','Namaza giderken sesli tekbir getirmek müstehaptır.','Bayram gecesi ve namaza giderken tekbir getirmek sünnettir.'];
// Tutulma namazı: [güneş, ay]
const TUV='Vakti tutulma başlayınca girer, bitince çıkar. Sonradan kaza edilmez.',TUI='İki rekâttır. Her rekâtta iki kez okunur, iki kez rükû yapılır.',
 TUK=[[['Bu namaz sünnettir. Cemaatle iki rekât kılınır, cemaat yoksa tek başına kılınır.','Öteki nafileler gibi her rekâtta bir rükû yapılır.','Güneş tam tepedeyken ve öteki kerahat vakitlerinde kılınmaz, dua edilir.',TUV],['Herkes tek başına iki rekât kılar.','Öteki nafileler gibi her rekâtta bir rükû yapılır.',TUV]],
  [['Bu namaz sünnettir. Cemaatle kılınması da sünnettir.',TUI,TUV],['Bu namaz sünnettir. Cemaatle kılınması da sünnettir.',TUI,TUV]],
  [['Vaciptir.','İki rekâttır. Her rekâtta beş rükû yapılır.','Tutulma başlayınca kılınır, sona bırakılmaz.'],['Vaciptir.','İki rekâttır. Her rekâtta beş rükû yapılır.','Tutulma başlayınca kılınır, sona bırakılmaz.']],
  [['Müekked sünnettir.',TUI,'Güneş biraz yükselince vakti girer, öğleye kadar kılınır.'],['Herkes tek başına, öteki nafileler gibi ikişer rekât kılar.']],
  [['Bu namaz sünnettir. Cemaatle ya da tek başına kılınır.',TUI,'Kerahat vaktine rastlarsa kılınmaz, dua edilir.',TUV],['Bu namaz sünnettir. Cemaatle ya da tek başına kılınır.',TUI,'Kerahat vaktine rastlarsa kılınmaz, dua edilir.',TUV]]];
// Bulunulan yerde görülecek tutulmalar, gün satırı biçiminde. tutulma.js ve zengin gokte() yoksa liste boştur
let tuS='',tuL=[];const gTut=()=>{if(typeof tutulma!='function'||!S.il||!gokte(0,0,0).uz)return[];const k=yer_(),z=[S.gun,S.il,k[1],k[2]].join();if(z!=tuS){tuS=z;const[y,m,d]=S.gun.split('-').map(Number);
  tuL=tutulma(+k[1],+k[2],new Date(y,m-1,d).getTime()-432e5,2).map(t=>[anah(yerGun(t.bas)),t.tur=='g'?'Güneş tutulması':'Ay tutulması','',1,'t',t]).filter(x=>x[0]>=S.gun)}return tuL},
 tuNot=x=>`Bulunduğun yerde ${saat(x[5].bas)} ile ${saat(x[5].son)} arasında görülür. Saatler hesapla bulundu, birkaç dakika oynayabilir.${x[5].tur=='g'?' Güneşe çıplak gözle bakma, gözüne kalıcı zarar verebilir.':''}`;
const byUl=L=>`<ul class="byl">${L.map(x=>`<li>${x}</li>`).join('')}</ul>`,byKat=(b,h)=>`<details class="gud byd"><summary>${b}</summary>${h}</details>`,
 // Tekbirin sözü. Şâfiî'de baştaki tekbir üçtür, Caferî'de sonuna hamd sözü eklenir
 byTek=(kur)=>{const y=yolu(),b=y==1?BYS:['','',''],c=y!=2?[]:kur?[BYC.r,BYC.k]:[BYC.r];return okuma([b[0]+BYT.a+c.map(x=>x[0]).join(''),`<span>${b[1]+BYT.o}</span>${c.map(x=>`, <span>${x[1]}</span>`).join('')}`,`<span>${b[2]+BYT.m}</span>${c.map(x=>` <span>${x[2]}</span>`).join('')}`])},
 byTes=()=>byKat('Teşrik tekbiri',`<p>${BYH[yolu()]}</p>${byTek(1)}${/[124]/.test(yolu())?'<p class="kcn">Hacda olan için vakti farklıdır.</p>':''}`),
 byNam=g=>{const[y,m,d]=g.split('-').map(Number),N=BYN[yolu()];return byKat('Bayram namazı',`<p>${N[0]}</p>${byUl(['İki rekâttır. Ezan ve kamet okunmaz.',N[1],N[2],'Namazdan sonra hutbe okunur.'])}<p><span>Bayram sabahı güneşin doğuşu: ${saat(hesapla(S.il,new Date(y,m-1,d,12))[1])}.</span> <span>Namaz, güneş biraz yükselince kılınır. Saatini caminden öğren.</span></p>`)},
 // Günün işleri. ad: gunler.js'teki ad, k: kaçıncı gün, g: o günün tarihi
 gYap=(ad,k,g)=>{const y=yolu(),s=y==2?'Gusül almak müstehaptır.':'Gusül al, güzel koku sürün, en güzel elbiseni giy.',d=y==2?[]:['Namazdan mümkünse başka bir yoldan dön.'],t='“Allah bizden de sizden de kabul etsin” diyerek bayramlaş.',f='Fitreni vermediysen bayram namazından önce ver.',yr=guOt(g,1);
  if(ad=='Ramazan Bayramı arefesi')return byUl([f])+byNam(yr);
  if(ad=='Ramazan Bayramı')return k>1?'':byUl([s,'Bayram namazından önce bir şey ye, hurma güzeldir.',f,BYF[y],...d,t])+byNam(g)+(y==2?byKat('Bayram tekbiri',byTek(0)):'');
  if(ad=='Kurban Bayramı arefesi')return(y==2||y==3?'':byTes())+byNam(yr);
  if(ad=='Kurban Bayramı')return(k>1?'':byUl([s,'Yemeği bayram namazından sonraya bırak.','Kurban, bayram namazından sonra kesilir.',...d,t])+byNam(g))+(y==2&&k>3?'':byTes());
  if(/ tutulması$/.test(ad)){const K=TUK[y][ad[0]=='G'?0:1];return byKat('Tutulma namazı',`<p>${K[0]}</p>`+(K[1]?byUl(K.slice(1)):''))}
  if(/^(Miraç|Berat|Regaib|Mevlid) Kandili$/.test(ad)&&guKul()=='TR'&&y!=2)return byUl(['Bu geceye özel, belirlenmiş bir ibadet yoktur.','Dua, istiğfar ve nafile namazla geçirilebilir.']);
  return''},
 // Kutlama yazısı: ana ekrandaki gün satırının altında ve pencerenin başında
 gKut=ad=>/^(Ramazan|Kurban) Bayramı(’nın|$)/.test(ad)?'Bayramın mübarek olsun':/Kandili$/.test(ad)?'Kandilin mübarek olsun':'',
 gKart=t=>`<div class="gkt"><svg viewBox="0 0 120 44" aria-hidden="true"><path class="h" d="M66 6a16 16 0 1 0 8 27A19 19 0 0 1 66 6Z"/><path d="M84 13l1.900 4.600 4.900.4-3.700 3.200 1.100 4.800-4.200-2.600-4.200 2.600 1.100-4.800-3.700-3.200 4.900-.4zM22 22h14M100 22h14M8 22h6M106 22"/></svg><b>${t}</b></div>`,
 // Bildirimin sonuna eklenen tek cümle. v: 0 sabah, 1 öğle, 3 akşam. Yeni bildirim göndermez
 gEk=(g,v)=>{const y=yolu(),L=gnl(),t=(ad,n=0)=>L.some(x=>x[1]==ad&&guFark(x[0],g)==n),b=L.find(x=>x[1]=='Kurban Bayramı'&&guFark(g,x[0])>=-1&&guFark(g,x[0])<=3),k=b?guFark(g,b[0]):9;
  if(v==0)return t('Ramazan Bayramı')||t('Kurban Bayramı')?'Bayramın mübarek olsun.':'';
  if(v==1)return b&&(y==2?k>=0&&k<=1:y==3?k>=0&&k<=2:1)?'Farzdan sonra teşrik tekbirini unutma.':'';
  if(v==3){if(y!=2&&t('Kurban Bayramı arefesi',1))return'Yarın arefe, hacda olmayanlara oruç tavsiye edilir.';if(y!=2&&t('Aşure günü',2))return'Aşure orucuna yarın başlanabilir.';const n=L.find(x=>x[0]==g&&x[4]=='k'&&!x[5]?.z);return n?`Bu gece ${n[5]?.h||n[1]}.`:''}return''};
