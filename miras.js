// Miras payları: yalnız eş, çocuk, anne, baba. Beş mezhep, bütün diller. Türkçe + Türkiye dışında yasa sözü geneldir, lira yerine kesir ve yüzde yazılır (yab). Dayanak: miras/KAYNAK.md, her hüküm en az iki kaynaktan. Kaynağa bakmadan değiştirme.
// Hesap yalnız kitaplarda açıkça yazılı durumlarda yapılır; ötekinde {dur} döner, tahmin yürütülmez. Denemesi: miras/dene.cjs. Hiçbir cevap saklanmaz.
const mrHesap=(()=>{
const obeb=(a,b)=>b?obeb(b,a%b):Math.abs(a);
const K=(p,q=1)=>{const g=obeb(p,q)||1;return[p/g,q/g]};           // kesir
const ekl=(a,b)=>K(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),cik=(a,b)=>ekl(a,[-b[0],b[1]]),carp=(a,b)=>K(a[0]*b[0],a[1]*b[1]);
// d: {mez, cins:'e'|'k' (vefat eden), es:0|1|2 (2: birden fazla hanım), anne, baba, ogul, kiz, torun, buyuk, kardes}
// Sonuç: {soru:'torun'|'buyuk'|'kardes'} | {dur:neden} | {pay:[{kim,sayi,toplam,tek,neden}]}
function miras(d){
  const caf=d.mez=='caferi',cocuk=d.ogul+d.kiz,ebeveyn=d.anne||d.baba,bir=K(1);
  if(!cocuk&&!ebeveyn)return{dur:'yakinyok'};
  if(!caf&&!d.ogul&&!d.baba)return{dur:'kalan'};                  // kalan, kardeş, dede, amca gibi yakınlara geçebilir
  if(caf?!cocuk:!d.ogul){if(d.torun==null)return{soru:'torun'};if(d.torun)return{dur:'torun'}}
  if(!caf&&!(d.anne&&d.baba)){if(d.buyuk==null)return{soru:'buyuk'};if(d.buyuk)return{dur:'buyuk'}}
  const kardesOnemli=d.anne&&d.baba&&(!cocuk||(caf&&!d.ogul&&d.kiz==1&&!(d.es&&d.cins=='k'))); // koca varsa artan kalmaz, kardeşin etkisi yok
  if(kardesOnemli&&d.kardes==null)return{soru:'kardes'};
  const kar=kardesOnemli&&d.kardes;
  if(caf&&kar&&cocuk)return{dur:'sulh'};
  const L=[],ekle=(kim,sayi,toplam,neden)=>L.push({kim,sayi,toplam,neden});
  let es=null;
  if(d.es){es=d.cins=='k'?(cocuk?K(1,4):K(1,2)):(cocuk?K(1,8):K(1,4));
    ekle(d.cins=='k'?'koca':'hanim',1,es,cocuk?'esCocuk':'esTek')}
  const kalan=es?cik(bir,es):bir;
  if(d.ogul){                                                      // oğul varsa artan çocukların
    let r=kalan;
    for(const k of['anne','baba'])if(d[k]){ekle(k,1,K(1,6),'altida');r=cik(r,K(1,6))}
    const b=2*d.ogul+d.kiz;
    ekle('ogul',d.ogul,carp(r,K(2*d.ogul,b)),d.kiz?'ikiBir':L.length?'artan':'hepsi');
    if(d.kiz)ekle('kiz',d.kiz,carp(r,K(d.kiz,b)),'ikiBir');
  }else if(d.kiz){
    const kf=d.kiz==1?K(1,2):K(2,3);
    let s=kf;for(const k of['anne','baba'])if(d[k])s=ekl(s,K(1,6));
    const art=cik(kalan,s);
    if(art[0]<0)return{dur:'yetmez'};
    if(caf){                                                       // artan, eş dışındakilere payları oranında döner
      const f=x=>carp(kalan,K(x[0]*s[1],x[1]*s[0])),n=art[0]?'donen':'';
      for(const k of['anne','baba'])if(d[k])ekle(k,1,f(K(1,6)),n||'altida');
      ekle('kiz',d.kiz,f(kf),n||(d.kiz==1?'yarim':'ucteiki'));
    }else{                                                         // baba burada hep hayatta: altıda bir + artan
      if(d.anne)ekle('anne',1,K(1,6),'altida');
      ekle('baba',1,ekl(K(1,6),art),art[0]?'altidaArtan':'altida');
      ekle('kiz',d.kiz,kf,d.kiz==1?'yarim':'ucteiki');
    }
  }else if(d.anne&&d.baba){
    const a=kar?K(1,6):!caf&&es?carp(kalan,K(1,3)):K(1,3);
    ekle('anne',1,a,kar?'kardes':!caf&&es?'kalanUcte':'ucte');
    ekle('baba',1,cik(kalan,a),'artan');
  }else ekle(d.anne?'anne':'baba',1,kalan,es?'artan':'hepsi');
  for(const x of L)x.tek=carp(x.toplam,K(1,x.sayi));
  return{pay:L};
}
return Object.assign(miras,{K,ekl,carp,obeb})})();
// Ekran: Yakınım için > "Borç, vasiyet ve miras" içinden, o bölümün görünmediği mezhep ve ülkelerde Kabir girişinden açılır
const mrVar=()=>true;
const mrAc=(()=>{const yab=()=>!(DIL=='tr'&&yerCc()=='TR');const {carp,obeb}=mrHesap,MEZ={hanefi:'Hanefî',safii:'Şâfiî',maliki:'Mâlikî',hanbeli:'Hanbelî',caferi:'Caferî'};
const KAYNAK={hanefi:'Kudûrî, el-Muhtasar; Mevsılî, el-İhtiyâr',safii:'Nevevî, el-Minhâc; Şirbînî, el-İknâ',maliki:'İbn Ebû Zeyd, er-Risâle; Halîl, el-Muhtasar',hanbeli:'İbn Kudâme, el-Umde; Buhûtî, er-Ravdu’l-murbi‘',caferi:'Sistânî, Tam İlmihal; Muhakkık el-Hillî, Şerâiu’l-İslâm; Şehîd-i Evvel, el-Lum‘a'};
const ONCE=['Eşi hamile ya da ailede doğumu beklenen bir bebek var.','Mirasçılardan biri ondan sonra, mal paylaşılmadan vefat etti.','Bir yakınıyla aynı olayda vefat etti, kimin önce öldüğü bilinmiyor.','Mirasçılardan birinden uzun zamandır haber alınamıyor.','Yakın zamanda eşinden boşanmıştı, boşanıyordu ya da son hastalığında evlendi.','Nikâh dışı doğmuş bir çocuk var.','Mirasçılardan biri başka bir dinden.','Vefatına, kazayla da olsa, mirasçılardan biri sebep oldu.','Malın bir kısmı ortak, rehinli ya da kime ait olduğu belli değil.'],GECICI='Eşiyle nikâhı süreli (geçici) nikâhtı.';
const KAYNAK_={hanefi:['Kudûrî','el-İhtiyâr'],safii:['Minhâc','el-İknâ'],maliki:['Risâle','Muhtasar-ı Halîl'],hanbeli:['Umde','er-Ravdu’l-murbi‘'],caferi:['Sistânî','Şerâi‘','Lum‘a']};
const DUR={
 once:'Bu durum payları değiştirebilir.',
 yakinyok:'Çocuğu, annesi ve babası hayatta değilse miras kardeş ve öteki akrabalara da geçebilir.',
 kalan:'Oğlu ve babası hayatta değilse malın bir kısmı kardeş, dede ya da amca gibi yakınlara geçebilir.',
 torun:'Torunların da payı olabilir. Bu, ötekilerin payını değiştirebilir.',
 buyuk:'Büyükannenin ya da dedenin de payı olabilir.',
 sulh:'Bu durumda malın küçük bir parçası için mirasçıların kendi aralarında anlaşması gerekir.',
 yetmez:'Bu ailede paylar toplanınca malın tamamını geçiyor. Payların nasıl azaltılacağı ayrıca hesaplanır.'};
const NEDEN={esCocuk:t=>`Vefat edenin çocuğu olduğu için ${t}.`,esTek:t=>`Vefat edenin çocuğu olmadığı için ${t}.`,altida:()=>'Vefat edenin çocuğu olduğu için altıda bir.',altidaArtan:()=>'Altıda bir ve ötekilerden artan.',artan:()=>'Öteki paylardan artanı alır.',hepsi:()=>'Malın tamamı.',ikiBir:()=>'Kalan, çocuklar arasında oğla iki, kıza bir pay olarak bölünür.',yarim:()=>'Tek kız olduğu için yarısı.',ucteiki:()=>'Kızlar birden fazla olduğu için üçte iki.',ucte:()=>'Vefat edenin çocuğu olmadığı için üçte bir.',kalanUcte:()=>'Eşin payından sonra kalanın üçte biri.',kardes:()=>'Vefat edenin kardeşleri olduğu için altıda bir. Baba hayatta olduğu için kardeşler pay almaz.',donen:()=>'Kendi payını alır. Artan mal da payı oranında ona döner.'};
const ESAD={'1,2':'yarısı','1,4':'dörtte bir','1,8':'sekizde bir'};
const GUN='O vefat ettiği gün hayatta olan sayılır.';
const bos=()=>({once:null,cins:null,es:null,anne:null,baba:null,cocuk:null,ogul:0,kiz:0,torun:null,buyuk:null,kardes:null});
let mez='hanefi',d=bos(),gec=[],basla=false,O,A;
const git=f=>{gec.push(JSON.stringify([d,basla]));f();buzz(8);ciz()},geri=()=>{if(!gec.length)return $('mrd').close();[d,basla]=JSON.parse(gec.pop());buzz(8);ciz()};
const yaz=h=>O.insertAdjacentHTML('beforeend',h),alt=(...L)=>A.append(...L);
const sor=(s,y,L)=>{yaz(`<h2 tabindex="-1">${s}</h2>${y?`<p class="yan">${y}</p>`:''}`);for(const[t,f]of L)O.append(snDg(t,()=>git(f)))};
const eh=k=>[['Evet',()=>d[k]=1],['Hayır',()=>d[k]=0]];
const kisi=(k,n)=>({koca:'Kocası',hanim:n>1?'Hanımları':'Hanımı',anne:'Annesi',baba:'Babası',ogul:n>1?n+' oğlu':'Oğlu',kiz:n>1?n+' kızı':'Kızı'})[k];
const lira=f=>{const x=1000*f[0]/f[1],y=Math.round(x);return(Math.abs(x-y)<1e-9?'':'yaklaşık ')+(y==1000?'1.000':y)+' lira'};
const kime=()=>mez=='caferi'?'Bağlı olduğun merciin bürosuna ya da bir Caferî âlimine sor.':yab()?'Mezhebini bilen bir âlime sor.':mez=='hanefi'?'İl ya da ilçe müftülüğüne git ya da Alo 190 Fetva Hattı’nı ara.':`Müftülüğe ya da ${MEZ[mez]} mezhebini bilen bir âlime sor. Hangi mezhepten olduğunu söyle.`;
const aile=()=>[d.ogul&&d.ogul+' oğul',d.kiz&&d.kiz+' kız'].filter(Boolean).join(', ');
const YASA=()=>yab()?'<p class="uy"><b>Bu, fıkıh kitaplarındaki ölçüdür.</b> Resmî paylaşımı yaşadığın ülkenin yasası ve mahkemesi belirler. Kimi ülkede bu ölçüye yakındır, kimi ülkede farklıdır. Resmî payları oradaki bir hukukçuya sor. Kimseyi yasal hakkından vazgeçmeye zorlama.</p>':'<p class="uy"><b>Bu, dindeki ölçüdür.</b> Resmî paylaşım ülkenin yasasına göre yapılır. Türkiye’de Medenî Kanun geçerlidir ve paylar farklıdır. Orada kız ve erkek çocuk eşit pay alır, hanımın payı da başkadır. Kimseyi yasal hakkından vazgeçmeye zorlama. Resmî payları bir avukata sor.</p>';
function ozet(kisa){                                    // sorarken söylenecekler
  const L=[];if(d.cins)L.push('Vefat eden '+(d.cins=='e'?'erkek':'kadın'));
  if(d.es!=null)L.push(d.es?(d.cins=='k'?'Kocası':d.es>1?'Birden fazla hanımı':'Hanımı')+' hayatta':'Eşi hayatta değil ya da evli değildi');
  if(d.anne!=null)L.push('Annesi '+(d.anne?'hayatta':'hayatta değil'));if(d.baba!=null)L.push('Babası '+(d.baba?'hayatta':'hayatta değil'));
  if(d.cocuk)L.push(d.ogul+d.kiz?'Çocukları: '+aile():'Hayatta çocuğu yok');
  if(d.torun)L.push('Torunu var');if(d.buyuk)L.push('Büyükannesi ya da dedesi hayatta');if(d.kardes)L.push('Kardeşleri var');
  if(d.cocuk&&d.ogul+d.kiz&&yab()){const i=L.findIndex(x=>x.startsWith('Çocukları: '));L.splice(i,1,...[d.ogul&&`<span>Oğul sayısı:</span> ${d.ogul}`,d.kiz&&`<span>Kız sayısı:</span> ${d.kiz}`].filter(Boolean))}
  if(kisa&&yab())return L.map(x=>x[0]=='<'?x:`<span>${x}</span>`).join(' · ');
  if(kisa)return L.join(', ').toLocaleLowerCase('tr');
  return L.length?`<h3>Sorarken bunları söyle</h3><ul class="mrl">${L.map(x=>`<li>${x}</li>`).join('')}</ul>`:'';
}
const dur=n=>yaz(`<h2 tabindex="-1">Bu durumu bir bilene sor</h2><p>${DUR[n]} Yanlış hesap bir mirasçının hakkını eksiltebilir, bu yüzden burada pay göstermiyoruz.</p><p class="uy">${kime()}</p>${ozet()}${YASA()}`);
const yuz=f=>{const x=100*f[0]/f[1],y=Math.round(x*10)/10;return'<bdi dir="ltr" translate="no">'+(Math.abs(x-y)<1e-9?'':'≈ ')+(/^(en|bn|ms|hi|sw|ha)$/.test(DIL)||SAGS?y:String(y).replace('.',','))+'%</bdi>'},kes=(p,q)=>`<bdi dir="ltr" translate="no">${p}/${q}</bdi>`;
// Türkçe + Türkiye dışı: sayılar çeviriye karışmasın diye kesir ve yüzde
function sonuc_(r){
 let pd=1;for(const x of r.pay)pd=pd/obeb(pd,x.tek[1])*x.tek[1];const caf=mez=='caferi',toprak=caf&&d.cins=='e'&&d.es;
 yaz(`<p class="yan">${caf?'Caferî mezhebi, Sistânî’nin ölçüsü':'Mezhep: '+MEZ[mez]}</p><h2 tabindex="-1">Kalan malın payları</h2>${toprak?'<p class="yan"><b>Arsa, ev ve bahçe dışındaki mal için.</b></p>':''}<p class="yan">Cenaze masrafı, borç ve vasiyet ayrıldıktan sonra kalan maldan herkesin payı:</p><p class="yan"><span>Verdiğin cevaplar:</span> ${ozet(1)}</p>`);
 for(const x of r.pay){const cok=x.sayi>1,ad={koca:'Kocası',hanim:d.es>1?'Hanımları':'Hanımı',anne:'Annesi',baba:'Babası',ogul:cok?'Oğulları':'Oğlu',kiz:cok?'Kızları':'Kızı'}[x.kim];
  yaz(`<div class="pay"><div><span>${ad}</span><strong>${pd>1?kes(x.toplam[0]*pd/x.toplam[1],pd):'Tamamı'}</strong></div><p>${NEDEN[x.neden](ESAD[x.toplam])}</p>${pd>1?`<p><span>Kalan malın yüzdesi:</span> ${yuz(x.toplam)}</p>`:''}${x.kim=='hanim'&&d.es>1?'<p>Aralarında eşit bölünür.</p>':''}${cok?`<p><span>Her birine:</span> ${kes(x.tek[0]*pd/x.tek[1],pd)}, ${yuz(x.tek)}</p>`:''}</div>`)}
 if(toprak)yaz('<p class="uy"><b>Arsa, ev ve bahçe:</b> Hanımın bunlardan ne kadar pay alacağında Caferî âlimleri farklı söylemiştir. Bu yüzden burada hesap göstermiyoruz. Bunlardan biri varsa bölüşmeden önce merciine sor.</p>');
 if(caf&&d.cins=='e'&&d.ogul)yaz('<p class="uy"><b>Babanın özel eşyası:</b> Mushafı, yüzüğü, kılıcı ve giydiği elbiseler paylaşılmaz, en büyük oğluna kalır. Bu eşyalardan birkaç tane ya da borcu varsa önce sor.</p>');
 if(d.ogul||caf&&d.kiz)yaz('<p class="uy"><b>Torunlar:</b> Kendisinden önce vefat etmiş çocuğundan torunu varsa dindeki ölçüde pay almaz. Yaşadığın ülkenin yasası farklı olabilir.</p>');
 yaz(`<p class="uy"><b>Paylaştırmadan önce doğrulat.</b> ${kime()}</p>${YASA()}<p class="kay"><span>Dayanak:</span> <span>Nisâ 11</span>, <span>Nisâ 12</span><br><span>Kaynak:</span> ${KAYNAK_[mez].map(x=>`<span>${x}</span>`).join(' · ')}<br>Bu bir hatırlatmadır, fetva değildir.<br>Metni henüz bir din görevlisi okumadı.</p>`)}
function sonuc(r){
 if(yab())return sonuc_(r);
 let pd=1;for(const x of r.pay)pd=pd/obeb(pd,x.tek[1])*x.tek[1];
 const toprak=mez=='caferi'&&d.cins=='e'&&d.es;
 yaz(`<p class="yan">${mez=='caferi'?'Caferî mezhebi, Sistânî’nin ölçüsü':MEZ[mez]+' mezhebine göre'}</p><h2 tabindex="-1">Kalan malın payları</h2><p class="yan">${toprak?'<b>Arsa, ev ve bahçe dışındaki mal için.</b> ':''}Cenaze masrafı, borç ve vasiyet ayrıldıktan sonra kalan mal${pd>1?` ${pd} eşit parçaya bölünür`:' tek kişiye kalır'}.</p><p class="yan">Verdiğin cevaplar: ${ozet(1)}.</p>`);
 for(const x of r.pay){const kac=x.toplam[0]*pd/x.toplam[1],cok=x.sayi>1;
  yaz(`<div class="pay"><div><span>${kisi(x.kim,x.kim=='hanim'?d.es:x.sayi)}</span><strong>${pd>1?kac+' parça':'Tamamı'}</strong></div><p>${NEDEN[x.neden](ESAD[x.toplam])}</p><p>${x.kim=='hanim'&&d.es>1?'Aralarında eşit bölünür. ':''}${pd>1?`Her 1.000 liradan ${lira(x.toplam)}.`:''}${cok?` Her birine ${x.tek[0]*pd/x.tek[1]} parça, ${lira(x.tek)}.`:''}</p></div>`)}
 if(toprak)yaz('<p class="uy"><b>Arsa, ev ve bahçe:</b> Hanımın bunlardan ne kadar pay alacağında Caferî âlimleri farklı söylemiştir. Bu yüzden burada hesap göstermiyoruz. Bunlardan biri varsa bölüşmeden önce merciine sor.</p>');
 if(mez=='caferi'&&d.cins=='e'&&d.ogul)yaz('<p class="uy"><b>Babanın özel eşyası:</b> Mushafı, yüzüğü, kılıcı ve giydiği elbiseler paylaşılmaz, en büyük oğluna kalır. Bu eşyalardan birkaç tane ya da borcu varsa önce sor.</p>');
 if(d.ogul||mez=='caferi'&&d.kiz)yaz('<p class="uy"><b>Torunlar:</b> Kendisinden önce vefat etmiş çocuğundan torunu varsa dindeki ölçüde pay almaz. Medenî Kanun’da payı vardır.</p>');
 yaz(`<p class="uy"><b>Paylaştırmadan önce doğrulat.</b> ${kime()}</p>${YASA()}<p class="kay">Dayanak: Nisâ sûresi 11 ve 12. âyetler. Kaynak: ${KAYNAK[mez]}. Bu bir hatırlatmadır, fetva değildir. Din görevlisi okumadı.</p>`)}
function ciz(){O=$('mro');A=$('mrk');O.replaceChildren();A.replaceChildren();
 if(!basla){
  yaz(`<p class="yan">${yab()?'Mezhep: '+MEZ[mez]:MEZ[mez]+' mezhebi'}</p><h2 tabindex="-1">Miras payları</h2><p class="yan">Allah rahmet eylesin. Eş, çocuk, anne ve babanın dindeki payını gösterir.</p><h3>Önce bunlar ayrılır</h3>${snAd(['Cenaze masrafı','Borçları. Hanımına ödenmemiş mehir de borçtur.','Vasiyeti. Borçtan sonra kalanın en çok üçte birinden karşılanır. Daha fazlaysa ya da bir mirasçıya yapıldıysa önce sor.'])}<p>Paylar, bunlardan sonra kalan mal içindir. Zekât, hac ve oruç gibi ibadet borcu kaldıysa mezhepler farklıdır, önce sor.</p><p class="uy"><b>Borcu bıraktığı maldan fazlaysa</b> ${yab()?'bölüşmeden önce oradaki bir hukukçuya sor.':'beklemeden bir avukata sor. Türkiye’de mirası reddetmek için kanundaki süre üç aydır.'}</p>${YASA()}<p class="kay">Mezhep, ayarlarında seçtiğindir. Cevapların saklanmaz. Din görevlisi okumadı.</p>`);
  const b=snDg('Başla',()=>git(()=>basla=true));b.className='mra';alt(snDg('Geri',geri),b)}
 else if(d.once==null){yaz(`<h2 tabindex="-1">Bunlardan biri var mı?</h2><ul class="mrl">${[...ONCE,...(mez=='caferi'?[GECICI]:[])].map(x=>`<li>${x}</li>`).join('')}</ul>`);O.append(snDg('Hiçbiri yok',()=>git(()=>d.once=0)),snDg('Var ya da emin değilim',()=>git(()=>d.once=1)))}
 else if(d.once)dur('once');
 else if(!d.cins)sor('Vefat eden erkek mi, kadın mı?','',[['Erkek',()=>d.cins='e'],['Kadın',()=>d.cins='k']]);
 else if(d.es==null)sor(d.cins=='k'?'Kocası hayatta mı?':'Hanımı hayatta mı?',GUN,[['Evet',()=>d.es=1],...(d.cins=='k'?[]:[['Evet, birden fazla hanımı var',()=>d.es=2]]),['Hayır ya da evli değildi',()=>d.es=0]]);
 else if(d.anne==null)sor('Annesi hayatta mı?','Vefat edenin annesi. '+GUN,eh('anne'));
 else if(d.baba==null)sor('Babası hayatta mı?','Vefat edenin babası. '+GUN,eh('baba'));
 else if(d.cocuk==null){
  yaz('<h2 tabindex="-1">Hayatta kaç çocuğu var?</h2><p class="yan">Yaşı küçük ya da evli olan da sayılır. Önceki evliliğinden olan çocuklarını da say. Üvey ve evlat edinilmiş çocuklar bu hesaba girmez. '+GUN+'</p>');
  const dv=snDg('',()=>git(()=>d.cocuk=1));dv.className='mra';const yz=()=>dv.textContent=d.ogul+d.kiz?'Devam':'Çocuğu yok';yz();
  for(const[k,t]of[['ogul','Oğlu'],['kiz','Kızı']]){const s=document.createElement('div');s.className='say';s.innerHTML=`<span>${t}</span>`;const b=document.createElement('b');b.setAttribute('aria-live','polite');
   const y=n=>{d[k]+=n;b.textContent=d[k];az.disabled=!d[k];cok.disabled=d[k]>14;yz()},az=snDg('−',()=>y(-1)),cok=snDg('+',()=>y(1));az.setAttribute('aria-label',t+' azalt');cok.setAttribute('aria-label',t+' artır');y(0);s.append(az,b,cok);O.append(s)}
  alt(snDg('Geri',geri),dv)}
 else{const r=mrHesap({...d,mez}),caf=mez=='caferi';
  if(r.soru=='torun')sor(caf?'Torunu var mı?':'Kendisinden önce vefat etmiş oğlundan torunu var mı?',caf?'Oğlundan ya da kızından olan torunlar.':'Kızından olan torunlar sayılmaz. Oğlunun oğlundan olan torun çocukları sayılır.',eh('torun'));
  else if(r.soru=='buyuk')sor((!d.anne&&!d.baba?'Anneannesi, babaannesi ya da babasının babası':!d.anne?'Anneannesi ya da babaannesi':'Babasının babası')+' hayatta mı?','Daha büyükleri hayattaysa yine “Evet” de.',eh('buyuk'));
  else if(r.soru=='kardes')sor(caf?'Kardeşleri bu sayıda mı?':'En az iki kardeşi var mı?',caf?'Aynı babadan en az iki erkek, ya da bir erkek iki kız, ya da dört kız kardeş. Kardeşleri pay almaz ama annenin payını azaltır.':'Kız ya da erkek, anne ya da baba bir kardeşler de sayılır. Kardeşleri pay almaz ama annenin payını azaltır.',eh('kardes'));
  else{if(r.dur)dur(r.dur);else sonuc(r);alt(snDg('Geri',geri),snDg('Baştan başla',()=>{d=bos();gec=[];basla=false;ciz()}))}}
 if(!A.children.length)alt(snDg('Geri',geri));
 O.scrollTop=0;O.querySelector('h2').focus({preventScroll:true})}
if(typeof document!='undefined')$('mrd').addEventListener('cancel',e=>{if(gec.length){e.preventDefault();geri()}});
// k: Kabir girişinden açıldıysa 1, kapanınca oraya döner; Yakınım için'den açıldıysa onun üstünde durur
return k=>{if(!mrVar())return;mez=['hanefi','safii','caferi','maliki','hanbeli'][yolu()]||'hanefi';d=bos();gec=[];basla=false;if(k){$('ka').close();geriAc('mrd',()=>kbAc())}$('mrd').showModal();ciz()}})();
if(typeof module!='undefined')module.exports={miras:mrHesap,...mrHesap};
