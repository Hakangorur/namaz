// İlahi ve kaside. Uygulamadaki tek kayıt, sözü, ezgisi ve ses kaydı ayrı ayrı doğrulanmış Mesnevî okumasıdır (KAYNAK.md).
// Ötekiler yalnız bağlantıdır: kayıt kopyalanmaz, gömülmez; dokunulunca YouTube açılır. Sayfa yalnız Türkçede görünür.
// m: [asıl beyit, bugünkü Türkçesi (bizim çevirimiz), defteri]; z: beyitlerin kayıttaki saniyeleri
const ILM={"ad":"Ramazan Mesnevîsi","m":[["این دهان بستی دهانی باز شد","تا خورندهٔ لقمه‌های راز شد","Bu ağzını kapattın, başka bir ağız açıldı. O ağız, sırların lokmasını yer.","3. defter"],["لب فروبند از طعام و از شراب","سوی خوان آسمانی کن شتاب","Dudağını yemekten, içmekten çek. Gökteki sofraya koş.","5. defter"],["گر تو این انبان ز نان خالی کنی","پر ز گوهرهای اجلالی کنی","Bu torbayı ekmekten boşaltırsan, onu değerli cevherlerle doldurursun.","1. defter"],["طفل جان از شیر شیطان باز کن","بعد از آنش با ملک انباز کن","Can çocuğunu şeytanın sütünden kes. Sonra onu meleklere yoldaş et.","1. defter"]]};
const ILZ=/*Z*/[0,0,0,0]/*z*/,ILSN=/*S*/0/*s*/; // ILSN 0 iken kayıt gösterilmez
// [ad, okuyan, YouTube kaydı, kanal]
const ILB=[['Hocalardan',[
['Ağlatan Annem Kasidesi','Dursun Şahin','OLaJcwD4WnI','kendi kanalı'],
['Bülbül Kasidesi','İsmail Doruk (Bülbül Hoca)','dj2CooUg-No','Uzelli'],
['Bülbül, Uşşak Kaside','İsmail Coşar','S1sWqUbI9Ls','Azim Dağıtım'],
['Bülbül Kasidesi','Bilal Demiryürek','8KV1rXzKAaY','ODE Prodüksiyon'],
['Allah Adını Zikredelim Evvela','Hafız Kemal','IBxalaOTUfo','Kalan Müzik']]],
['Dünyadan',[
['Yâ men yerânî fî ulâh','Mısır, Nasreddin Tûbâr','H4hQwFcpCDQ','Maspero'],
['Ya Hanana','Endonezya, Habib Syech','KM7arQenSWw','kendi kanalı'],
['Faslon Ko Takalluf Hai','Pakistan, Waheed Zafar Qasmi','BaoIv7lVCv0','Universal'],
['Iman Mutiara','Malezya, Nazrey Johani','XEliIRtN1NU','Inteam']]]];
const ilVar=DIL=='tr',ILS=new Audio();ILS.preload='none';let ilK=0,ilI=-1,ilT=0,ilN=0;
const ilFon=sure=>{MZ.ayar('',0,sure||.8);OZ.ayar('',0,sure||.8)};
const ilIsa=()=>{const c=!ILS.paused;$('ild').classList.toggle('calar',c&&ilI>=0);$('ili').querySelectorAll('[data-i]').forEach(e=>e.classList.toggle('su',+e.dataset.i==ilI));const b=$('ilc');if(b)b.textContent=c?'Durdur':ILS.currentTime>1&&!ILS.ended?'Devam et':'Dinle'};
const ilSus=()=>{ILS.pause();clearInterval(ilT);ilIsa()};
const ilCal=()=>{if(!ILS.paused)return ilSus();KBS.pause();sus();if(!ILS.getAttribute('src'))ILS.src='il-ramazan.mp3';if(ILS.ended)ILS.currentTime=0;
 ILS.play().then(()=>{clearInterval(ilT);ilT=setInterval(()=>{const i=ILZ.findLastIndex(x=>ILS.currentTime>=x-.1);if(i!=ilI){ilI=i;ilIsa();$('ili').querySelector('.su')?.scrollIntoView({block:'nearest',behavior:still?'auto':'smooth'})}},150);ilIsa()}).catch(e=>{if(e.name=='AbortError')return;ilSus();const b=$('ilc');if(b)b.textContent='İnternet gerekli'})};
ILS.onended=()=>{ilI=-1;ilSus()};
const ilYaz=()=>{const G=$('ili'),K=$('ilk_'),d=(ad,f,c,id)=>{const b=document.createElement('button');b.textContent=ad;b.className=c;if(id)b.id=id;b.onclick=f;K.append(b)};K.replaceChildren();ilI=-1;
 if(ilK){G.innerHTML=`<h2 tabindex="-1">${ILM.ad}</h2><p class="alt_">Mevlânâ’nın Mesnevî’sinden, oruç üzerine. Farsça okunur.</p>${ILM.m.map(([a,b,c,e],i)=>`<section data-i="${i}"><p class="tr_">${c}</p><p class="fa_" lang="fa" dir="rtl" translate="no">${a}<br>${b}</p><small>Mesnevî, ${e}</small></section>`).join('')}<p class="not">Türkçesi bizim çevirimizdir. Bir din görevlisi henüz okumadı. Bu bir şiirdir, âyet ya da hadis değildir.</p><p class="not">Okuyan: Saeed Hatamzadeh-Varmazyar, 2015. <a href="https://commons.wikimedia.org/wiki/File:MasnaviRamazaan-BaazKhaani160.ogg" target="_blank" rel="noopener">Asıl kayıt</a>, lisansı <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.tr" target="_blank" rel="noopener">CC BY-SA 4.0</a>. İlk dört beyti aldık, biçimini değiştirdik. Bu kısa hâli de aynı lisansla paylaşılır.</p>`;
  d('Geri',()=>ilGit(0),'cik');d('Dinle',ilCal,'ana','ilc')}
 else{G.innerHTML=`<h2 tabindex="-1">İlahi ve kaside</h2>${ILSN?`<h3>Burada dinle</h3><button data-m><b>${ILM.ad}</b><small>${Math.floor(ILSN/60)} dk ${ILSN%60} sn</small></button>`:''}${ILB.map(([g,L])=>`<h3>${g}</h3>`+L.map(([a,o,k,n])=>`<a href="https://www.youtube.com/watch?v=${k}" target="_blank" rel="noopener"><b>${a}</b><small>${o}</small><i>YouTube, ${n}</i></a>`).join('')).join('')}<p class="not">Hocaların ve dünyadan seslerin kayıtları onlara aittir. Dokununca YouTube açılır, internet ister, reklam çıkabilir. Sözlerini biz denetlemedik.</p>`;
  d(ilN?'Geri':'Kapat',()=>$('ild').close(),'tek')}
 G.scrollTop=0;G.querySelector('h2').focus({preventScroll:true})};
const ilGit=k=>{ilSus();ILS.removeAttribute('src');ilK=k;ilYaz();buzz(8)};
const ilAc=()=>{ilN=$('du').open;if(ilN){$('du').close();geriAc('ild',dAc)}$('ild').showModal();ilGit(0);sesDurum()};
$('ili').addEventListener('click',e=>{if(e.target.closest('[data-m]'))ilGit(1);else if(e.target.closest('a'))ilSus()});
$('ild').addEventListener('cancel',e=>{if(ilK){e.preventDefault();e.stopImmediatePropagation();ilGit(0)}},true);
$('ild').addEventListener('close',()=>{ilSus();ILS.removeAttribute('src');$('ili').replaceChildren();sesDurum()});
