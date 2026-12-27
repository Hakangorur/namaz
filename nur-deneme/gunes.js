// Güneşin yolu: ana ekranda içinde bulunulan vaktin başından sonuna güneşin gerçek yüksekliği, dokununca bütün gün ve vakitlerin ölçüsü.
// Yükseklik gokte() ile bulunur (kıble penceresindeki hesap), saatler hesapla() ile gelir; çizim vakti belirlemez, yalnız gösterir. Kaynaklar: gunes-cizgisi/OKU.md
const GUR=['#b79cff','#8fd8ff','#ffd27a','#ff9a5c','#8fa6ff'];
document.head.insertAdjacentHTML('beforeend',`<style>#gok{display:flex;align-items:center;gap:10px;width:min(100%,350px);min-height:44px;margin:2px auto 0;padding:0 8px;background:none;color:var(--ink);font:500 13.5px/1.25 var(--body);text-shadow:0 1px 3px #000c}
#gok[hidden],main.gnk #gok{display:none}#gok span{flex:none;text-align:center}#gok b{display:block;font-weight:600}#gok svg{flex:1;min-width:0;height:40px;overflow:visible}[dir=rtl] :is(#gok,#gun_g) svg{transform:scaleX(-1)}
#gun_g{display:block}#gun_g svg{display:block;width:100%;height:auto;margin:4px 0 14px;overflow:visible}#gun_v{list-style:none;margin:0 0 14px;padding:0}#gun_v li{display:grid;grid-template-columns:12px minmax(0,1fr) auto;gap:2px 10px;padding:9px 0;border-top:1px solid #ffffff1f}#gun_v i{width:10px;height:10px;border-radius:50%;align-self:center}#gun_v b{font-weight:600}#gun_v p{grid-column:2/-1;margin:0;font-size:16px;line-height:1.4}#gnd .kay{font-size:14px}
@media(max-height:680px){#gok{margin:0 auto}#gok svg{height:36px}}</style>`);
$('p').insertAdjacentHTML('afterend','<button id="gok" hidden></button>');
document.body.insertAdjacentHTML('beforeend','<dialog id="gnd" class="yap" aria-labelledby="gnb"><button class="tutmac" tabindex="-1" aria-hidden="true"></button><h2 id="gnb">Güneş ve vakitler</h2><div id="gun_g"></div><p class="kay" id="gnu_">Düz çizgi ufuktur, yuvarlak nokta güneşin şimdiki yeridir.</p><p id="gnh_" hidden>Beş vakit namaz yine farzdır, vakitler takdirle bulunur.</p><ul id="gun_v"></ul><p>Namaz vakitlerini güneş, Ramazan ve bayram günlerini ay bildirir.</p><p id="gnt_" hidden>Bu mevsimde burada gece tam kararmaz. İmsak ve yatsı saatini takvimi hazırlayan kurum belirler.</p><p class="kay" id="gnk_"></p><button id="gnx">Kapat</button></dialog>');
let gnO=['',null];
// O günün saatleri: [imsak, güneş, öğle, ikindi, akşam, yatsı, sonraki imsak, (Caferî) batış, gece yarısı]
const gnV=()=>{const k=[S.il,S.gun,yolu(),VB[0],VB[2]].join();if(gnO[0]!=k){const g=new Date(S.gun+'T12:00'),v=hesapla(S.il,g);gnO=[k,[...v.slice(0,6),hesapla(S.il,gunEk(g,1))[0],v[6],v[7]]]}return gnO[1]};
const gnY=x=>{const k=yerBul(S.il);return gokte(x,+k[1],+k[2]).g[1]};
// Vaktin aralığı: [baş, son, başın adı, sonun adı]
const gnA=i=>{const v=gnV();if(cf()&&i)return i<3?[v[2],v[7],'Öğle','Gün batımı']:[v[4],v[8],'Akşam','Gece yarısı'];const s=[0,2,3,4,5][i],e=[1,3,4,5,6][i];return[v[s],v[e],i?V[i]:'İmsak',['Güneş','İkindi','Akşam','Yatsı','İmsak'][i]]};
// Yüksekliği çizime çevirir. Ufuk çizgisi her zaman görünür; altı toprağın altıdır
const gnE=(b,s,W,H,p,n=48)=>{const N=Array.from({length:n+1},(_,i)=>gnY(b+(s-b)*i/n)),u=Math.max(3,...N),a=Math.min(-3,...N),y=h=>p+(u-h)/(u-a)*(H-2*p),x=t=>6+(t-b)/(s-b)*(W-12);
 return{x,y,yol:(t0,t1)=>{const m=Math.max(2,Math.round(n*(t1-t0)/(s-b)));return Array.from({length:m+1},(_,i)=>{const t=t0+(t1-t0)*i/m;return(i?'L':'M')+x(t).toFixed(1)+' '+y(gnY(t)).toFixed(1)}).join('')}}};
// Güneş: ufkun üstünde parlak, altında sönük ve halkalı. Ufka yaklaştıkça ağarma büyür
const gnG=(c,t,r)=>{const h=gnY(t),x=c.x(t).toFixed(1),y=c.y(h).toFixed(1),u=h>-.9;return`${u?`<circle cx="${x}" cy="${y}" r="${r*2.1}" fill="#ffd98a" fill-opacity=".28"/>`:''}<circle cx="${x}" cy="${y}" r="${r}" fill="${u?'#ffd76a':'#c9763f'}" stroke="${u?'#fff3cf':'#ffd9b0'}" stroke-width="1.4"/>`};
const gnUf=(c,W,H,k='gnt')=>{const y=c.y(0).toFixed(1);return`<defs><linearGradient id="${k}" x2="0" y2="1"><stop offset="0" stop-color="#0b0f24" stop-opacity=".72"/><stop offset="1" stop-color="#0b0f24" stop-opacity=".2"/></linearGradient></defs><rect x="0" y="${y}" width="${W}" height="${(H-y).toFixed(1)}" rx="3" fill="url(#${k})"/><path d="M0 ${y}H${W}" stroke="#fff" stroke-opacity=".85" stroke-width="1.4" stroke-linecap="round"/>`};
// Ufukta doğacak ya da batacak güneşin yeri: yarım halka
const gnYr=(c,t)=>{const x=c.x(t),y=c.y(0);return`<path d="M${(x-7).toFixed(1)} ${y.toFixed(1)}a7 7 0 0 1 14 0z" fill="#ffd76a" fill-opacity=".3" stroke="#ffe7a8" stroke-width="1.4"/>`};
const gnCiz=()=>{const e=$('gok'),t=S.t,x=Date.now(),m=S.m;let a;e.hidden=true;if(!S.il||S.b||S.oz||S.kl||S.gz||!(m=='sor'||m=='oldu'&&yV!=t)||t==4||t!=Math.ceil(S.n)||S.n%1||!girdi(t)||gecti(t)||!$('soz').hidden||gnKt())return;a=gnA(t);if(!(x>=a[0]&&x<a[1]))return;
 const W=200,H=40,c=gnE(a[0],a[1],W,H,9),y0=c.y(0),dg=t==0||t==3,ag=dg?Math.max(0,1+gnY(x)/18):0,ux=t?0:W;
 e.innerHTML=`<span>${a[2]}<b>${saat(a[0])}</b></span><svg viewBox="0 0 ${W} ${H}" aria-hidden="true">${dg?`<defs><radialGradient id="gnr"><stop offset="0" stop-color="#ffb27a" stop-opacity="${(.25+.65*ag).toFixed(2)}"/><stop offset="1" stop-color="#ffb27a" stop-opacity="0"/></radialGradient></defs><ellipse cx="${ux}" cy="${y0.toFixed(1)}" rx="${(40+60*ag).toFixed(0)}" ry="18" fill="url(#gnr)"/>`:''}${gnUf(c,W,H)}<path d="${c.yol(a[0],a[1])}" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="1.6" stroke-dasharray="2 4" stroke-linecap="round"/><path d="${c.yol(a[0],Math.max(a[0]+6e4,x))}" fill="none" stroke="#ffd27a" stroke-width="2.4" stroke-linecap="round"/>${t==0||t==2||t==1&&cf()?gnYr(c,a[1]):''}${gnG(c,x,6)}</svg><span>${a[3]}<b>${saat(a[1])}</b></span>`; e.hidden=false;
 // imsak ve güneş saatleri çizimde yazdığı için sabahın son satırı kalkar
 if(!t&&m=='sor'){const l=$('p').textContent.split('\n');if(l.length>1&&l[l.length-1].includes(saat(a[1])))$('p').textContent=l.slice(0,-1).join('\n')}};
// Kutup dairesinin ötesinde güneşin hiç batmadığı ya da doğmadığı gün: ana ekrana çizilmez, pencerede ölçü cümleleri yazılmaz
const gnKt=()=>{const b=Date.parse(S.gun+'T12:00Z')-yerBul(S.il)[2]*24e4,h=Array.from({length:73},(_,i)=>gnY(b+(i-36)*12e5));return Math.min(...h)>-.84||Math.max(...h)<-.84};
// Gölge, ikindi girerken öğledeki hâlinden kaç boy uzun: takvimin kendisinden ölçülür, ayardan okunmaz
const gnIki=()=>{if(gnKt())return false;const v=gnV(),g=t=>1/Math.tan(gnY(t)*DR);return g(v[3])-g(v[2])>1.5};
// Yazın güneşin az battığı yerlerde imsak ve yatsı alacakaranlıktan değil kurumun takdirinden gelir
const gnTak=()=>{const v=gnV();return!cf()&&!gnKt()&&(gnY(v[0])>-11.5||gnY(v[5])>-11)};
const gnAc=()=>{const v=gnV(),kt=gnKt(),W=340,H=120,c=gnE(v[0],v[6],W,H,12,96),L=cf()?[[v[0],v[1]],[v[2],v[7]],[v[4],v[8]]]:[0,1,2,3,4].map(gnA),R=cf()?[GUR[0],GUR[2],GUR[4]]:GUR,x=Math.min(Math.max(Date.now(),v[0]),v[6]);
 $('gun_g').innerHTML=`<svg viewBox="0 0 ${W} ${H}" aria-hidden="true">${gnUf(c,W,H,'gnt2')}<path d="${c.yol(v[0],v[6])}" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="1.6" stroke-dasharray="2 4"/>${L.map((a,i)=>`<path d="${c.yol(a[0],a[1])}" fill="none" stroke="${R[i]}" stroke-width="4" stroke-linecap="round"/>`).join('')}${gnG(c,x,7)}</svg>`;
 const S0='Tan yeri ağarınca girer, güneş doğunca çıkar.',
  M=cf()?[['Sabah',`${saat(v[0])}–${saat(v[1])}`,S0],['Öğle ve ikindi',`${saat(v[2])}–${saat(v[7])}`,'Güneş tepeden batıya kayınca girer, güneş batınca çıkar.'],['Akşam ve yatsı',`${saat(v[4])}–${saat(v[8])}`,'Doğudaki kızıllık başının üstünden geçince girer, gece yarısında çıkar.']]
  :[['Sabah','',S0],['Öğle','','Güneş tepeden batıya kayınca girer, ikindiye kadar sürer.'],['İkindi','',gnIki()?'Bir şeyin gölgesi, öğledeki hâlinden kendi boyunun iki katı uzayınca girer, güneş batınca çıkar.':'Bir şeyin gölgesi, öğledeki hâlinden kendi boyu kadar uzayınca girer, güneş batınca çıkar.'],['Akşam','','Güneş batınca girer, batıdaki kızıllık kaybolunca çıkar.'],['Yatsı','','Kızıllık kaybolunca girer, tan yeri ağarınca çıkar. Gece yarısını geçirmemek iyidir.']].map((r,i)=>[r[0],`${saat(gnA(i)[0])}–${saat(gnA(i)[1])}`,r[2]]);
 $('gun_v').innerHTML=M.map((r,i)=>`<li><i style="background:${R[i]}"></i><b>${r[0]}</b><span dir="ltr">${r[1]}</span>${kt?'':`<p>${r[2]}</p>`}</li>`).join('');
 $('gnk_').textContent=cf()?'Kaynak: Sistânî, Tam İlmihal':'Kaynak: Müslim 612; TDV İslâm Ansiklopedisi. İkindi ile yatsının girişi mezhebe göre değişebilir.';
 $('gnt_').hidden=!gnTak();$('gnh_').hidden=!kt;
 $('gnd').showModal();$('gnd').scrollTop=0};
gnCiz();$('gok').onclick=()=>{buzz(8);gnAc()};$('gnx').onclick=()=>$('gnd').close();
