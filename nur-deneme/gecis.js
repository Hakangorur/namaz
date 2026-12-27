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
