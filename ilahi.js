// İlahi ve kaside: yalnız uygulamanın içinde çalan, sözü, ezgisi ve ses kaydı ayrı ayrı doğrulanmış kayıtlar (KAYNAK.md).
// Hakan'ın kuralı (26 Aralık): dışarıya bağlantı yok, içeride çalmayan kayıt listeye girmez. O dilde kayıt yokken Dua'daki düğme de çıkmaz.
// KURAL (Hakan, 26 Aralık): her kayıt yalnız kendi dilini seçene görünür. u: kaydın göründüğü uygulama dilleri. Türkçede yalnız Türkçe kayıt çıkar.
// k: dosya adı (il-<k>.mp3), alt: açıklama, yer: ülke, s: süre, z: satırların saniyeleri, dil: asıl metnin dili, m: [asıl söz, Türkçesi (bizim çevirimiz), yeri], kay: okuyan ve lisans
const ILT=[{"k": "ramazan", "u": ["fa"], "ad": "Ramazan Mesnevîsi", "alt": "Mevlânâ’nın Mesnevî’sinden, oruç üzerine. Farsça okunur.", "yer": "İran", "s": 221, "z": [0.4, 72.6, 132.5, 161.8], "dil": "fa", "m": [["این دهان بستی دهانی باز شد<br>تا خورندهٔ لقمه‌های راز شد", "Bu ağzını kapattın, başka bir ağız açıldı. O ağız, sırların lokmasını yer.", "Mesnevî, 3. defter"], ["لب فروبند از طعام و از شراب<br>سوی خوان آسمانی کن شتاب", "Dudağını yemekten, içmekten çek. Gökteki sofraya koş.", "Mesnevî, 5. defter"], ["گر تو این انبان ز نان خالی کنی<br>پر ز گوهرهای اجلالی کنی", "Bu torbayı ekmekten boşaltırsan, onu değerli cevherlerle doldurursun.", "Mesnevî, 1. defter"], ["طفل جان از شیر شیطان باز کن<br>بعد از آنش با ملک انباز کن", "Can çocuğunu şeytanın sütünden kes. Sonra onu meleklere yoldaş et.", "Mesnevî, 1. defter"]], "kay": "Okuyan: Saeed Hatamzadeh-Varmazyar, 2015. Kaynak: Wikimedia Commons, MasnaviRamazaan-BaazKhaani160.ogg. Lisans: CC BY-SA 4.0, creativecommons.org/licenses/by-sa/4.0. İlk dört beyti aldık, biçimini değiştirdik. Bu kısa hâli de aynı lisansla paylaşılır."}];
const ILM=ILT.filter(x=>x.u.includes(DIL)),ilVar=ILM.length>0,ILS=new Audio();ILS.preload='none';let ilK=-1,ilI=-1,ilT=0,ilN=0;
const ilFon=sure=>{MZ.ayar('',0,sure||.8);OZ.ayar('',0,sure||.8)};
const ilIsa=()=>{const c=!ILS.paused;$('ild').classList.toggle('calar',c&&ilI>=0);$('ili').querySelectorAll('[data-i]').forEach(e=>e.classList.toggle('su',+e.dataset.i==ilI));const b=$('ilc');if(b)b.textContent=c?'Durdur':ILS.currentTime>1&&!ILS.ended?'Devam et':'Dinle'};
const ilSus=()=>{ILS.pause();clearInterval(ilT);ilIsa()};
const ilCal=()=>{if(!ILS.paused)return ilSus();KBS.pause();sus();if(!ILS.getAttribute('src'))ILS.src=`il-${ILM[ilK].k}.mp3`;if(ILS.ended)ILS.currentTime=0;
 ILS.play().then(()=>{clearInterval(ilT);ilT=setInterval(()=>{const i=ILM[ilK].z.findLastIndex(x=>ILS.currentTime>=x-.1);if(i!=ilI){ilI=i;ilIsa();$('ili').querySelector('.su')?.scrollIntoView({block:'nearest',behavior:still?'auto':'smooth'})}},150);ilIsa()}).catch(e=>{if(e.name=='AbortError')return;ilSus();const b=$('ilc');if(b)b.textContent='İnternet gerekli'})};
ILS.onended=()=>{ilI=-1;ilSus()};
const ilYaz=()=>{const G=$('ili'),K=$('ilk_'),d=(ad,f,c,id)=>{const b=document.createElement('button');b.textContent=ad;b.className=c;if(id)b.id=id;b.onclick=f;K.append(b)};K.replaceChildren();ilI=-1;
 const x=ILM[ilK];
 if(x){G.innerHTML=`<h2 tabindex="-1">${x.ad}</h2><p class="alt_">${x.alt}</p>${x.m.map(([a,c,e],i)=>`<section data-i="${i}">${x.dil==DIL?'':`<p class="tr_">${c}</p>`}<p class="fa_" lang="${x.dil}" dir="auto" translate="no">${a}</p>${e?`<small>${e}</small>`:''}</section>`).join('')}<p class="not">${x.dil==DIL?'':'Türkçesi bizim çevirimizdir. Metni henüz bir din görevlisi okumadı. '}Bu bir şiirdir, âyet ya da hadis değildir.</p><p class="not">${x.kay}</p>`;
  d(ILM.length>1?'Geri':ilN?'Geri':'Kapat',()=>ILM.length>1?ilGit(-1):$('ild').close(),'cik');d('Dinle',ilCal,'ana','ilc')}
 else{G.innerHTML='<h2 tabindex="-1">İlahi ve kaside</h2>'+ILM.map((y,i)=>`<button data-m="${i}"><b>${y.ad}</b><small>${y.yer}, ${Math.floor(y.s/60)} dk ${y.s%60} sn</small></button>`).join('');
  d(ilN?'Geri':'Kapat',()=>$('ild').close(),'tek')}
 G.scrollTop=0;G.querySelector('h2').focus({preventScroll:true})};
const ilGit=k=>{ilSus();ILS.removeAttribute('src');ilK=k;ilYaz();buzz(8)};
const ilAc=()=>{if(!ILM.length)return;ilN=$('du').open;if(ilN){$('du').close();geriAc('ild',dAc)}$('ild').showModal();ilGit(ILM.length>1?-1:0);sesDurum()};
$('ili').addEventListener('click',e=>{const b=e.target.closest('[data-m]');if(b)ilGit(+b.dataset.m)});
$('ild').addEventListener('cancel',e=>{if(ilK>=0&&ILM.length>1){e.preventDefault();e.stopImmediatePropagation();ilGit(-1)}},true);
$('ild').addEventListener('close',()=>{ilSus();ILS.removeAttribute('src');$('ili').replaceChildren();sesDurum()});
