// Özel günler ülkeye ve mezhebe göre. gunler.js'ten hemen önce yüklenir. Kaynaklar: KAYNAK-gunler.md
// Kural: gün, yalnız o ülke ya da mezhep için kaynağı okunduysa listeye girer. Türkiye'nin listesi (GNT, HAT) olduğu gibi kalır.
// Hicrî aybaşları, 1448 Receb'den başlayarak. GUT: Diyanet ve Ümmülkurâ; GUM: Endonezya, Malezya, Brunei, Singapur (hilâl 3°, uzaklık 6,4° ölçütü, 2027 resmî listeleriyle aynı)
// İkinci kaynağı bulunana kadar ortak listeyi görenler: BN:'mnvy', KW:'mvy', OM:'mvy', AE:'vy', DZ:'vy'; İran'da ayların bir gün sonra başlaması (iki-kaynak.md, B)
const GUT='2026-12-10 2027-01-09 2027-02-08 2027-03-09 2027-04-08 2027-05-07 2027-06-06 2027-07-05 2027-08-03 2027-09-02 2027-10-01 2027-10-31 2027-11-29 2027-12-29 2028-01-28 2028-02-26 2028-03-27 2028-04-26 2028-05-25 2028-06-24 2028-07-23 2028-08-21 2028-09-20 2028-10-19 2028-11-18 2028-12-17 2029-01-16'.split(' '),
 GUM='2026-12-11 2027-01-09 2027-02-08 2027-03-10 2027-04-09 2027-05-08 2027-06-06 2027-07-06 2027-08-04 2027-09-02 2027-10-02 2027-10-31 2027-11-30 2027-12-29 2028-01-28 2028-02-27 2028-03-28 2028-04-26 2028-05-26 2028-06-24 2028-07-24 2028-08-22 2028-09-20 2028-10-20 2028-11-18 2028-12-18 2029-01-16'.split(' '),
 GUA=['Muharrem','Safer','Rebîülevvel','Rebîülâhir','Cemâziyelevvel','Cemâziyelâhir','Receb','Şaban','Ramazan','Şevval','Zilkade','Zilhicce'],
 // m Miraç, b Berat, n Nüzûl-i Kur'an, v Mevlid, y hicrî yılbaşı. Ramazan, son on gece, bayramlar, arefe ve Aşure her yerde vardır
 GUU={ID:'mbnvy',MY:'mbnvy',SG:'mbnvy',PK:'mbv',BD:'bv',IN:'v',EG:'mbvy',MA:'vy',SA:'',QA:''},GUG='mbv',
 guOt=(g,n)=>new Date(Date.parse(g)+n*864e5).toISOString().slice(0,10),
 // Türkçe kullanan ve Bosna-Hersek (Diyanet takvimine uyar) Türkiye listesini görür. Listede olmayan ülkede dilin ülkesi, o da yoksa ortak liste
 guKul=()=>{const c=yerCc();return DIL=='tr'||c=='TR'||c=='BA'?'TR':GUU[c]!=null?c:{ur:'PK',id:'ID',ms:'MY',hi:'IN'}[DIL]||''},
 // Pakistan, Hindistan, Bangladeş ve İran'da ay genellikle bir gün sonra başlar; ilan farklıysa kişi pencereden düzeltir (S.gk)
 guAy=()=>{const c=yerCc(),L=/^(ID|MY|BN|SG)$/.test(c)?GUM.slice():GUT.map(g=>/^(PK|IN|BD)$/.test(c)?guOt(g,1):g),k=S.gk&&S.gk[0]==c?S.gk[1]:0;if(c=='ID')L[0]='2026-12-10';
  // Avustralya'da 2027 Ramazan Bayramı 10 Mart (avustralya/KAYNAK.md). Türkçe kullanan Diyanet tarihini görür: Türk camileri Türkiye'ye uyar
  if(c=='AU'&&DIL!='tr')L[3]='2027-03-10';return k?L.map(g=>guOt(g,k)):L},
 guGenel='Kimi âlimler bu günü ayrıca kutlamayı uygun görmez.',
 guKadir=()=>['Âlimlerin kimi yirmi birinci, kimi yirmi yedinci gece der.','İmam Şâfiî’nin görüşü yirmi bir ya da yirmi üçüncü geceye yakındır.','','Mâlikî kitaplarına göre yeri yıldan yıla değişebilir.','Hanbelî kitaplarında en çok yirmi yedinci gece umulur.'][yolu()]||'',
 guBerat=k=>k=='EG'?'Mısır Fetva Kurumu bu geceyi ibadetle, gündüzünü oruçla geçirmeyi tavsiye eder.':yolu()==0?'Hanefî kitaplarında bu geceyi ibadetle geçirmek tavsiye edilir.':yolu()==4?'Hanbelî kitaplarında bu gecenin fazileti yazar, ona özel uzun namazlar ise asılsız sayılır.':'Bu geceye özel, belirlenmiş bir ibadet yoktur. Dua, istiğfar ve nafile namazla geçirilebilir.',
 guDua='Bu gecenin duası: Allah’ım, sen affedicisin, affetmeyi seversin, beni de affet. Tirmizî 3513.';
let guSon='';
const gunKur=()=>{const c=yerCc(),k=guKul(),cf_=yolu()==2,L=guAy(),z=[c,k,yolu(),L[0]].join();if(z==guSon)return;guSon=z;
 const ayA=i=>GUA[(i+6)%12],koy=(G,H)=>{GNL.splice(0,99,...G);GNK.splice(0,99,...G);HAY.splice(0,99,...H);
   // Ana ekranın Ramazan ve kandil hâli de aynı listeden
   const R=G.filter(x=>x[4]=='r').map(x=>[x[0],x[3]]),K=Object.fromEntries(G.filter(x=>x[4]=='k').map(x=>[x[0],x[5]?.h||x[1]])),deg=JSON.stringify([R,Object.entries(K).sort()])!=JSON.stringify([RMZ,Object.entries(KAN).sort()]);
   RMZ.splice(0,9,...R);for(const g in KAN)delete KAN[g];Object.assign(KAN,K);if(deg)setTimeout(ui)},
  tam=L.slice(0,-1).map((g,i)=>[g,ayA(i),Math.round((Date.parse(L[i+1])-Date.parse(g))/864e5)]),
  kay=L.map((g,i)=>Math.round((Date.parse(g)-Date.parse(GUT[i]))/864e5)),oyn=kay.some(Boolean),HY=oyn||k!='TR'?tam:HAT;
 if(k=='TR'&&!cf_){if(!oyn)return koy(GNT,HAT);
  return koy(GNT.map(x=>{const i=x[1]=='Ramazan Bayramı arefesi'?GUT.indexOf(guOt(x[0],1)):GUT.findLastIndex(g=>g<=x[0]),y=[...x];y[0]=guOt(x[0],kay[i]);if(x[4]=='r')y[3]=tam[i][2];return y}),HY)}
 const G=[],F=GUU[k]??GUG,gen=GUU[k]==null&&k!='TR'?' '+guGenel:'';
 L.slice(0,-1).forEach((b,i)=>{const e=(n,ad,ka,s,t,o)=>G.push([guOt(b,n-1),ad,ka,s,t,o]),gece=(n,ad,ka,not,h,gz)=>e(n-1,ad,ka,1,'k',{n:not,h,z:gz}),gun=(n,ad,ka,not)=>e(n,ad,ka,1,'g',{n:not}),a=ayA(i),v=x=>!cf_&&F.includes(x);
  if(a=='Receb'){if(cf_){gun(13,'İmam Ali’nin doğum günü','İmam Ali’nin doğum gününe','Şiî geleneğinde İmam Ali’nin doğumu bugün kutlanır.');gun(27,'Meb’as günü','Meb’as gününe','Peygamber Efendimize peygamberliğin verilişi bugün anılır. Bugün oruç tutmak müstehaptır.')}
   if(v('m'))gece(27,'Miraç Kandili','Miraç Kandili’ne','Peygamber Efendimizin (s.a.v.) gece yolculuğu ve göğe yükselişi anılır.'+gen)}
  if(a=='Şaban'){if(cf_)gun(15,'İmam Mehdî’nin doğum günü','İmam Mehdî’nin doğum gününe','Şiî geleneğinde On İkinci İmam’ın doğumu bugün kutlanır.');
   if(v('b'))gece(15,'Berat Kandili','Berat Kandili’ne',guBerat(k)+gen)}
  if(a=='Ramazan'){e(1,'Ramazan','Ramazan’a',tam[i][2],'r');if(v('n'))gun(17,'Nüzûl-i Kur’an','Nüzûl-i Kur’an gününe','Kur’an’ın indirilişi bugün anılır. Bugün biraz Kur’an okumak güzeldir.');
   if(cf_){for(const n of[19,21,23])gece(n,n==19?'Kadir geceleri':`Ramazan’ın ${n}. gecesi`,'Kadir gecelerine','Kadir Gecesi Ramazan’ın on dokuz, yirmi bir ve yirmi üçüncü gecelerinde aranır, en çok da yirmi üçüncü gecede. Bu gecelerde gusletmek müstehaptır.',`Ramazan’ın ${n}. gecesi`);gun(21,'İmam Ali’nin şehadeti','İmam Ali’nin şehadet gününe','İmam Ali’nin şehadeti anılır. Yas günüdür.')}
   else for(const n of[21,23,25,27,29])if(n<=tam[i][2])gece(n,n==21?'Ramazan’ın son on gecesi':`Ramazan’ın ${n}. gecesi`,n==21?'Ramazan’ın son on gecesine':'27. geceye','Kadir Gecesi Ramazan’ın son on gecesinde, en çok da tek gecelerde aranır. '+(guKadir()?guKadir()+' ':'')+guDua,`Ramazan’ın ${n}. gecesi`,n!=21&&n!=27);
   e(tam[i][2],'Ramazan Bayramı arefesi','arefeye',1,'a')}
  if(a=='Şevval')e(1,'Ramazan Bayramı','Ramazan Bayramı’na',3,'b');
  if(a=='Zilhicce'){e(9,'Kurban Bayramı arefesi','arefeye',1,'a');e(10,'Kurban Bayramı','Kurban Bayramı’na',4,'b');if(cf_)gun(18,'Gadîr-i Hum günü','Gadîr-i Hum gününe','Gadîr-i Hum anılır. Bugün oruç tutmak müstehaptır.')}
  if(a=='Muharrem'){if(cf_){gun(9,'Tâsûâ','Tâsûâ gününe','Muharrem’in dokuzuncu günüdür. Yas günüdür.');gun(10,'Âşûrâ','Âşûrâ gününe','İmam Hüseyin’in ve yanındakilerin Kerbelâ’daki şehadeti anılır. Yas günüdür.')}
   else{if(v('y'))gun(1,'Hicri yılbaşı','Hicri yılbaşına','Yeni hicrî yılın hayırlı olsun.');gun(10,'Aşure günü','Aşure gününe')}}
  if(a=='Safer'&&cf_){gun(20,'Erbaîn','Erbaîn gününe','Kerbelâ şehitleri, Âşûrâ’nın kırkıncı gününde anılır.');gun(28,'Peygamber Efendimizin vefatı','Peygamber Efendimizin vefat gününe','Peygamber Efendimizin vefatı ve İmam Hasan’ın şehadeti anılır. Yas günüdür.')}
  if(a=='Rebîülevvel'){if(cf_)gun(17,'Mevlid günü','Mevlid gününe','Peygamber Efendimizin ve İmam Cafer es-Sâdık’ın doğumu anılır. Bugün oruç tutmak müstehaptır.');else if(v('v'))gun(12,'Mevlid günü','Mevlid gününe','Peygamber Efendimizin (s.a.v.) doğumu anılır. Ona salavat getirmek güzeldir.'+gen)}});
 // Bir güne düşen iki kayıttan gece önce gelir; Kurban arefesi gibi günler sırayla kalır
 G.sort((a,b)=>a[0]<b[0]?-1:a[0]>b[0]?1:(a[4]=='k'?0:1)-(b[4]=='k'?0:1));koy(G,HY)},
 // Türkiye takvimi dışında: hilâl ilanı farklıysa bir gün düzeltme satırı
 guDuz=()=>{const e=$('gudz');if(!e)return;const c=yerCc(),ac=guKul()!='TR'||/^(ID|MY|BN|SG|PK|IN|BD|IR|AU)$/.test(c),k=S.gk&&S.gk[0]==c?S.gk[1]:0;e.hidden=!ac;$('gukn').textContent=(ac&&!(c=='AU'&&DIL=='tr')?'Tarihler hesapla yazıldı.':'Tarihler Diyanet takviminden.')+(c=='AU'?' Avustralya’da camiler bayramı ayrı günlerde yapabilir, camine sor.':'')+' Kandil, yazılan günün akşamı başlar.';$('gug').disabled=k<0;$('gui').disabled=k>0},
 guKay=n=>{const c=yerCc(),k=S.gk&&S.gk[0]==c?S.gk[1]:0,y=Math.max(-1,Math.min(1,k+n));S.gk=y?[c,y]:0;buzz(8);sakla();ui();guYaz();$('gun').onclick()};
