// Dua: tek ekranda tek dua. Âyetler Kur'an metninden alındı, uzun âyetlerin yalnız dua kısmı yazıldı. Sonunda herkes kendi sözüyle ister.
// DUA (metinler) ayet.js’te durur
// Kime dua edilecek? Her başlık altında DUA'daki sıralar. Sonunda herkes kendi sözüyle de ister
const DAD=["Bağışlanmak için","Dünya ve âhiret iyiliği","Doğru yolda kalmak","Bütün müminler","İlim için","Güç ve merhamet","Beni ve ailemi koru","Sevdiklerimi koru","Hastalara şifa ver","Dertlilere deva ver","Kederi ve borcu gider","Hastayken, dardayken","Eşim ve çocuklarım","Annem ve babam","Vefat edenler","Her zarardan korunmak","Bela ve musibetten korunmak","Kazadan korunmak","Darda kalınca","Şükretmek için"],dHoca=Object.entries(DHA).forEach(([i,a])=>DAD[i]=a),
 // KURAL (Hakan, 26 Aralık): şairin ya da hocanın kendi dilindeki duası yalnız o dilde çıkar. Hadis duaları ve kendi sözlerimiz her dilde vardır
 /* ikinci kaynağı bulunana kadar gizli: Elmalılı, Ensârî, İkbal */TEKK=[23,24,25],DDL={23:'tr',24:'fa',25:'ur'},DGR=[["Gün içinde",[32,33,34,35,36,37]],["Kendim",[1,0,19,2,4,5]],["Ailem ve sevdiklerim",[6,12,13,7,3]],["Hastalar",[8,11]],["Dert, borç, sıkıntı",[18,10,31,9]],["Nazar, bela, kaza",[7,16,17,15]],["Vefat edenlerimiz",[14,20,21,22]],...DHG].map(([a,L])=>[a,L.filter(i=>DUA[i]&&!TEKK.includes(i)&&(!DDL[i]||DDL[i]==DIL)&&!(CFYOK&&i==22))]).filter(x=>x[1].length);
// Adın bu başlıkta başka görünmesi: Buhârî 3371 iki başlıkta da var
DUA[7]&&(DUA[7][5]='<span>Peygamber Efendimiz (s.a.v.), torunları Hasan ile Hüseyin’in korunması için bu sözlerle dua ederdi.</span> <span>Nazardan korunmak için Felak ve Nâs sûreleri de okunur, Tirmizî 2058.</span>');
const dAd=i=>i==7&&DGR[dG]?.[0]=='Nazar, bela, kaza'?'Nazardan korunmak':DAD[i],
// Adın altındaki kısa kaynak: kaynak satırının ilk cümlesi, seçilen dilde
 dKay=i=>i==22?'Sahîfe-i Seccâdiyye, 24. dua':ceviri(DUA[i][3]).match(/^[^]*?[.。।۔](?=\s)|^[^]*/)[0].replace(/[.।۔]$/,''),
// Üç ve daha çok duası olan başlık önce içindekileri gösterir (dI -1), azı doğrudan açılır
 dIlk=()=>dL().length>2?-1:0;
// dG: açık başlık (-1 giriş ekranı), dI: başlığın içindeki sıra
let dG=-1,dI=0,dAmT=0,dSon=0;const DN=nurYap($('du'),$('dcv'));
// Kandilin yeri (seher.webp 1000x1500)
const dKan=(W,H,ad)=>ad?[W*.62,H*.15]:nYer(W,H,1000,1500,.5,.38,622,780),dTan=(T,W,H)=>{if($('du').classList.contains('adim')){T.push(nT(nR(W*.3,W*.7),H*.155,0,-nR(9,17),nR(3.5,5.5),nR(.9,1.8),.85,{k:'d'}))}else{const[x,y]=dKan(W,H);T.push(nT(x+nR(-5,5),y-6,0,-nR(14,30),nR(3.5,6.5),nR(1,2.2),.85,{k:'d',ax:-nR(0,3)}))}};
// Sesli okuma: yalnız anlam okunur, seçilen dilde. Arapça yapay sese okutulmaz. Işık sesle birlikte yükselir. Bir kez dinlenen dua internetsiz de çalar
const DSV='1',DSN=['tr','en','id','ur'].includes(DIL)?20:0,DKS=DSN||DIL=='ar',DBS=new Audio(),dYer={},dYol=i=>`dua-ses/${DSV}/${typeof DIL=='undefined'?'tr':DIL}-${i==99?'k3':i}.mp3`;DBS.preload='none';let dCal=-1,dRaf=0;
const dDug=t=>{const b=$('dse');if(b){b.lastChild.textContent=t||(dCal>=0?'Durdur':'Sesli dinle');b.classList.toggle('cal',dCal>=0)}};
const dSus=()=>{const v=dCal;dCal=-1;cancelAnimationFrame(dRaf);DBS.pause();dDug();if(v>=0)sesDurum(1)};
const dSak=async(i,indir)=>{const y=dYol(i);if(dYer[y])return;try{const c=await caches.open('namaz-ses');let r=await c.match(y);if(!r&&indir){const a=await fetch(y);if(a.status==200){await c.put(y,a);r=await c.match(y)}}if(r)dYer[y]=URL.createObjectURL(await r.blob())}catch{}};
const dOku=i=>{if(dCal>=0)return dSus();dCal=i;DBS.src=dYer[dYol(i)]||dYol(i);dDug();sesDurum(.4);const ad=()=>{if(dCal!=i)return;if(DBS.duration)dNur(DBS.currentTime/DBS.duration);dRaf=requestAnimationFrame(ad)};
 DBS.play().then(()=>{if(dCal!=i)return;ad();dSak(i,1)}).catch(e=>{if(e.name=='AbortError'||dCal!=i)return;dSus();dDug('İnternet gerekli')})};
DBS.onended=()=>{if(dCal<0)return;dNur(1);dSus()};
const dDok=i=>{dSak(i);const f=()=>{buzz(8);dOku(i)};$('dse').onclick=f;$('dic').querySelectorAll('.dan.dok,.ok_.dok').forEach(e=>e.onclick=()=>{if(String(getSelection()))return;f()})};
// Kaydı olan dua: ilk 20 ve DHV'de o dil için yazılanlar
const dVar=i=>i<DSN||(DHV[DIL]||[]).includes(i);
const dL=()=>DGR[dG]?DGR[dG][1]:[];
const dYaz=()=>{if(dCal>=0)dSus();const G=$('dic'),K=$('ddg'),L=dL(),son=dI>=L.length,lis=dG>=0&&!dSon&&dI<0,kd=dCins&&DKAD[L[dI]],kx=kd&&kd[2][DIL],x0=DUA[L[dI]],x=kd?[kx||x0[0],kd[0],kd[1],...x0.slice(3)]:x0,oz=x&&DDL[L[dI]]&&x[4]==DIL;if($('du').classList.toggle('adim',dG>=0&&!dSon)&&dI==0||dSon)DN.sil();$('du').classList.toggle('bitti',!!dSon);$('du').classList.remove('amin');$('du').style.setProperty('--i',dG<0||lis?0:dSon?1:dI/(L.length+1));DN.ac(dTan,dG<0||dSon?.3:.55);$('dno').innerHTML=dG<0||dSon||lis?'':[...L,0].map((_,i)=>`<i class="${i==dI?'su':''}"></i>`).join('');
 G.innerHTML=dG<0?'<h2 tabindex="-1">Dua</h2>'+AYC.dua
 :dSon?'<h2 tabindex="-1">Âmin</h2>'+AYC.son
 :lis?`<h2 tabindex="-1">${DGR[dG][0]}</h2><div class="dls_">${L.map((i,n)=>`<button data-n="${n}"><b>${dAd(i)}</b><small translate="no">${dKay(i)}</small></button>`).join('')}<button data-n="${L.length}"><b>Kendi sözlerinle</b></button></div>`
 :son?'<h2 tabindex="-1">Kendi sözlerinle</h2><p class="dan">İçinden nasıl geliyorsa öyle iste. Allah kalbindekini bilir.</p><section class="oku"><h3>Örnek. Âyet ya da hadis değildir</h3><p class="ok_ dok">Allah’ım, beni, ailemi ve sevdiklerimi koru. Hastalara şifa, dertlilere deva ver. Hakkımızda hayırlısını nasip et.</p></section>'+(DKS?'<button id="dse"><i aria-hidden="true"></i><span>Sesli dinle</span></button><p class="not">Yapay sesle okunur.</p>':'')
 :`<h2 tabindex="-1">${dAd(L[dI])}</h2><p class="dky_" translate="no">${dKay(L[dI])}</p>${DKAD[L[dI]]?dcDug():''}${oz?`<p class="dan" lang="${x[4]}" translate="no">${x[2]}</p>`:`<p class="dan${dVar(L[dI])?' dok':''}"${kx?' translate="no"':''}>${x[0]}</p>`}${dVar(L[dI])?`<button id="dse"><i aria-hidden="true"></i><span>Sesli dinle</span></button>`:''}${x[2]&&!oz?`<section class="oku">${x[1]?`<p class="ok_">${x[1]}</p>`:''}<p class="ar${x[4]&&x[4]!='ar'?' fu':''}" lang="${x[4]||'ar'}" translate="no" dir="rtl">${x[2]}</p></section>`:''}${L[dI]==22||ceviri(x[3])!=dKay(L[dI])?`<p class="not">${x[3]}</p>`:''}${x[5]?`<p class="not">${x[5]}</p>`:''}${dVar(L[dI])?'<p class="not">Türkçe anlamı yapay sesle okunur.</p>':''}`;if(typeof gcDua!='undefined')gcDua(G);G.scrollTop=0;if($('dse'))dDok(son?99:L[dI]);dcBagla(G,dYaz);G.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>dGit(dG,+b.dataset.n))
 K.replaceChildren();const d=(ad,f,c,et)=>{const b=document.createElement('button');b.innerHTML=ad;b.className=c;if(et)b.setAttribute('aria-label',et);b.onclick=f;K.append(b)};
 // Giriş: önce dualar ve kabir ziyareti, altta dinlenen bölümler, en altta Kapat. "Gün içinde" hadisleri Sünnî kaynaklıdır, Caferî seçiliyken görünmez
 if(dG<0){const A=[];DGR.forEach(([ad],i)=>{if(ad=='Gün içinde'&&yolu()==2)return;A.push([ad,()=>dGit(i,-1)]);if(ad=='Vefat edenlerimiz')A.push(['Kabir ziyareti',()=>kbAc()])});A.forEach(([ad,f],i)=>d(ad,f,A.length%2&&i==A.length-1?'iki tum':'iki'));
  const B=[['Kısa hikâyeler',()=>hsAc(),'his']];if(typeof mvVar!='undefined'&&mvVar)B.push(['Mevlit',()=>mvDua(),'mvb']);if(typeof ilVar!='undefined'&&ilVar)B.push(['İlahi ve kaside',()=>ilAc(),'ilb']);if(typeof kqVar!='undefined'&&kqVar())B.push(['Kur’an dinle',()=>ezAc(1),'kqb']);if(typeof ezVar!='undefined'&&ezVar())B.push([ezE?DIL=='tr'?'<span class="nw">Ezân-ı</span> Şerif':'Ezân-ı Şerif':'Ezan makamları',()=>ezAc(),'ezb']);
  if(B.length==1)B[0][0]=`<b>Kısa hikâyeler</b><small>${HSZ[DIL]?'Bir dakikalık sesli hikâyeler':'Kısadan hisse'}</small>`;B.forEach(([ad,f,c])=>d(ad,f,`iki ${c}${B.length==1?' tum':B.length==3?' uc':''}`));d('Kapat',()=>$('du').close(),'cik')}
 else if(dSon){d('Bir dua daha',()=>dGit(-1,0),'iki');d('Kapat',()=>$('du').close(),'iki')}
 else{d('Geri',dGeri,'cik ger_');lis?d('Sırayla oku',()=>dGit(dG,0),'ana'):d('Âmin',dAmin,'ana')}
 dDuz();for(const e of[G,K]){e.classList.remove('gir');void e.offsetWidth;e.classList.add('gir')}G.querySelector('h2').focus({preventScroll:true})};
let dDon=0,dLst=0;
const dGit=(g,i)=>{clearTimeout(dAmT);dAmT=0;dSon=0;buzz(8);dG=g;dI=i<0?g<0?0:dIlk():i;if(g<0||dI<0)dLst=1;if(g<0)dDon=0;dYaz()},
 // Bir üst sayfa: dua, içindekiler, giriş. Listesi olmayan başlıkta önceki dua. Telefonun geri tuşu da burayı çağırır
 dGeri=()=>dDon&&(dG<0||dI<0||!dI&&!dSon&&!dLst)?$('du').close():dIlk()==0?dI>0&&!dSon?dGit(dG,dI-1):dGit(-1,0):dSon||dI<0?dGit(-1,0):dGit(dG,-1);
// Âmin: okuma biter, yazı söner, tanecikler dua edenin elinden pencereye yükselir; sonra sıradaki dua gelir. Son duada seher aydınlanır, tanecikler usulca iner.
// Sayılmaz, kaydedilmez, kabul edildiği söylenmez. Beklemek istemeyen yeniden dokunur
const dIler=()=>{clearTimeout(dAmT);dAmT=0;if(!$('du').open)return;if(dI<dL().length)return dGit(dG,dI+1);dSon=1;dYaz();const W=$('dcv').clientWidth,H=$('dcv').clientHeight;DN.at(Array.from({length:46},()=>nT(nR(0,W),nR(-.12,.3)*H,0,nR(16,38),nR(4,8),nR(1.1,2.8),.9,{k:'d',t:-nR(0,2.4)})))},
 dUc=()=>{const W=$('dcv').clientWidth,H=$('dcv').clientHeight;DN.at(Array.from({length:30},()=>{const x=nR(W*.42,W*.92),o=nR(1.3,2),hx=nR(W*.36,W*.64);return nT(x,H*nR(.86,.95),(hx-x)/o,-H*nR(.42,.58)/o,o,nR(1.3,3),1,{k:'d',ay:-H*.18,t:-nR(0,.35)})}))};
const dAmin=()=>{if(dCal>=0)dSus();if(dAmT)return dIler();nrG().d++;sakla();buzz([10,40,16]);sesle('isik');const n=$('dnr');if(!still){n.classList.remove('yan');void n.offsetWidth;n.classList.add('yan');$('du').classList.add('amin');$('du').style.setProperty('--i',(dI+1)/(dL().length+1));dUc()}dAmT=setTimeout(dIler,still?150:1350)};
// Dua sesle okunurken oda sesle birlikte ısınır: u 0-1, okunan kısım
const dNur=u=>{if($('du').open&&dG>=0&&!dSon)$('du').style.setProperty('--i',(dI+Math.max(0,Math.min(1,u))*.9)/(dL().length+1))};
const dAc=()=>{dSon=0;dDon=0;dG=-1;dI=0;$('du').showModal();dYaz();sesDurum();kick()};
$('du').addEventListener('cancel',e=>{if(dG>=0){e.preventDefault();dGeri()}});$('du').addEventListener('close',()=>{clearTimeout(dAmT);dAmT=0;if(dCal>=0)dSus();DN.kapat();$('dic').replaceChildren();sesDurum();kick()});$('dua').onclick=dAc;
// Başka ekrandan bir başlığı doğrudan açar (Mevlit'in sonu): dBaslik('Hatim ve mevlitten sonra')
const dBaslik=(ad,don)=>{const g=DGR.findIndex(x=>x[0]==ad);dAc();if(g>=0)dGit(g,0);if(don){dDon=1;dLst=0;geriAc('du',()=>{dDon=0;don()})}return g>=0};
