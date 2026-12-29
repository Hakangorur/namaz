// En yakın cami: telefon yerini bir kez sorar, yarım derecelik bölgenin cami listesini (cami/) indirir, uzaklığı kendisi hesaplar. Kesin konum hiçbir yere gönderilmez.
// Veri OpenStreetMap'tendir ve eksiktir: "en yakın kayıtlı cami" bilinir, "en yakın cami" bilinmez. Bu yüzden üç kayıt gösterilir ve altında eksik olabileceği yazar.
let cmS=null,cmY=null,cmL=[],cmC='',cmN=0,cmZ=0;const cmB={},CMS='namaz-cami',CMK=100,
 CMO=['Kuzeyde','Kuzeydoğuda','Doğuda','Güneydoğuda','Güneyde','Güneybatıda','Batıda','Kuzeybatıda'],
 // Önce telefonda saklanan kopya, arkasından yenisi. Hiç kopya yoksa ağ beklenir
 cmAl=f=>cmB[f]||(cmB[f]=(async()=>{const d=window.caches&&await caches.open(CMS).catch(()=>0),e=d&&await d.match('cami/'+f).catch(()=>0),
  ag=async()=>{const k=new AbortController,t=setTimeout(()=>k.abort(),15e3);try{const r=await fetch('cami/'+f,{signal:k.signal});if(!r.ok)throw 0;const y=r.clone(),x=await r.text();if(d)await d.put('cami/'+f,y).catch(()=>{});return x}finally{clearTimeout(t)}};
  if(e){ag().catch(()=>{});return e.text()}return ag()})().catch(e=>{delete cmB[f];throw e})),
 cmOku=(i,j,x)=>x.split('\n').filter(Boolean).map((l,n)=>{const[a,o,k,...r]=l.split(','),[ad,ar,en]=r.join(',').split('|');return{id:i+'_'+j+'_'+n,e:i/2+parseInt(a,36)/1e5,b:j/2+parseInt(o,36)/1e5,k,ad:(DIL=='ar'?ar:DIL=='tr'||DIL=='az'?'':en)||ad||en||ar||''}}),
 cmYon=(a,b,c,d)=>{const x=(d-b)*DR,y=Math.sin(x)*Math.cos(c*DR),z=Math.cos(a*DR)*Math.sin(c*DR)-Math.sin(a*DR)*Math.cos(c*DR)*Math.cos(x);return(Math.atan2(y,z)/DR+360)%360},
 // Kendi parçasından başlar; komşu parça ancak içinde daha yakın bir cami olabilecekse indirilir. Aynı yerin iki kaydı (50 m) bir sayılır, adı olan kalır
 cmBul=async(e,b)=>{const V=new Set((await cmAl('liste.txt')).split('\n')[1].split(' ')),i0=Math.floor(e*2),j0=Math.floor(b*2),P=[];
  const cos=Math.max(.05,Math.cos(e*DR)),R=Math.min(12,Math.ceil(CMK/(55*cos)));
  for(let i=i0-2;i<=i0+2;i++)for(let j=j0-R;j<=j0+R;j++){const w=((j+360)%720+720)%720-360,k=i+'_'+w;if(!V.has(k))continue;const ye=Math.max(i/2,Math.min(e,i/2+.5)),yb=Math.max(j/2,Math.min(b,j/2+.5));P.push([yKm(e,b,ye,yb),i,w,k])}
  P.sort((a,b)=>a[0]-b[0]);let L=[];
  for(const[u,i,w,k]of P){if(u>CMK||L.length>2&&u>L[2].u)break;for(const c of cmOku(i,w,await cmAl(k+'.txt'))){c.u=yKm(e,b,c.e,c.b);if(c.u<=CMK)L.push(c)}
   L.sort((a,b)=>a.u-b.u);const T=[];for(const c of L){const s=T.findIndex(t=>yKm(c.e,c.b,t.e,t.b)<.05);if(s<0)T.push(c);else if(!T[s].ad&&c.ad)T[s]=c;if(T.length>7)break}L=T.sort((a,b)=>a.u-b.u)}
  return L.slice(0,3)},
 cmUz=u=>{const f=(n,b,o)=>{try{return new Intl.NumberFormat(DLK(),{style:'unit',unit:b,maximumFractionDigits:o}).format(n)}catch{return n.toFixed(o)+' '+{meter:'m',kilometer:'km',mile:'mi'}[b]}};
  if(/^(US|GB)$/.test(yerCc()))return f(Math.max(.1,u/1.609344),'mile',u<16?1:0);return u<.995?f(Math.max(10,Math.round(u*100)*10),'meter',0):f(u,'kilometer',u<10?1:0)},
 cmAdi=c=>c.ad?`<b translate="no"><bdi>${c.ad.replace(/[&<>"]/g,x=>`&#${x.charCodeAt()};`)}</bdi></b>`:`<b>${c.k=='s'?'Adı yazılmamış mescit':'Adı yazılmamış cami'}</b>`,
 cmCiz=()=>{const c=cmL.find(x=>x.id==cmC)||cmL[0];if(!c)return;cmC=c.id;
  const s=x=>`<span class="cmu"><bdi translate="no">${cmUz(x.u)}</bdi><small>${CMO[Math.round(cmYon(cmY.e,cmY.b,x.e,x.b)/45)%8]}</small></span>`;
  $('cml').innerHTML=cmL.map(x=>`<button data-c="${x.id}" aria-pressed="${x==c}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 19 20 12 16.200 5 20Z"/></svg>${cmAdi(x)}${s(x)}</button>`).join('');
  $('cmn').hidden=false;{const k=cmY.d>500?'Telefonun yerini kabaca verdi, sıralama yanlış olabilir.':yerCc()=='TR'&&cmL[0].u>3?'Liste bu bölgede eksik olabilir.':'';$('cmk').textContent=k;$('cmk').hidden=!k}$('cmg').href=`https://www.google.com/maps/dir/?api=1&destination=${c.e.toFixed(5)},${c.b.toFixed(5)}`;$('cmg').hidden=false;$('cmt').hidden=true;cmOk()},
 // Oklar yalnız pusula çalışırken döner; kıble açısı bilindiği için caminin açısı ondan bulunur
 cmOk=()=>{const v=kCanli()&&cmY&&!(cmY.d>500);$('cml').classList.toggle('pus',!!v);if(v)for(const o of $('cml').children){const c=cmL.find(x=>x.id==o.dataset.c);if(c)o.firstChild.style.transform=`rotate(${Math.round(cmYon(cmY.e,cmY.b,c.e,c.b)-kK.y-ky/DR)}deg)`}},
 cmDe=(x,t)=>{const p=$('cmd_');p.textContent=x;p.hidden=!x;if(t){$('cml').replaceChildren();$('cmn').hidden=$('cmk').hidden=$('cmg').hidden=true;$('cmt').hidden=t!=2}},
 cmDur=()=>{cmN++;if(cmS!=null)navigator.geolocation.clearWatch(cmS);cmS=null;clearInterval(cmZ)},
 cmAra=()=>{cmDur();const no=cmN,es=()=>no!=cmN||!$('cmd').open;cmY=null;cmL=[];cmC='';if(!navigator.geolocation)return cmDe('Bu telefon yerini vermiyor. Haritada arayabilirsin.',1);
  cmDe('Yerine bakılıyor. Kesin yerin telefonundan çıkmaz, yalnız bulunduğun bölgenin cami listesi iner.',1);cmZ=setInterval(cmOk,120);let mes=0;
  const yeni=async p=>{if(es())return;const e=p.coords.latitude,b=p.coords.longitude,d=p.coords.accuracy;
   // Yürürken uzaklık yenilenir; 20 metreden az oynama ve daha kaba bir ölçü sayılmaz
   if(mes||cmY&&(yKm(cmY.e,cmY.b,e,b)<.02&&d>=cmY.d*.7||d>Math.max(100,cmY.d*3)))return;mes=1;
   try{const L=await cmBul(e,b);if(es())return;cmY={e,b,d};cmL=L;if(L.length){cmDe('');cmCiz()}else cmDe('Yakınında kayıtlı cami bulamadık. Bu, burada cami yok demek değildir. Liste bu bölgede eksik olabilir.',1)}
   catch{if(!es()&&!cmL.length){cmDur();cmDe('Bu bölgenin cami listesi henüz inmedi. İnternete bağlanınca yeniden dene, bir kez inince internetsiz de açılır.',2)}}finally{mes=0}};
  cmS=navigator.geolocation.watchPosition(yeni,h=>{if(es()||cmY)return;cmDur();cmDe(h.code==1?'Yerini bilmeden en yakın camiyi bulamayız. Telefonun ayarlarından konum iznini açıp yeniden dene. Kesin yerin telefonundan çıkmaz.':'Konum alınamadı. Açık bir yerde yeniden dene.',2)},{enableHighAccuracy:true,timeout:2e4,maximumAge:6e4})};
$('kcm').onclick=()=>{if(typeof anlatSus=='function')anlatSus();if(gCal)gSus();kbKib=1;$('cmd').showModal();$('cmd').scrollTop=0;cmAra()};
$('cml').onclick=e=>{const b=e.target.closest('[data-c]');if(b){cmC=b.dataset.c;cmCiz();$('cml').querySelector(`[data-c="${cmC}"]`).focus()}};
$('cmt').onclick=cmAra;$('cmp').onclick=()=>$('cmd').close();$('cmd').addEventListener('close',()=>{kbKib=0;cmDur()});
