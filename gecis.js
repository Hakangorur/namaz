// TELEFONUN GERİ TUŞU. Her basış yalnız bir ekran geri gider; en dışta uygulamadan çıkılır.
// Android'de tarayıcı, bir pencerede art arda birkaç geriden sonra pencerenin iç sayfasına bakmadan hepsini kapatır (cancel olayı artık önlenemez).
// Bu yüzden her dokunuştan sonra bir bekçi (CloseWatcher) bırakılır: geri tuşu bekçiyi kapatır, o da geriBir'i çağırır. Bekçi yoksa (iPhone) eski yol sürer.
const pencSira=[],pencUst=()=>{for(let i=pencSira.length-1;i>=0;i--)if(pencSira[i].open)return pencSira[i];return document.querySelector('dialog[open]')};
// Üstteki pencerede bir geri; pencere yoksa Defterim'den ana ekrana. Yapacak iş yoksa false (mağaza uygulaması o zaman kapanır)
let gerSon=-1e9,gerNo=0;
const geriBir=()=>{const d=pencUst();gerSon=performance.now();if(d){if(d.dataset.gid)return true;const e=new Event('cancel',{cancelable:true});if(d.dispatchEvent(e))d.close();return true}if(S.b){$('def').click();return true}return false};
{const goster=HTMLDialogElement.prototype.showModal,bek=[],W=window.CloseWatcher;
 HTMLDialogElement.prototype.showModal=function(){const i=pencSira.indexOf(this);if(i>=0)pencSira.splice(i,1);pencSira.push(this);gerNo++;goster.call(this);
  // Odak, ekran okuyucudan gizli tutamakta kalmasın: pencerenin başlığına gider
  const ilkO=document.activeElement;if(ilkO?.classList.contains('tutmac')&&this.contains(ilkO)){const h=this.querySelector('h2');if(h){h.tabIndex=-1;h.style.outline='none';h.focus({preventScroll:true})}if(document.activeElement==ilkO){this.tabIndex=-1;this.style.outline='none';this.focus({preventScroll:true})}}};
 const at=f=>{for(let i=bek.length-1;i>=0;i--)if(f(bek[i]))bek.splice(i,1)[0].w.destroy()};
 // Tarayıcı aynı basışta hem bekçiyi hem pencereyi kapatmak isterse ikincisi sayılmaz
 addEventListener('cancel',e=>{if(!e.isTrusted||e.target.tagName!='DIALOG')return;if(performance.now()-gerSon<30){e.preventDefault();e.stopImmediatePropagation();return}gerSon=performance.now();
  // İlk açılış ve mezhep sorusu cevapsız kapanmaz: tarayıcı zorla kapatırsa yeniden açılır
  const d=e.target;if(!e.cancelable&&(d.id=='ilk'||d.id=='us')){e.stopImmediatePropagation();d.addEventListener('close',()=>setTimeout(()=>{if(!d.open&&(d.id=='us'?S.usS!=2:!S.il))d.showModal()}),{once:true})}},true);
 addEventListener('close',e=>{if(e.target.tagName=='DIALOG')at(b=>b.d==e.target)},true);
 if(W)addEventListener('click',e=>{if(!e.isTrusted)return;const n=gerNo;setTimeout(()=>{const d=pencUst();at(b=>!b.d&&!S.b);
  // Bu dokunuş pencere açtıysa ya da kapatıyorsa bekçiyi tarayıcı kendisi tutar
  if(n!=gerNo||d&&d.dataset.gid||!d&&!S.b||bek.length>11)return;
  try{const w=new W(),b={w,d};w.onclose=()=>{const i=bek.indexOf(b);if(i>=0)bek.splice(i,1);if(performance.now()-gerSon<30||b.d!=pencUst())return;geriBir()};bek.push(b)}catch{}},0)},true)}
// Ekran geçişleri: yapraklar (yap) ve tam ekranlar (tam_) aşağı inerek kapanır, tutamaktan aşağı çekilince de kapanır. Kapatma düğmesi her ekranda altta durur.
for(const d of document.querySelectorAll('dialog.yap,dialog.tam_')){
 const kapa=HTMLDialogElement.prototype.close,yap=d.classList.contains('yap'),t=d.querySelector('.tutmac');
 // Kapanış canlandırması bitince gerçekten kapanır; o sırada ikinci dokunuş yok sayılır
 d.close=(y=0)=>{if(!d.open)return;if(still||!d.animate){d.style.transform='';return kapa.call(d)}if(d.dataset.gid)return;d.dataset.gid=1;d.classList.add('gid');d.style.pointerEvents='none';
  const a=d.animate([{transform:`translateY(${y}px)`,opacity:1},{transform:`translateY(${yap?d.offsetHeight:Math.round(innerHeight*.45)}px)`,opacity:yap?1:0}],{duration:y?170:230,easing:'cubic-bezier(.5,0,.85,.45)',fill:'forwards'}),bit=()=>{if(!d.dataset.gid)return;delete d.dataset.gid;d.classList.remove('gid');d.style.pointerEvents='';d.style.transform='';kapa.call(d);a.cancel()};a.onfinish=bit;setTimeout(bit,420)};
 // yükleme bitince eklenir: iç sayfası olan pencerelerin kendi 'geri' işi önce çalışsın
 addEventListener('load',()=>d.addEventListener('cancel',e=>{if(d.id!='og'&&!e.defaultPrevented){e.preventDefault();d.close()}}));
 if(yap&&t)d.addEventListener('click',e=>{if(!t.hidden&&e.target==d&&e.clientY<d.getBoundingClientRect().top)d.close()});
 // aşağı çekme: tutamaktan her zaman, yaprağın gövdesinden yalnız en üstteyken
 let y0=null,x0=0,dy=0,t0=0,tutar=0,k=1;
 d.addEventListener('pointerdown',e=>{if(!t||t.hidden)return;tutar=e.target==t||yap&&e.target.tagName=='H2'&&e.target.previousElementSibling==t;if(!tutar&&(!yap||d.scrollTop>0||e.target.closest('input,select,a')))return;y0=e.clientY;x0=e.clientX;dy=0;t0=e.timeStamp;k=tutar?1:0;if(tutar)t.setPointerCapture(e.pointerId)});
 d.addEventListener('pointermove',e=>{if(y0==null)return;dy=e.clientY-y0;if(!k){if(Math.abs(e.clientX-x0)>14||dy<-6){y0=null;return}if(dy<14)return;k=1}if(!still)d.style.transform=dy>0?`translateY(${dy}px)`:''});
 const birak=e=>{if(y0==null)return;const v=dy/Math.max(1,e.timeStamp-t0),g=k&&e.type=='pointerup'&&(dy>110||dy>36&&v>.55);y0=null;if(g){d.style.transform='';d.close(dy)}else if(d.style.transform){const s=d.style.transform;d.style.transform='';d.animate([{transform:s},{transform:'none'}],{duration:220,easing:'cubic-bezier(.2,.9,.3,1)'})}};
 d.addEventListener('pointerup',birak);d.addEventListener('pointercancel',birak)}
