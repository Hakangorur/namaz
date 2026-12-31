// Kelime-i şehâdet: ana ekranın üst satırında tam adıyla durur; tek başına "Şehâdet" YAZILMAZ, şehitlik anlamına da gelir (TDK, KAYNAK.md). Dar yerde iki satıra iner, dokununca Arapçası, okunuşu, anlamı, sesi. Dayanağı KAYNAK.md'de, bakmadan değiştirme.
// Hiçbir şey sormaz, saymaz, kaydetmez, hatırlatmaz. "Birlikte söyle" her cümleden sonra kişinin söyleyeceği kadar bekler.
const SHA=["أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ","وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ"],SHB=9.8,// ikinci cümlenin başladığı saniye (z-sh.mp3)
 shS=new Audio();shS.preload='none';let shM=0,shA=0,shT=0,shR=0;
// iki kişi: birlikte söyle
const SHV='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3.300"/><path d="M3 19c0-3.500 2.600-5.500 6-5.500s6 2 6 5.500M15.500 5a3.300 3.300 0 0 1 0 6M17.500 13.800c2.200.7 3.500 2.500 3.500 5.200"/></svg>';
const shIs=(i,sen)=>{document.querySelectorAll('#shd .ar span').forEach((e,j)=>e.classList.toggle('ok_',i==j));const n=sen?'Şimdi sen söyle':'';if($('shn').dataset.n!=n){$('shn').dataset.n=n;$('shn').textContent=n}},
 shDug=()=>{$('shx').lastElementChild.textContent=shM==1?'Durdur':'Dinle';$('shb').lastElementChild.textContent=shM==2?'Durdur':'Birlikte söyle';$('shx').classList.toggle('cal_',shM==1);$('shb').classList.toggle('cal_',shM==2)},
 shSus=()=>{const v=shM;shM=0;clearTimeout(shT);cancelAnimationFrame(shR);shS.pause();shIs(-1);shDug();if(v)sesDurum(1)},
 // kişinin sırası: okunan cümle kadar, biraz fazlası
 shSen=(sn,f)=>{shS.pause();shIs(shA,1);shT=setTimeout(()=>{if(shM==2)f()},sn*1100)},
 shBak=()=>{if(!shM)return;if(shM==2&&!shA&&shS.currentTime>=SHB-.15){shSen(SHB,()=>{shA=1;shIs(1);shS.play().catch(()=>shSus());shBak()});return}shA=+(shS.currentTime>=SHB-.15);shIs(shA);shR=requestAnimationFrame(shBak)},
 shCal=k=>{if(shM==k)return shSus();shSus();buzz(8);shM=k;shA=0;shDug();sesDurum(.25);shS.src='z-sh.mp3';shS.play().then(shBak).catch(e=>{if(e.name=='AbortError')return;shSus();$('shn').textContent=$('shn').dataset.n='İnternet gerekli'})};
shS.onended=()=>{cancelAnimationFrame(shR);if(shM==2)shSen(Math.max(4,shS.duration-SHB||7),shSus);else shSus()};
const shAc=()=>{const c=yolu()==2;$('shi').innerHTML=`<p class="ar" lang="ar" dir="rtl" translate="no"><span>${SHA[0]}</span> <span>${SHA[1]}</span></p><p class="sho">Eşhedü en lâ ilâhe illallâh ve eşhedü enne Muhammeden abdühû ve rasûlüh</p><p class="sha">Allah’tan başka ilah olmadığına, Muhammed’in O’nun kulu ve elçisi olduğuna şahitlik ederim.</p>`
 +`<div class="shg"><button class="dnl" id="shx">${DSVG}<span>Dinle</span></button><button class="dnl" id="shb">${SHV}<span>Birlikte söyle</span></button></div><p id="shn" aria-live="polite"></p>`
 // abdest ve beş şart rivayetleri Sünnî kitaplardan; Caferî için aynı sözle iki kaynak bulunmadan yazılmaz
 +(c?'':`<p class="shk"><span>Abdestten sonra da söylenir</span> <small>Müslim 234</small></p><details><summary>İslam’ın beş şartı</summary><ol>${['Kelime-i şehâdet getirmek','Namaz kılmak','Zekât vermek','Hacca gitmek','Ramazan orucunu tutmak'].map(x=>`<li>${x}</li>`).join('')}</ol><p class="kcn">Buhârî 8</p></details>`)
 +`<p class="kcn"><span>Okuyan:</span> <span>Muhammad Jumah</span>, <span>OpenDua</span>, <span>CC BY 4.0</span></p>`;$('shx').onclick=()=>shCal(1);$('shb').onclick=()=>shCal(2);buzz(8);$('shd').showModal();$('shd').scrollTop=0};
document.body.insertAdjacentHTML('beforeend','<dialog id="shd" class="yap" aria-labelledby="shh"><button class="tutmac" tabindex="-1" aria-hidden="true"></button><h2 id="shh">Kelime-i şehâdet</h2><div id="shi"></div><div class="altd"><button id="shkp">Kapat</button></div></dialog>');
$('muz').insertAdjacentHTML('beforebegin','<button id="sht" aria-haspopup="dialog"><span>Kelime-i şehâdet</span></button>');
$('sht').onclick=shAc;$('shkp').onclick=()=>$('shd').close();$('shd').addEventListener('close',()=>shSus());
