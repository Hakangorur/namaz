// Ülkeye göre mezhep önerisi. Yer ilk seçildiğinde bir kez çıkar, yolculuk mezhebi değiştirmez. Seçim yalnız telefonda durur (S.yol), S.usS: soruldu.
// Yalnız kaynakta tek mezhebin yaygın olduğu yazan ülkeler listede; ötekilerde sorulur. Kaynak: KAYNAK-usul.md
const cfSor=CFYOK&&S.yol==2;if(cfSor){S.yol=0;S.usS=0}
let usOn=null;const USUL={TR:0,ID:1,MY:1,BN:1,SO:1,IR:2,MA:3,DZ:3,TN:3,LY:3,MR:3,SN:3,ML:3,NE:3,SD:3,PK:0,AF:0,BA:0,AL:0,XK:0,MK:0,UZ:0,TM:0,KG:0,KZ:0},
 // Dilin konuşulduğu yerler. Kişinin dili bulunduğu ülkenin dili değilse (Türkiye'de okuyan İranlı gibi) ülkenin mezhebi önerilmez, sorulur
 USDIL={ru:'RU KZ KG TJ UZ TM BY',ha:'NG NE',sw:'TZ KE',hi:'IN',ms:'MY BN SG',fr:'MA DZ TN MR SN ML NE KM DJ',bn:'BD IN',az:'AZ IR',fa:'IR AF UZ TM',ar:'MA DZ TN LY MR SD SO',ur:'PK AF',id:'ID MY BN'},usYab=cc=>!!USDIL[DIL]&&!USDIL[DIL].split(' ').includes(cc),
 // Başka ülkeden gelene, Bilmiyorum derse dilinin konuşulduğu yerde yaygın olan gösterilir
 usDil=()=>{const b=(navigator.language||'').split('-').pop().toUpperCase();return DIL=='ms'?1:DIL=='hi'?0:DIL=='sw'?1:DIL=='ha'?3:DIL=='ru'?0:DIL=='az'?2:DIL=='id'?1:DIL=='ur'||DIL=='bn'?0:DIL=='fa'?(/AF|TJ|PRS/.test(b)?0:2):DIL=='ar'?USUL[b]??USBIL[b]:DIL=='fr'?USUL[b]??USBIL[b]??3:null},
 // Bilmiyorum diyene önce kaynakta o yerde yaygın yazan mezhep gösterilir
 USBIL={NG:3,SG:1,KM:1,AZ:2,EG:1,YE:1,KE:1,TZ:1,SA:4,QA:4,OM:4,KW:3,BH:3,AE:3},
 USNOT={OM:' İbâdî usulü uygulamada henüz yok.',YE:' Zeydî usulü uygulamada henüz yok.'},
 usD=document.createElement('dialog');usD.id='us';usD.className='yap';usD.setAttribute('aria-labelledby','usb');usD.innerHTML='<style>#usl{display:grid;gap:8px;margin-top:14px}#usl button{min-height:52px;border-radius:16px;border:1px solid #ffffff40;font-size:17px;color:#fff}#usl .ana{background:#d9e2ff;color:#0b1030;border:0}</style><h2 id="usb" tabindex="-1" autofocus style="outline:0"></h2><p id="usp"></p><div id="usl"></div>';document.body.append(usD);
usD.oncancel=e=>e.preventDefault();usD.addEventListener('close',()=>{if($('ilk').open)usIlk()});$('i-mz').onclick=()=>usSor(yerCc());
const usCiz=(b,p,L)=>{$('usb').textContent=b;$('usp').textContent=p;$('usl').replaceChildren(...L.map(([t,f,ana])=>{const e=document.createElement('button');e.textContent=t;if(ana)e.className='ana';e.onclick=()=>{buzz(8);f()};return e}));if(!usD.open)usD.showModal();usD.scrollTop=0;$('usb').focus()},
 usBit=v=>{usD.close();if(v!=null&&v!=yolu()){yolSec(v);$('a-yol').value=v}S.usS=2;sakla();if(window.ikHaz)ikS()},
 usSor=cc=>usCiz('Namazı hangi mezhebe göre öğrendin?','Abdest, namaz ve kaza buna göre gösterilir. Seçimin yalnız bu telefonda durur, Ayarlar’dan değişir.'+(USNOT[cc]||''),[...YOLAD.map((x,i)=>[x,()=>usBit(i)]).filter((x,i)=>!CFYOK||i!=2),['Bilmiyorum',()=>{const v=(usYab(cc)?usDil():null)??USUL[cc]??USBIL[cc]??0;usCiz('Sorun değil',`Şimdilik ${YOLAD[v]} mezhebine göre gösteriyoruz. Ailenin ya da camindeki hocanın mezhebini öğrenince Ayarlar’dan değiştirebilirsin.`,[['Tamam',()=>usBit(v),1]])}],...($('ilk').open?[['Geri',()=>usD.close()]]:[])]),
 // İlk açılışın ikinci adımındaki satır. Türkçede ve tek mezhebin yaygın olduğu ülkede görünür; ötekilerde soru sonra gelir (usBak).
 // Kişi kendisi seçtiyse şehir değişince seçimi değişmez. Öneri, son düğmeye basılınca yazılır
 usIlk=()=>{const cc=yerCc();usOn=S.usS>1||DIL=='tr'?yolu():usYab(cc)?null:USUL[cc]??null;$('i-mz').hidden=usOn==null;if(usOn!=null)$('i-mza').textContent=`Mezhep: ${YOLAD[usOn]}`},
 usIlkSon=()=>{if(usOn==null||S.usS>1)return;if(usOn!=yolu()){yolSec(usOn);$('a-yol').value=usOn}S.usS=DIL=='tr'?1:2;sakla();if(window.ikHaz)ikS()},
 usBak=()=>{if(S.usS>1)return clearInterval(usT);if(S.usS&&!(!yolu()&&S.il&&yerCc()=='TR'&&USDIL[DIL]))return;if(!S.il||document.hidden||document.querySelector('dialog[open]')||!['sor','oldu'].includes(S.m))return;const cc=yerCc();
  // Türkçe kullananda ya da mezhebini zaten seçmiş olanda sorulmaz
  if(!cfSor&&(DIL=='tr'||yolu())){S.usS=1;sakla();return}
  const v=USUL[cc];v==null||cfSor||usYab(cc)?usSor(cc):usCiz(`Mezhep: ${YOLAD[v]}`,`Bulunduğun ülkede en yaygın mezhep bu. Abdest, namaz ve kaza buna göre gösterilir. Başka bir mezhebe göre öğrendiysen değiştir.`,[['Tamam',()=>usBit(v),1],['Değiştir',()=>usSor(cc)]])},
 usT=setInterval(usBak,1200);
